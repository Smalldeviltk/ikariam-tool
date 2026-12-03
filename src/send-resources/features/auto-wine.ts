/**
 * Auto Wine — move wine from a surplus town to the towns that need it.
 *
 * The important difference from the original: it used to hand every receiver a
 * flat `winePerHour * multiple` without looking at existing stock. Here both
 * stock and consumption are read from the Empire Overview board and split by
 * `distributeWine`, so every town ends up able to hold out for the same time.
 * See `wine-distribution.ts` for the formula and the edge cases.
 *
 * No DOM automation lives here any more: shipping wine reuses the shared
 * `sendResource` handler with `resource: "wine"`.
 */

import { qs, qsa } from "@core/dom";
import { parseNumberInFormat, SECONDS_PER_HOUR } from "@core/format";
import { logInfo } from "@core/logger";
import {
  getCurrentTownName,
  readBoardNumberFormat,
} from "@core/ikariam/globals";
import { SEL } from "@core/ikariam/selectors";
import { showToast } from "@core/ui/window";
import { readBoardWineAtSea, readCurrentWine } from "../game-state";
import { AUTO_WINE } from "@core/messages/send-resources";
import { getTownList, getTownNameFromList, townCityId } from "../navigation";
import { getPerShipCapacity } from "../ship-capacity";
import {
  AUTO_WINE_LABEL,
  getState,
  loadReceivers,
  loadSenders,
  routeSeconds,
  saveReceivers,
  saveSenders,
  wineAtSeaFor,
} from "../state";
import type { WineReceiver } from "../types";
import { projectedStats } from "../town-cache";
import {
  distributeWine,
  roundToWholeShips,
  type WineDistributionResult,
  type WineTown,
} from "./wine-distribution";

/**
 * Hours of its own consumption the source town keeps back.
 *
 * A source town produces wine, so it does not take part in the levelling. It
 * only has to keep its tavern supplied until production refills the stock, and
 * one hour of consumption covers that.
 */
export const SOURCE_RESERVE_HOURS = 1;

/** Wine kept at the source town when its consumption is not known. */
export const FALLBACK_WINE_RESERVE = 500;

interface WineBoardRow {
  stock: number;
  consume: number;
  /** Wine the town's island makes an hour; 0 off a wine island. */
  production: number;
}

/**
 * Read each town's wine stock and consumption from the Empire Overview board,
 * keyed by town name.
 *
 * Returns an empty map when the board has not rendered (the Empire Overview script is
 * not running, or the board is closed); callers then fall back to the town
 * cache (`measuredStats`), and only then to the manually entered `winePerHour`.
 */
export function readWineBoard(): Map<string, WineBoardRow> {
  const result = new Map<string, WineBoardRow>();
  // In the separators the board writes in (its language's), 0 if unreadable.
  const format = readBoardNumberFormat();
  const parseAmount = (text: string | null | undefined) =>
    parseNumberInFormat(text, format) ?? 0;

  for (const row of qsa(SEL.resTabRows)) {
    const name = qs(SEL.resTabTownName, row)?.textContent?.trim();
    if (!name) continue;

    const stock = parseAmount(qs(SEL.resTabWineStock, row)?.textContent);
    // Consumption renders as a negative number; flip the sign.
    const consumeText =
      qs(SEL.resTabWineConsumption, row)?.textContent ??
      qs(SEL.resTabWineConsumed, row)?.textContent;

    // An EMPTY consumption cell means the board has never loaded this town,
    // not that the town drinks nothing. Empire Overview fills a row in only
    // once it has seen that town's city view; until then it renders the stock
    // as a placeholder "0.00" with the production and consumption spans left
    // blank. A live capture right after installing the board showed exactly
    // that: eight of nine towns at "0.00" with empty spans, and only the town
    // on screen carrying real figures.
    //
    // Recording those rows would be worse than having no board at all: the
    // zero stock is wrong, and a present entry shadows the town cache, which
    // may well hold a real reading from an earlier visit. Skip them instead
    // and let the caller fall back.
    if (!consumeText || !consumeText.trim()) continue;

    result.set(name, {
      stock,
      consume: Math.abs(parseAmount(consumeText)),
      // Blank off a wine island, and parsed as 0.
      production: parseAmount(qs(SEL.resTabWineProduction, row)?.textContent),
    });
  }
  return result;
}

/** Resolve a dropdown index to a trimmed town name. */
function townNameOf(townNumber: string): string {
  const fromList = getTownList().find(
    (t) => t.townNumber.toString() === townNumber,
  );
  return (fromList?.townName ?? getTownNameFromList(townNumber)).trim();
}

/**
 * Best available figures for one town: the board first, then the cache.
 *
 * This is the pair that `buildWineTowns` uses, factored out because the
 * settings dialog and its "Load" button need exactly the same answer. They
 * used to read the board alone, so a freshly installed Empire Overview — which
 * only fills a row in once it has seen that town — left the dialog showing "—"
 * for every town and the Load button filling in nothing. The town cache is
 * built precisely to cover that gap; not consulting it here made the feature
 * look broken when it was not.
 */
export function measuredStats(
  townName: string,
  board = readWineBoard(),
): WineBoardRow | null {
  const measured =
    board.get(townName.trim()) ?? projectedStats(getState().account, townName);
  if (!measured) return null;
  // A snapshot from before production was recorded counts as no vineyard.
  const { stock, consume, production = 0 } = measured;
  return { stock, consume, production };
}

/**
 * Wine a receiver needs an hour: what it drinks less what its own island
 * makes. Not above 0 — a town on a wine island that makes at least what it
 * drinks — and it is no receiver at all. A town with no figure for its
 * production counts as making none, as every town off a wine island does.
 */
function netWineNeed(
  receiver: WineReceiver,
  measured: WineBoardRow | null,
): number {
  const consume = measured?.consume || Number(receiver.winePerHour) || 0;
  return consume - (measured?.production ?? 0);
}

/**
 * Wine on its way to a town: the larger of what this tool noted sending
 * (`wineAtSeaFor`) and what the Empire Overview board saw at sea
 * (`readBoardWineAtSea`, shipments sent by hand included). The larger, not
 * the sum: the board sees the tool's shipments too, so adding the two would
 * count those twice. It may count too little — a tool shipment the board has
 * not seen yet, beside a hand one it has — never twice.
 */
export function wineAtSeaTo(cityId: string): number {
  return Math.max(
    wineAtSeaFor(cityId),
    readBoardWineAtSea(getState().accountName, cityId),
  );
}

/**
 * Join the configured receivers with the best figures available.
 *
 * Three sources, in descending order of freshness:
 *
 *  1. The Empire Overview board — live for every town, but only when that other
 *     userscript is installed and its board is open.
 *  2. The town cache — recorded from `ikariam.model` whenever a town is visited,
 *     projected forward from the snapshot. Needs no other script.
 *  3. The hand-entered Wine/h, with stock assumed to be zero.
 *
 * Storage capacity only ever comes from the town cache: the board does not
 * carry it. A town whose capacity is unknown is not capped.
 *
 * With `fromTown`, each town also carries the hours a shipment from there
 * takes to reach it, as the last shipment on that route showed them
 * (`recordRouteSeconds`), so the plan counts the wine drunk on the way. A
 * route never shipped yet has no time, and nothing is counted for it.
 *
 * Wine on its way that has not landed yet is added to the stock
 * (`wineAtSeaTo`): the stock does not show it before it lands, and the next
 * plan sent that town its share a second time.
 */
export function buildWineTowns(
  receivers: readonly WineReceiver[],
  board = readWineBoard(),
  fromTown?: string,
): WineTown[] {
  const store = getState().account;
  const fromCityId = fromTown === undefined ? null : townCityId(fromTown);
  const towns: WineTown[] = [];
  for (const receiver of receivers) {
    const townName = townNameOf(receiver.townNumber);
    const measured = measuredStats(townName, board);
    // Only a town that drinks more than its island makes gets wine, and it
    // is levelled on the difference: the rest it makes itself.
    const need = netWineNeed(receiver, measured);
    if (need <= 0) continue;
    const toCityId = townCityId(receiver.townNumber);
    const atSea = toCityId === null ? 0 : wineAtSeaTo(toCityId);
    const town: WineTown = {
      townNumber: receiver.townNumber,
      townName,
      stock: (measured?.stock ?? 0) + atSea,
      consume: need,
    };
    const capacity = projectedStats(store, townName)?.capacity;
    if (capacity !== undefined) town.capacity = capacity;
    const seconds =
      fromCityId === null || toCityId === null
        ? null
        : routeSeconds(fromCityId, toCityId);
    if (seconds !== null) town.transitHours = seconds / SECONDS_PER_HOUR;
    towns.push(town);
  }
  return towns;
}

/** A town Auto Wine could ship from, with the figures that chose it. */
interface WineSourceCandidate {
  townNumber: string;
  townName: string;
  stock: number;
  consume: number;
  production: number;
}

/** How a source town nobody ticked was chosen. */
export type WineSourceChoice = WineSourceCandidate & {
  /** `production`: it makes the most wine; `hoursLeft`: no town makes any. */
  by: "production" | "hoursLeft";
};

/** Hours its stock lasts at its own consumption; a town drinking none, forever. */
function hoursOfWineLeft(town: { stock: number; consume: number }): number {
  return town.consume > 0 ? town.stock / town.consume : Infinity;
}

/**
 * The order a wine run ships in, and the order its preview lists the towns:
 * fewest hours of wine left now first, so the one closest to running dry does
 * not wait behind towns that can hold out longer. For `Array.prototype.sort`,
 * which is stable: towns that tie keep their configured order. A town drinking
 * none goes last.
 */
export function byFewestHoursLeft(
  a: { stock: number; consume: number },
  b: { stock: number; consume: number },
): number {
  const hoursA = hoursOfWineLeft(a);
  const hoursB = hoursOfWineLeft(b);
  if (hoursA === hoursB) return 0;
  return hoursA < hoursB ? -1 : 1;
}

/**
 * The town to ship wine from when none is ticked, by the same figures Auto
 * Wine plans with: the one that makes the most wine an hour. When no town is
 * known to make any, the one whose stock lasts longest at its own
 * consumption — a town that drinks none lasts forever, and among those the
 * larger stock wins. A town holding no wine is never chosen that way. Ties
 * go to the first in the town list; null when nothing qualifies.
 */
export function chooseWineSource(
  board = readWineBoard(),
): WineSourceChoice | null {
  const towns: WineSourceCandidate[] = [];
  for (const town of getTownList()) {
    const measured = measuredStats(town.townName, board);
    if (!measured) continue;
    towns.push({
      townNumber: town.townNumber.toString(),
      townName: town.townName.trim(),
      ...measured,
    });
  }

  let maker: WineSourceCandidate | null = null;
  for (const town of towns) {
    if (town.production > (maker?.production ?? 0)) maker = town;
  }
  if (maker) return { ...maker, by: "production" };

  let longest: WineSourceCandidate | null = null;
  for (const town of towns) {
    if (town.stock <= 0) continue;
    if (
      !longest ||
      hoursOfWineLeft(town) > hoursOfWineLeft(longest) ||
      (hoursOfWineLeft(town) === hoursOfWineLeft(longest) &&
        town.stock > longest.stock)
    ) {
      longest = town;
    }
  }
  return longest ? { ...longest, by: "hoursLeft" } : null;
}

/**
 * With no town ticked as the source, tick the one `chooseWineSource` picks
 * and return it, saying why in the log and a toast. Null, with nothing
 * saved, when no town qualifies.
 */
export function pickWineSource(): string | null {
  const choice = chooseWineSource();
  if (!choice) return null;
  saveSenders([choice.townNumber]);
  const message =
    choice.by === "production"
      ? AUTO_WINE.sourcePicked(choice.townName, Math.round(choice.production))
      : AUTO_WINE.sourcePickedByStock(
          choice.townName,
          Math.round(choice.stock),
          hoursOfWineLeft(choice),
        );
  logInfo(`Auto Wine: ${message}`);
  showToast(message);
  return choice.townNumber;
}

/**
 * Wine the source town keeps for its own tavern: one hour of its consumption,
 * or `FALLBACK_WINE_RESERVE` when that consumption is not known.
 */
export function getSourceReserve(
  fromTown: string,
  board = readWineBoard(),
): number {
  const measured = measuredStats(townNameOf(fromTown), board);
  return measured
    ? Math.ceil(measured.consume * SOURCE_RESERVE_HOURS)
    : FALLBACK_WINE_RESERVE;
}

/**
 * How much wine the source town can spare.
 *
 * Reads the source town's stock FROM THE BOARD rather than from the global
 * menu bar. The menu bar shows whichever town is currently open, which is not
 * necessarily the source town — using it would compute the plan against the
 * wrong town's stock. Without a board row, the town on screen is read live
 * when it is the source (the model's figure, the menu bar's only without
 * one: `readCurrentWine`), and any other source from the town cache.
 */
export function getSourceSupply(
  fromTown: string,
  board = readWineBoard(),
  reserve = getSourceReserve(fromTown, board),
): number {
  const sourceName = townNameOf(fromTown);

  const measured = board.get(sourceName);
  if (measured) return Math.max(0, measured.stock - reserve);

  // The source town IS the one on screen: read it live, most accurate of all.
  if (sourceName === getCurrentTownName().trim()) {
    return Math.max(0, readCurrentWine() - reserve);
  }

  // Otherwise fall back to whatever was recorded last time this town was
  // visited. Never the global menu bar — that describes the town on screen, so
  // using it here would plan the whole run against the wrong town's stock.
  const cached = projectedStats(getState().account, sourceName);
  return cached ? Math.max(0, cached.stock - reserve) : 0;
}

/**
 * The towns, other than the source and the ticked senders, whose island
 * makes at least the wine they drink — so they get none.
 */
function townsMakingTheirOwnWine(
  fromTown: string,
  board: Map<string, WineBoardRow>,
): string[] {
  const senders = loadSenders();
  const names: string[] = [];
  for (const town of getTownList()) {
    const id = town.townNumber.toString();
    if (id === fromTown || senders.includes(id)) continue;
    const measured = measuredStats(town.townName, board);
    if (
      measured &&
      measured.production > 0 &&
      measured.production >= measured.consume
    ) {
      names.push(town.townName.trim());
    }
  }
  return names;
}

/**
 * Whether any configured receiver, other than the source town itself, needs
 * wine: drinks more than its island makes. When none does, says why in a
 * toast and returns false.
 */
export function hasReceiversFor(
  fromTown: string,
  board = readWineBoard(),
): boolean {
  const configured = loadReceivers();
  const others = configured.filter((r) => r.townNumber !== fromTown);
  const needing = others.filter(
    (receiver) =>
      netWineNeed(
        receiver,
        measuredStats(townNameOf(receiver.townNumber), board),
      ) > 0,
  );
  if (needing.length > 0) return true;
  // Towns left out for making their own wine: the old messages blamed the
  // Sender ticks or the source for what was the island's vineyard.
  const selfSupplied = townsMakingTheirOwnWine(fromTown, board);
  if (selfSupplied.length > 0) {
    showToast(AUTO_WINE.allMakeTheirOwn(selfSupplied));
    return false;
  }
  // Two quite different situations reach this point, and "No receiving towns
  // configured for wine!" described neither well enough to act on. The
  // common one is ticking most towns as Sender: the tick and the Wine/h
  // figure are the two roles and `collectWineSettings` treats them as
  // exclusive, so a ticked town can never be a receiver.
  const senderCount = loadSenders().length;
  const townCount = getTownList().length;
  showToast(
    configured.length === 0
      ? AUTO_WINE.noReceivers(senderCount, townCount)
      : others.length === 0
        ? AUTO_WINE.onlyReceiverIsSource
        : AUTO_WINE.nothingToSend,
  );
  return false;
}

/** Keeps text literal inside a JavaScript template literal. */
function escapeTemplateLiteral(text: string): string {
  return text
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");
}

/**
 * One CSV cell: as it is, or in double quotes with any quote doubled when it
 * holds a comma or a quote — a town named "A, B" read as two cells.
 */
export function csvCell(value: string): string {
  return /[",]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/**
 * Every town's wine figures but the source's, as the snippet the player
 * pastes into their own sheet:
 *
 *     const csv = `
 *     account,town,stock,consume,maxSupply
 *     Smalldevil1, S-Nuithanh    , 0    , 194    , 65000
 *     `;
 *
 * One row per town of the account other than `fromTown` — ticked senders and
 * towns that need no wine included — in the town list's order. `stock` and
 * `consume` are the figures Auto Wine plans with: the measured stock, and
 * what the town drinks an hour less what its island makes, or its saved
 * Wine/h when nothing is measured; 0 when that is not above 0. A measured
 * stock includes the wine on its way to the town (`wineAtSeaTo`), as Auto
 * Wine counts it, so the split across accounts does not send it again. A
 * town with no measured stock has the cell empty: written as 0, `tools/wine-transport.js`
 * took it for an empty store and gave it a large share. A name holding a
 * comma or a double quote is quoted (`csvCell`), so it stays one cell.
 * `maxSupply` is what the source can spare — its stock less one hour of its
 * own consumption, the `supply` of `planWineRun` — and is the same on every
 * row. The spacing copies the player's sample.
 */
export function buildWineCsv(
  fromTown: string,
  accountName: string,
): { text: string; rows: number } {
  const board = readWineBoard();
  const saved = loadReceivers();
  const maxSupply = Math.round(getSourceSupply(fromTown, board));
  const lines = getTownList()
    .filter((town) => town.townNumber.toString() !== fromTown)
    .map((town) => {
      const townNumber = town.townNumber.toString();
      const measured = measuredStats(town.townName, board);
      const receiver = saved.find(
        (entry) => entry.townNumber === townNumber,
      ) ?? { townNumber, winePerHour: "0" };
      const consume = Math.max(0, netWineNeed(receiver, measured));
      const cityId = townCityId(townNumber);
      const atSea = cityId === null ? 0 : wineAtSeaTo(cityId);
      const stock = measured ? String(Math.round(measured.stock + atSea)) : "";
      return (
        `${csvCell(accountName)}, ${csvCell(town.townName.trim())}    , ` +
        `${stock}    , ${Math.round(consume)}    , ${maxSupply}`
      );
    });
  const body = ["account,town,stock,consume,maxSupply", ...lines].join("\n");
  return {
    text: "const csv = `\n" + escapeTemplateLiteral(body) + "\n`;\n",
    rows: lines.length,
  };
}

/** A distribution plan, plus what the source town could spare and keeps. */
export interface WineRunPlan extends WineDistributionResult {
  /** Wine the source can ship, after its reserve. */
  supply: number;
  /** Wine the source keeps for its own tavern. */
  reserve: number;
  /** Whether the Empire Overview board was on the page to read. */
  boardAvailable: boolean;
}

/**
 * Compute the distribution plan for one source town.
 *
 * Pure aside from reading the board, so the UI can preview the plan before
 * anything is queued.
 */
export function planWineRun(fromTown: string): WineRunPlan {
  const board = readWineBoard();
  const receivers = loadReceivers().filter((r) => r.townNumber !== fromTown);
  const reserve = getSourceReserve(fromTown, board);
  const supply = getSourceSupply(fromTown, board, reserve);
  return {
    supply,
    reserve,
    boardAvailable: board.size > 0,
    // Whole merchant ships, and the wine drunk on the way to
    // each town.
    ...distributeWine(buildWineTowns(receivers, board, fromTown), supply, {
      shipCapacity: getPerShipCapacity(),
    }),
  };
}

/**
 * Queue a full wine run. Returns how many shipments were added, or 0.
 *
 * Any pending Auto Wine shipments are cleared first: a new run recomputes the
 * split from current stock, so leftovers from an earlier plan would double-ship.
 * Manual shipments (no label) are untouched.
 *
 * Ship availability is deliberately NOT checked here. Queueing and shipping are
 * separate steps: `handleSendResource` re-reads the idle ships when it actually
 * runs and returns `retry` while there are none, so a task queued with the whole
 * fleet at sea simply waits for it to come home. Refusing to queue at all meant
 * the plan was lost and the user had to remember to press Start again later.
 */
export function enqueueWineRun(fromTown: string): number {
  if (!hasReceiversFor(fromTown)) return 0;

  const plan = planWineRun(fromTown);
  if (plan.supply <= 0) {
    showToast(AUTO_WINE.noSpareWine(plan.reserve));
    return 0;
  }

  const { queue } = getState();
  queue.removeByLabel(AUTO_WINE_LABEL);

  const fewestHoursFirst = plan.allocations
    .filter((allocation) => allocation.add > 0)
    .sort(byFewestHoursLeft);

  let added = 0;
  for (const allocation of fewestHoursFirst) {
    queue.push({
      type: "sendResource",
      data: {
        origin: fromTown,
        destination: allocation.townNumber,
        resource: "wine",
        amount: allocation.add,
        reserve: plan.reserve,
        label: AUTO_WINE_LABEL,
      },
    });
    added++;
  }

  if (added === 0) {
    showToast(AUTO_WINE.nothingToSend);
    return 0;
  }

  logInfo(
    `Auto Wine: levelling to ~${plan.targetHours.toFixed(1)}h, ` +
      `allocating ${plan.used} wine across ${added} towns ` +
      `(${plan.unused} left over)`,
  );
  return added;
}

/** What `tools/wine-transport.js` writes in a wine transport file, to tell it from others. */
export const WINE_TRANSPORT_FILE_KIND = "ikariam-wine-transport";
const WINE_TRANSPORT_FILE_VERSION = 1;

/**
 * One account's shipments from the split across accounts that `tools/wine-transport.js`
 * makes out of the Crawl Wine files, fewest hours left first.
 */
export interface WineTransportFile {
  account: string;
  shipments: { town: string; wine: number }[];
}

/**
 * Read a wine transport file. Throws, with the message to show, when the text
 * is not one: another JSON file (the panel's Data export is one too), a newer
 * version, or a shipment without a town name or a whole positive amount.
 */
export function parseWineTransportFile(text: string): WineTransportFile {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error(AUTO_WINE.importNotTransportFile);
  }
  const file = parsed as {
    kind?: unknown;
    version?: unknown;
    account?: unknown;
    shipments?: unknown;
  } | null;
  if (
    !file ||
    file.kind !== WINE_TRANSPORT_FILE_KIND ||
    file.version !== WINE_TRANSPORT_FILE_VERSION ||
    typeof file.account !== "string" ||
    !Array.isArray(file.shipments)
  ) {
    throw new Error(AUTO_WINE.importNotTransportFile);
  }
  const shipments = file.shipments.map((entry: unknown) => {
    const shipment = entry as { town?: unknown; wine?: unknown } | null;
    if (
      !shipment ||
      typeof shipment.town !== "string" ||
      typeof shipment.wine !== "number" ||
      !Number.isInteger(shipment.wine) ||
      shipment.wine <= 0
    ) {
      throw new Error(AUTO_WINE.importNotTransportFile);
    }
    return { town: shipment.town.trim(), wine: shipment.wine };
  });
  return { account: file.account, shipments };
}

/**
 * Queue a wine transport file's shipments from `fromTown`, as a wine run:
 * pending Auto Wine shipments are replaced, each amount of one merchant
 * ship or more is rounded down to whole ships, and the source keeps one hour
 * of its own consumption. The file's order is kept. Each amount is first cut
 * to the room left in that town's storage, as the town cache knows it; a
 * town already full is skipped. A town not in this account's town list, and
 * the source's own row, are skipped and named; so is every cut.
 * Returns how many shipments were queued; with none, nothing in the queue
 * changes.
 */
export function enqueueWineTransport(
  file: WineTransportFile,
  fromTown: string,
): number {
  const towns = getTownList();
  const cargo = getPerShipCapacity();
  const store = getState().account;
  const unknown: string[] = [];
  const capped: string[] = [];
  const full: string[] = [];
  const skipped: string[] = [];
  const shipments: { destination: string; amount: number }[] = [];

  for (const shipment of file.shipments) {
    const town = towns.find((entry) => entry.townName.trim() === shipment.town);
    if (!town) {
      unknown.push(shipment.town);
      continue;
    }
    const destination = town.townNumber.toString();
    if (destination === fromTown) {
      skipped.push(AUTO_WINE.importSourceInFile(shipment.town));
      continue;
    }
    // Never more than the town's storage has room for, as the split made
    // here is capped; the rest stays at the source. The room is what the
    // town cache knows: a town whose capacity it does not know is not capped.
    let wine = shipment.wine;
    const known = projectedStats(store, town.townName);
    if (known?.capacity !== undefined) {
      const room = Math.max(0, Math.floor(known.capacity - known.stock));
      if (room === 0) {
        full.push(shipment.town);
        continue;
      }
      if (wine > room) {
        capped.push(`${shipment.town} ${shipment.wine} → ${room}`);
        wine = room;
      }
    }
    shipments.push({
      destination,
      amount: roundToWholeShips(wine, cargo),
    });
  }
  if (capped.length > 0) skipped.push(AUTO_WINE.importCappedToStorage(capped));
  if (full.length > 0) skipped.push(AUTO_WINE.importFullStorage(full));
  if (unknown.length > 0) skipped.push(AUTO_WINE.importUnknownTowns(unknown));
  const skippedText = skipped.join("\n");

  if (shipments.length === 0) {
    showToast(AUTO_WINE.importNothingToQueue(skippedText));
    return 0;
  }

  const reserve = getSourceReserve(fromTown);
  const { queue } = getState();
  queue.removeByLabel(AUTO_WINE_LABEL);
  for (const { destination, amount } of shipments) {
    queue.push({
      type: "sendResource",
      data: {
        origin: fromTown,
        destination,
        resource: "wine",
        amount,
        reserve,
        label: AUTO_WINE_LABEL,
      },
    });
  }

  const wine = shipments.reduce((sum, shipment) => sum + shipment.amount, 0);
  logInfo(
    `Auto Wine: imported ${shipments.length} shipments, ${wine} wine from ` +
      `${townNameOf(fromTown)}` +
      (skippedText ? ` (${skippedText.replace(/\n/g, " ")})` : ""),
  );
  showToast(
    AUTO_WINE.importQueued(
      shipments.length,
      wine,
      townNameOf(fromTown),
      skippedText,
    ),
  );
  return shipments.length;
}

/**
 * Fill the settings form with each town's measured consumption.
 * Keeps the original "Load" button so the user can still review and edit.
 */
export function loadConsumedWine(): void {
  const board = readWineBoard();
  let filled = 0;
  for (const town of getTownList()) {
    const measured = measuredStats(town.townName, board);
    if (!measured) continue;
    const input = qs<HTMLInputElement>(`#txtWine_${town.townNumber}`);
    if (input) {
      input.value = String(Math.round(measured.consume));
      filled++;
    }
  }
  if (filled === 0) {
    showToast(AUTO_WINE.noFigures);
  }
}

/**
 * Save the receivers that Load then Save in the settings dialog would save,
 * without the dialog: every town not ticked as a sender, with its measured
 * consumption, or its saved Wine/h when there is no measurement. A town ends
 * up a receiver when that figure is above what its island makes (0 off a wine
 * island).
 */
export function saveMeasuredReceivers(): void {
  const senders = loadSenders();
  const saved = loadReceivers();
  const board = readWineBoard();
  const receivers: WineReceiver[] = [];

  for (const town of getTownList()) {
    const id = town.townNumber.toString();
    if (senders.includes(id)) continue;
    const measured = measuredStats(town.townName, board);
    const winePerHour = measured
      ? String(Math.round(measured.consume))
      : (saved.find((entry) => entry.townNumber === id)?.winePerHour ?? "0");
    if (Number(winePerHour) > (measured?.production ?? 0))
      receivers.push({ townNumber: id, winePerHour });
  }
  saveReceivers(receivers);
}

/** Read the settings form back. */
export function collectWineSettings(): {
  senders: string[];
  receivers: WineReceiver[];
} {
  const senders: string[] = [];
  const receivers: WineReceiver[] = [];

  for (const row of qsa(".txtWine")) {
    const checkbox = qs<HTMLInputElement>("input[type=checkbox]", row);
    if (checkbox?.checked) {
      senders.push(checkbox.id.replace("cbSender_", ""));
      continue;
    }
    const text = qs<HTMLInputElement>("input[type=text]", row);
    if (text && Number(text.value) > 0) {
      receivers.push({
        townNumber: text.id.replace("txtWine_", ""),
        winePerHour: text.value,
      });
    }
  }
  return { senders, receivers };
}
