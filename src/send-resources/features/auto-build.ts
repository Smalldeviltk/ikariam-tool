/**
 * Automatic building upgrades driven by a per-town queue.
 *
 * Ported from `checkAndProcessAutoBuild` / `startQueue` / `clickUpgrade` /
 * `addBuildingToQueue` / `removeBuildingFromQueue` / `cleanListAutoBuild`.
 *
 * Same rhythm as the original: one LAP per run. Each town with something
 * saved gets one visit, and that visit tries the town's FIRST saved upgrade
 * only; a town that is busy, short of resources or refuses the click is left
 * for the next lap. When the lap is over the queue drains, and the next lap
 * comes with the keep-alive reload (even minutes, see `summary-account.ts`).
 *
 * Structural change: the original walked every town inside one long run
 * (`checkAndProcessAutoBuild(townIndex + 1)`), holding the DOM busy for a long
 * time — precisely when it collided with the shipping loop. Here each town's
 * visit is its own task in the shared queue, so a shipment can slot in between
 * two towns without contention.
 *
 * `listAutoBuild` in localStorage remains the configuration (the UI reads and
 * writes it as before); `enqueueAutoBuild` is where that config is loaded into
 * the run queue.
 */

import { qs, qsa } from "@core/dom";
import { sleep, waitFor } from "@core/async";
import { compareValues, errorMessage, MS_PER_SECOND } from "@core/format";
import { fetchTown } from "@core/ikariam/http";
import { getCurrentTownName, readTownName } from "@core/ikariam/globals";
import { SEL } from "@core/ikariam/selectors";
import { logInfo } from "@core/logger";
import type { Task, TaskResult } from "@core/task-queue";
import { showToast } from "@core/ui/window";
import { QUEUE_NOTE, SCAN, TASK_FAILED } from "@core/messages/send-resources";
import {
  backToCity,
  closeGamePopup,
  getTownCount,
  getTownNameFromList,
  getTownNumberByName,
  gotoTown,
  TownSwitchPendingError,
} from "../navigation";
import {
  getState,
  loadAccounts,
  loadAutoBuild,
  saveAccounts,
  saveAutoBuild,
} from "../state";
import { claimUpgrade } from "../queue-note";
import { recordCurrentTown } from "../town-cache";
import { ownTownIds, syncAllTowns } from "./sync-towns";
import type { AutoBuildAccount, AutoBuildTown } from "../types";
import {
  completedUpgrades,
  nameNotepadCopies,
  type SavedUpgrade,
  type SlotState,
  splitRunnableTowns,
  splitUpgradeLabel,
} from "./build-queue-validation";

/** How long to wait for the upgrade button before assuming it will not appear. */
const UPGRADE_BUTTON_TIMEOUT_MS = 15_000;

/**
 * How long to let a town's view settle after arriving, before reading its slots.
 *
 * `gotoTown` resolves as soon as the BREADCRUMB names the target, and the
 * breadcrumb is a different ajax box from `#locations` — the game applies them
 * from one response but not in one paint. Reading the slots on the instant the
 * breadcrumb flips can therefore still see the PREVIOUS town's buildings, which
 * is how a busy town passed the "already building" check below and had its
 * upgrade clicked anyway.
 *
 * The original waited a flat 1000 ms here for the same reason, and
 * `SCAN_SETTLE_MS` further down waits 1200 ms for the sibling case.
 */
const TOWN_SETTLE_MS = 1200;

/**
 * How long to wait for the clicked upgrade to show up as a building site.
 *
 * Generous on purpose: the cost of giving up too early is a duplicate upgrade
 * one lap later, which is worse than the cost of waiting.
 */
const UPGRADE_CONFIRM_TIMEOUT_MS = 10_000;

/** Pause between arriving in a town and clicking the building to upgrade. */
const BUILDING_CLICK_PAUSE_MS = 500;

/* ─────────────────────────── Building labels ───────────────────────────── */

/** The level at the end of a label such as `"Warehouse 12"`. */
function levelOf(label: string): number {
  return Number(label.split(" ").pop());
}

/** The same label showing another level: `"Warehouse 12"` -> `"Warehouse 13"`. */
function withLevel(label: string, level: number): string {
  return label.replace(String(label.split(" ").pop()), String(level));
}

/* ────────────────────── Reading / writing the config ───────────────────── */

function findAccount(
  list: AutoBuildAccount[],
  accountName: string,
): AutoBuildAccount | undefined {
  return list.find((entry) => entry.accountName === accountName);
}

function findTown(
  account: AutoBuildAccount | undefined,
  townName: string,
): AutoBuildTown | undefined {
  return account?.townList.find((entry) => entry.townName === townName);
}

/** Configured upgrade queue for one town of the logged-in account. */
export function getTownQueue(townName: string): AutoBuildTown["queue"] {
  const { accountName } = getState();
  return (
    findTown(findAccount(loadAutoBuild(), accountName), townName)?.queue ?? []
  );
}

/**
 * The level each slot of a town will reach once its saved upgrades are done:
 * the highest level saved for it, keyed by slot id (`js_CityPosition8Link`).
 * By slot, not by name: a town can have several warehouses of one level.
 * Slots with nothing saved are absent.
 */
export function plannedLevels(townName: string): Map<string, number> {
  const levels = new Map<string, number>();
  for (const entry of getTownQueue(townName)) {
    const level = levelOf(entry.buildingName);
    if (!Number.isFinite(level)) continue;
    const known = levels.get(entry.positionId);
    if (known === undefined || level > known)
      levels.set(entry.positionId, level);
  }
  return levels;
}

/**
 * Append one upgrade level to a town's configured queue.
 *
 * Displayed levels stack: with N entries already queued for the same slot, the
 * new entry shows `current + N + 1`. Same arithmetic as the original.
 *
 * The town is passed in rather than read from the breadcrumb: the settings
 * dialog lists the buildings of whichever town is picked in its dropdown,
 * which need not be the town on screen.
 */
export function addBuildingToQueue(
  positionId: string,
  buildingName: string,
  townName: string,
): void {
  const { accountName } = getState();
  const list = loadAutoBuild();

  const account = findAccount(list, accountName);
  const town = findTown(account, townName);

  const alreadyQueued =
    town?.queue.filter((entry) => entry.positionId === positionId).length ?? 0;
  const nextLevel = levelOf(buildingName) + alreadyQueued + 1;
  const entry = {
    positionId,
    buildingName: withLevel(buildingName, nextLevel),
  };

  if (town) {
    town.queue.push(entry);
  } else if (account) {
    account.townList.push({ townName, queue: [entry] });
  } else {
    list.push({ accountName, townList: [{ townName, queue: [entry] }] });
  }
  saveAutoBuild(list);
}

export function removeBuildingFromQueue(
  positionId: string,
  buildingName: string,
  townName: string,
): void {
  const { accountName } = getState();
  const list = loadAutoBuild();
  const town = findTown(findAccount(list, accountName), townName);
  if (!town) return;

  const index = town.queue.findIndex(
    (entry) =>
      entry.buildingName === buildingName && entry.positionId === positionId,
  );
  if (index >= 0) town.queue.splice(index, 1);
  saveAutoBuild(list);
}

/**
 * Remove a saved upgrade the player took out, with every later level of the
 * same building: of 11 12 13 14, removing 13 leaves 11 12. A later level
 * cannot be built without the one removed, and left on its own it would be
 * built in its place, one level short of the label.
 *
 * The same slot, compared by level rather than place in the list. Not for a
 * finished upgrade: that removes its own level only
 * (`removeBuildingFromQueue`), or the rest of the plan would go with it.
 */
export function removeUpgradeAndLater(
  positionId: string,
  buildingName: string,
  townName: string,
): void {
  const removedLevel = splitUpgradeLabel(buildingName)?.level;
  if (removedLevel === undefined) {
    removeBuildingFromQueue(positionId, buildingName, townName);
    return;
  }
  const { accountName } = getState();
  const list = loadAutoBuild();
  const town = findTown(findAccount(list, accountName), townName);
  if (!town) return;

  town.queue = town.queue.filter((entry) => {
    if (entry.positionId !== positionId) return true;
    const level = splitUpgradeLabel(entry.buildingName)?.level;
    return level === undefined || level < removedLevel;
  });
  saveAutoBuild(list);
}

/**
 * Empty one town's saved list: Clear All in Auto Build Settings, for the town
 * picked there. Other towns keep theirs. With nothing saved, nothing is
 * written.
 */
export function clearTownQueue(townName: string): void {
  const { accountName } = getState();
  const list = loadAutoBuild();
  const town = findTown(findAccount(list, accountName), townName);
  if (!town || town.queue.length === 0) return;
  town.queue = [];
  saveAutoBuild(list);
}

/**
 * Take off the highest saved level of one slot: the list's - beside +. With
 * nothing saved for the slot, nothing changes.
 */
export function removeHighestLevel(positionId: string, townName: string): void {
  let highest: { buildingName: string; level: number } | null = null;
  for (const entry of getTownQueue(townName)) {
    if (entry.positionId !== positionId) continue;
    const level = splitUpgradeLabel(entry.buildingName)?.level;
    if (level === undefined) continue;
    if (highest === null || level > highest.level) {
      highest = { buildingName: entry.buildingName, level };
    }
  }
  // Nothing sits above the highest level, so this removes that one only.
  if (highest)
    removeUpgradeAndLater(positionId, highest.buildingName, townName);
}

/**
 * Remove a town's saved upgrades whose level its slots have already reached
 * (`completedUpgrades` decides which), and return them.
 *
 * Copies received from the game's notepad are named after their slot's
 * building first (`nameNotepadCopies`), so their levels are checked too.
 * Nothing is saved when nothing is named or removed. A rename alone does not
 * write the notepad: it carries no names, so its text stays the same.
 */
export function removeCompletedUpgrades(
  townName: string,
  slots: readonly SlotState[],
): SavedUpgrade[] {
  const { accountName } = getState();
  const list = loadAutoBuild();
  const town = findTown(findAccount(list, accountName), townName);
  if (!town) return [];

  const { queue, named } = nameNotepadCopies(
    town.queue,
    slots,
    QUEUE_NOTE.placeholderBuilding,
  );
  town.queue = queue;
  if (named.length > 0) {
    logInfo(
      `Auto Build: ${townName}: named ${named
        .map((entry) => entry.buildingName)
        .join(", ")} from the town's slots`,
    );
  }
  const done = completedUpgrades(town.queue, slots);
  if (done.length === 0) {
    if (named.length > 0) saveAutoBuild(list);
    return [];
  }
  const doneEntries = new Set(done);
  town.queue = town.queue.filter((entry) => !doneEntries.has(entry));
  saveAutoBuild(list);
  logInfo(
    `Auto Build: ${townName} already has ${done
      .map((entry) => entry.buildingName)
      .join(", ")} - removed from the saved list`,
  );
  return done;
}

/**
 * `removeCompletedUpgrades` against the town on screen, only when the
 * breadcrumb names `townName`: another town's slots, read by mistake, would
 * otherwise clear this town's plan. Returns what was removed.
 */
export function pruneCompletedInCurrentTown(townName: string): SavedUpgrade[] {
  if (getCurrentTownName() !== townName) return [];
  return removeCompletedUpgrades(townName, readTownSlots());
}

/** Move one saved upgrade one place up or down in its town's list. */
export function moveBuildingInQueue(
  positionId: string,
  buildingName: string,
  townName: string,
  direction: "up" | "down",
): void {
  const { accountName } = getState();
  const list = loadAutoBuild();
  const town = findTown(findAccount(list, accountName), townName);
  if (!town) return;

  const { queue } = town;
  const index = queue.findIndex(
    (entry) =>
      entry.buildingName === buildingName && entry.positionId === positionId,
  );
  const neighbour = index + (direction === "up" ? -1 : 1);
  if (index < 0 || neighbour < 0 || neighbour >= queue.length) return;
  // Each building's levels count up in list order. Two entries of the same
  // building, renumbered after a swap, come out exactly as they were, so
  // swapping them changes nothing.
  if (queue[neighbour].positionId === positionId) return;

  [queue[index], queue[neighbour]] = [queue[neighbour], queue[index]];
  saveAutoBuild(list);
}

/** Drop towns and accounts whose configured queue is now empty. */
export function cleanAutoBuildConfig(): void {
  const cleaned = loadAutoBuild()
    .map((account) => ({
      ...account,
      townList: account.townList.filter((town) => town.queue.length > 0),
    }))
    .filter((account) => account.townList.length > 0);
  saveAutoBuild(cleaned);
}

/** Every town name in the game's dropdown; empty when the page has none. */
function dropdownTownNames(): string[] {
  const names: string[] = [];
  for (let i = 0; i < getTownCount(); i++) {
    const name = getTownNameFromList(i);
    if (name) names.push(name);
  }
  return names;
}

/**
 * Whether the logged-in account still has upgrades that can run: saved, in a
 * town the game's town list has (`splitRunnableTowns`).
 */
export function hasConfiguredUpgrades(): boolean {
  const account = findAccount(loadAutoBuild(), getState().accountName);
  if (!account) return false;
  const saved = account.townList.filter((town) => town.queue.length > 0);
  return splitRunnableTowns(saved, dropdownTownNames()).runnable.length > 0;
}

/* ────────────────────────── Loading into the queue ─────────────────────── */

/**
 * Where a town comes in a lap: its row on the Empire Overview board, else its
 * place in the game's dropdown, else last.
 *
 * The board is the order the player sees and chose (its rows can be dragged),
 * which is why it is not the dropdown order alone.
 */
function townLapRank(townName: string, boardNames: string[]): number {
  const boardIndex = boardNames.indexOf(townName);
  if (boardIndex >= 0) return boardIndex;
  const dropdownIndex = getTownNumberByName(townName);
  if (dropdownIndex !== null) return boardNames.length + dropdownIndex;
  return Number.POSITIVE_INFINITY;
}

/**
 * Queue one lap: one task per town that has upgrades saved, for the town's
 * first saved upgrade only, in board order.
 *
 * Any pending upgrade tasks are cleared first so pressing Start twice does not
 * queue everything twice.
 *
 * One task per town, not one per saved upgrade. Queueing every upgrade had a
 * busy town's entries sent to the back over and over, so the runner hopped
 * between towns every second; and the reload that re-queued them from the
 * first town again kept the last towns from ever being reached.
 */
export function enqueueAutoBuild(): number {
  const { accountName, queue } = getState();
  const account = findAccount(loadAutoBuild(), accountName);

  queue.removeType("upgradeBuilding");

  if (!account) {
    // Nothing to build, so untick this account in the summary table as before.
    const accounts = loadAccounts();
    const row = accounts.find((entry) => entry.account === accountName);
    if (row) {
      row.isAutoBuildChecked = false;
      saveAccounts(accounts);
    }
    return 0;
  }

  const boardNames = qsa(SEL.buildTabTownNames).map(readTownName);
  // A town the game's town list does not have cannot be visited. Its saved
  // upgrades are kept, not run.
  const { runnable, notInDropdown } = splitRunnableTowns(
    account.townList.filter((town) => town.queue.length > 0),
    dropdownTownNames(),
  );
  if (notInDropdown.length > 0) {
    logInfo(
      `Auto Build: not running ${notInDropdown
        .map((town) => town.townName)
        .join(", ")} - not in the town list`,
    );
  }
  const towns = runnable.sort(
    (a, b) =>
      townLapRank(a.townName, boardNames) -
        townLapRank(b.townName, boardNames) ||
      a.townName.localeCompare(b.townName),
  );
  for (const town of towns) {
    const [first] = town.queue;
    queue.push({
      type: "upgradeBuilding",
      data: {
        townName: town.townName,
        positionId: first.positionId,
        buildingName: first.buildingName,
      },
    });
  }
  logInfo(`Auto Build: queued ${towns.length} towns`);
  return towns.length;
}

/* ────────────────────────────── Task handler ───────────────────────────── */

/**
 * The slot number inside a queue entry's id.
 *
 * Entries store the hoverable's id (`js_CityPosition8Link`), while the slot div
 * it belongs to is `#position8` and the upgrade button's href carries
 * `position=8`. All three are reached from this one number.
 */
function slotNumberOf(positionId: string): string | null {
  return positionId.match(/\d+/)?.[0] ?? null;
}

/** The `#positionN` slot div for a queue entry's `js_CityPositionNLink` id. */
function slotElement(positionId: string): HTMLElement | null {
  const slotNumber = slotNumberOf(positionId);
  return slotNumber === null
    ? null
    : document.getElementById(`position${slotNumber}`);
}

/**
 * Whether this town already has something going up.
 *
 * Confirmed against two live captures of the same account. In a town that was
 * building, `.constructionSite` matched and the slot read
 * `position8 building constructionSite animated`; in a town that was not, it
 * matched nothing. The class survives opening a building, so this stays
 * readable from the building view as well as from the town view — which is what
 * lets it be re-checked at the moment of the click.
 *
 * Deliberately NOT read from the upgrade button's label. In the busy capture it
 * read "In building queue!" and in the free one "Upgrade", so it does
 * discriminate — but it is a translated string, and its `title` attribute says
 * "In building queue!" in BOTH, so the tempting attribute is the useless one.
 * `ikariam.model` also carries `queueETA` / `nextETA`, which would be sturdier
 * still; their values have not been captured yet, so they are not used here.
 */
function isTownBuilding(): boolean {
  return qs(SEL.constructionSite) !== null;
}

/**
 * End this town's turn in the lap, leaving its saved upgrade for the next one.
 *
 * `done`, not `defer`: the task is one visit, and the visit is over. Deferring
 * kept it circling the queue, a town switch each time round, which is what had
 * the runner hopping between towns non-stop. The saved build list, which is
 * what the next lap is queued from, is not touched.
 */
function endTownTurn(reason: string): TaskResult {
  logInfo(`${reason} - next town`);
  return { status: "done" };
}

export async function handleUpgradeBuilding(
  task: Extract<Task, { type: "upgradeBuilding" }>,
): Promise<TaskResult> {
  const { townName } = task.data;
  let { positionId, buildingName } = task.data;

  // Upgrades are only reachable from the town view.
  if (!qs(SEL.cityBread)) {
    backToCity("Auto Build needs the town view");
    return { status: "retry", reason: "Not on the town view" };
  }

  closeGamePopup();

  const townNumber = getTownNumberByName(townName);
  if (townNumber === null) {
    return { status: "failed", reason: TASK_FAILED.townNotFound(townName) };
  }

  logInfo(`Going to town ${townName}`);
  try {
    await gotoTown(townNumber);
  } catch (error) {
    // The switch to this town was sent moments ago and the page landed
    // elsewhere. Thrown, the runner gave up on the visit after a few ticks
    // and told the player a task was dropped. The visit ends instead, the
    // way a busy town's does (`endTownTurn`, not `defer`, which would take
    // it round the queue switching town each time); the saved upgrade waits
    // for the next lap. The shipment handler defers here instead, since a
    // shipment is the player's order and has no next lap.
    if (error instanceof TownSwitchPendingError) {
      return endTownTurn(`${townName}: ${error.message}`);
    }
    throw error;
  }
  closeGamePopup();
  await sleep(TOWN_SETTLE_MS);

  // Levels the town already has, built by hand or from another computer,
  // come off the saved list here.
  pruneCompletedInCurrentTown(townName);
  // The visit was queued for the town's first saved upgrade at the start of
  // the lap. When that upgrade is no longer saved (already built, or taken
  // out in the dialog since), the visit goes to the town's next saved
  // upgrade instead, and ends when there is none.
  const townQueue = getTownQueue(townName);
  const ownStillSaved = townQueue.some(
    (entry) =>
      entry.positionId === positionId && entry.buildingName === buildingName,
  );
  if (!ownStillSaved) {
    const [next] = townQueue;
    if (!next) {
      return endTownTurn(`${townName}: no saved upgrade left to build`);
    }
    ({ positionId, buildingName } = next);
  }

  // A town can only build one thing at a time. The original moved on to the
  // next town here ("This town is inprogress, Next>>"); holding the head
  // would block every other town's upgrade until this build finished.
  if (isTownBuilding()) {
    return endTownTurn(`${townName} is already building`);
  }

  // Tell the game's notepad before the building is opened, for the reason
  // given in `handleSendResource`. An upgrade already started from another
  // computer is not started again; the saved entry went with the sync.
  //
  // Not just before the click on Upgrade: that button's link carries the
  // session's `actionRequest` as it was when the building opened, and the
  // notepad's save hands out a new one, so the game refused the click. A bug
  // report of 29/10 shows it ten laps in a row ("clicked Upgrade but no
  // building site appeared"). Opened after the save, the building's view
  // comes with the token the game now expects.
  const claimed = await claimUpgrade(townName, positionId, buildingName);
  if (claimed.status === "gone") {
    logInfo(`${buildingName} in ${townName}: already run on another computer`);
    return { status: "done" };
  }

  logInfo(`Start upgrading ${buildingName}`);
  await sleep(BUILDING_CLICK_PAUSE_MS);
  // `getElementById` takes a literal id. Interpolating into a `#...`
  // selector (as the original did) makes `querySelector` THROW a
  // SyntaxError for any id that is not a valid CSS identifier, and that
  // throw would leave the task retrying forever.
  document.getElementById(positionId)?.click();

  // The upgrade button must belong to the slot we just clicked.
  //
  // A live capture found `#js_buildingUpgradeButton` present on a screen whose
  // template was something else entirely, left over from an earlier view — its
  // href still pointed at that other building. Clicking it would have upgraded
  // the wrong thing. The href carries `position=N`, so the slot is checkable.
  //
  // A button for another slot is waited past, not given up on: it is usually
  // the previous building's, still on screen until the game swaps in this
  // one's view. Giving up on the first one seen deferred the task as "not
  // enough resources?" when there were enough (seen live, 26/09).
  const slotNumber = slotNumberOf(positionId);
  let otherSlotSeen: string | null = null;
  const button = await waitFor(
    () => {
      const element = qs<HTMLElement>(SEL.buildingUpgradeButton);
      if (!element) return null;
      const href = element.getAttribute("href") ?? "";
      const hrefPosition = href.match(/[?&]position=(\d+)/)?.[1] ?? null;
      if (
        slotNumber !== null &&
        hrefPosition !== null &&
        hrefPosition !== slotNumber
      ) {
        otherSlotSeen = hrefPosition;
        return null;
      }
      return element;
    },
    {
      timeoutMs: UPGRADE_BUTTON_TIMEOUT_MS,
      label: `upgrade button for ${buildingName}`,
    },
  ).catch(() => null);

  if (!button && otherSlotSeen !== null) {
    logInfo(
      `Upgrade button still pointed at position ${otherSlotSeen}, expected ${slotNumber} - not clicked`,
    );
  }

  if (!button) {
    // Specific to this building (usually not enough resources), so let the
    // rest of the lap past rather than stalling on it.
    return endTownTurn(
      `${buildingName}: upgrade button unavailable (not enough resources?)`,
    );
  }

  // Last look before committing. Opening the building took a round trip, and
  // the check on arrival was made against a view that has since been replaced;
  // a build started in between (by the player, or by the town finishing a
  // queued one) would otherwise be clicked straight over.
  if (isTownBuilding()) {
    return endTownTurn(`${townName} started building meanwhile`);
  }

  button.click();

  // Do NOT drop the config entry yet.
  //
  // This used to remove it and report `done` the instant the click returned,
  // with nothing checking that anything happened. The game refuses the click
  // whenever the town is already building, and the entry was consumed all the
  // same — the queue counted down while no building ever went up, which is the
  // bug this whole guard exists for.
  //
  // A started upgrade turns the slot into a building site, so that is the
  // receipt. The specific slot is checked rather than any `.constructionSite`,
  // so a build the player kicked off elsewhere cannot be mistaken for ours.
  const started = await waitFor(
    () => slotElement(positionId)?.classList.contains("constructionSite"),
    {
      timeoutMs: UPGRADE_CONFIRM_TIMEOUT_MS,
      label: `upgrade ${buildingName} in ${townName}`,
    },
  ).catch(() => false);

  closeGamePopup();

  if (!started) {
    // Keep the entry. Worst case the upgrade did start and we simply failed to
    // see it, in which case the next lap finds the town building and moves on.
    return endTownTurn(
      `${buildingName} in ${townName}: clicked Upgrade but no building site ` +
        `appeared - leaving it queued`,
    );
  }

  logInfo(`Finished upgrading ${buildingName}`);

  // Drop it from the config so a later re-queue does not repeat it.
  removeBuildingFromQueue(positionId, buildingName, townName);

  return { status: "done" };
}

/* ───────────────────── Scanning buildings per town ─────────────────────── */

/**
 * How long to stay in a town before moving on.
 *
 * Arriving only means the breadcrumb changed. The game delivers the town data
 * in that same response, but Empire Overview records it from its own ajax hook
 * a moment later, and the town cache reads `ikariam.model`. Leaving the instant
 * the breadcrumb flips can outrun both, which is how a scan could walk every
 * town and still leave most of them blank.
 */
const SCAN_SETTLE_MS = 1200;

/** Guards against a second scan being started while one is walking towns. */
let scanning = false;

/**
 * Visit each town in turn so the game loads its building data.
 * The original hard-capped this at the first 14 towns (`index <= 13`).
 *
 * Three things the original did not do, each of which made a failed scan look
 * like a scan that did nothing:
 *
 *  1. **One unreachable town no longer aborts the rest.** `gotoTown` throws on
 *     timeout, and the caller invokes this as `void scanBuildings()`, so the
 *     rejection vanished into an unhandled promise and the remaining towns were
 *     never visited — with nothing logged anywhere.
 *  2. **It reports what happened.** A scan takes tens of seconds and changed
 *     nothing on screen until now.
 *  3. **It records the town cache as it goes.** The walk already has every town
 *     open; taking the snapshot here is free and is what Auto Wine falls back on
 *     when the Empire Overview board has no figures.
 *
 * Resolves `true` once the scan has finished, `false` when it refused to start.
 */
export async function scanBuildings(
  maxTowns = 14,
  /**
   * Whether the shared task runner is currently active. Injected because the
   * runner is owned by `app.ts`; the queue itself does not know.
   */
  queueIsRunning: () => boolean = () => false,
  /**
   * Told why, when the scan refuses to start. A caller that passes it shows
   * the reason itself (Crawl Wine, in its "could not crawl" toast); without
   * it the reason is shown here. Both used to show, the same words twice.
   */
  onRefused?: (reason: string) => void,
): Promise<boolean> {
  const refuse = (reason: string): false => {
    if (onRefused) onRefused(reason);
    else showToast(reason);
    return false;
  };
  if (scanning) return refuse(SCAN.alreadyRunning);

  const limit = Math.min(getTownCount(), maxTowns);
  if (limit === 0) return refuse(SCAN.noTownList);

  // The queue runner navigates too. Two of them steering the same page means
  // whichever loses the race times out.
  if (queueIsRunning()) return refuse(SCAN.queueRunning);

  // Ask the game for every town instead of walking to each one, when the
  // model is readable. Measured: 2367 ms per town walking, 328-841 ms per
  // request. The walk stays as the fallback, because it needs nothing but
  // the page.
  if (ownTownIds().length > 0) {
    scanning = true;
    try {
      const result = await syncAllTowns();
      const summary = SCAN.syncFinished(
        result.synced,
        result.synced + result.failed.length,
        (result.elapsedMs / MS_PER_SECOND).toFixed(1),
        result.failed.join(", "),
      );
      logInfo(summary);
      showToast(summary);
      return true;
    } catch (e) {
      logInfo(
        `Sync failed, falling back to walking the towns - ${errorMessage(e)}`,
      );
    } finally {
      scanning = false;
    }
  }

  scanning = true;
  const failed: string[] = [];
  let visited = 0;

  try {
    visited = await walkTowns(0, limit, visited, failed);
  } finally {
    scanning = false;
    forgetWalkScan();
    backToCity("building scan finished");
  }

  const summary = SCAN.walkFinished(visited, limit, failed.join(", "));
  logInfo(summary);
  showToast(summary);
  return true;
}

/**
 * Where a walking scan had got to, for the next page: a town switch reloads
 * the page, which ended the walk at its first switch, so Auto Wine's Start
 * and Crawl Wine never finished either. In `sessionStorage` (this tab), per
 * account.
 */
interface WalkScanProgress {
  /** Dropdown index of the next town to open. */
  next: number;
  limit: number;
  visited: number;
  failed: string[];
  savedAt: number;
}

const WALK_SCAN_KEY = "ikaWalkScan";
/** An older walk is not resumed: the player has moved on since. */
const WALK_SCAN_RESUME_MS = 5 * 60_000;

function walkScanKey(): string {
  return getState().accountName + WALK_SCAN_KEY;
}

function saveWalkScan(progress: WalkScanProgress): void {
  try {
    sessionStorage.setItem(walkScanKey(), JSON.stringify(progress));
  } catch {
    // Not kept: a reload ends the walk, as before.
  }
}

function forgetWalkScan(): void {
  try {
    sessionStorage.removeItem(walkScanKey());
  } catch {
    // Nothing kept to forget.
  }
}

function readWalkScan(): WalkScanProgress | null {
  try {
    const raw: unknown = JSON.parse(
      sessionStorage.getItem(walkScanKey()) ?? "null",
    );
    const progress = raw as Partial<WalkScanProgress> | null;
    if (
      !progress ||
      !Number.isInteger(progress.next) ||
      !Number.isInteger(progress.limit) ||
      !Number.isInteger(progress.visited) ||
      typeof progress.savedAt !== "number" ||
      !Array.isArray(progress.failed) ||
      !progress.failed.every((name) => typeof name === "string")
    ) {
      return null;
    }
    return progress as WalkScanProgress;
  } catch {
    return null;
  }
}

/**
 * Open towns `from` to `limit - 1` one by one and record each; the visited
 * count, with failures added to `failed`. The progress is saved before each
 * switch, pointing at the town after it: when the switch reloads the page,
 * the next page goes on from there (`resumeWalkScan`), and a town that never
 * lands is not tried again.
 */
async function walkTowns(
  from: number,
  limit: number,
  visited: number,
  failed: string[],
): Promise<number> {
  for (let i = from; i < limit; i++) {
    const townName = getTownNameFromList(i) || `#${i}`;
    saveWalkScan({ next: i + 1, limit, visited, failed, savedAt: Date.now() });
    try {
      await gotoTown(i);
      await sleep(SCAN_SETTLE_MS);
      recordCurrentTown(getState().account);
      visited++;
    } catch (e) {
      failed.push(townName);
      logInfo(`Scan: could not open ${townName} — ${errorMessage(e)}`);
    }
  }
  return visited;
}

/**
 * Go on with a walking scan an earlier page of this tab started, when its
 * town switch reloaded the page: this page is the town it switched to, so it
 * is recorded, then the walk carries on. True when there was one to go on
 * with. What started the scan (Auto Wine's Start, Crawl Wine) is not resumed
 * — it would act on a page the player did not press anything on — so the
 * summary asks for it to be pressed again.
 */
export async function resumeWalkScan(
  queueIsRunning: () => boolean = () => false,
): Promise<boolean> {
  const progress = readWalkScan();
  if (!progress) return false;
  forgetWalkScan();
  if (Date.now() - progress.savedAt > WALK_SCAN_RESUME_MS) return false;
  if (scanning) return false;
  // As at the start: the runner changes town too.
  if (queueIsRunning()) {
    showToast(SCAN.queueRunning);
    return false;
  }

  scanning = true;
  const failed = [...progress.failed];
  let visited = progress.visited;
  try {
    await sleep(SCAN_SETTLE_MS);
    recordCurrentTown(getState().account);
    visited++;
    visited = await walkTowns(progress.next, progress.limit, visited, failed);
  } finally {
    scanning = false;
    forgetWalkScan();
    backToCity("building scan finished");
  }

  const summary =
    SCAN.walkFinished(visited, progress.limit, failed.join(", ")) +
    SCAN.walkResumed;
  logInfo(summary);
  showToast(summary);
  return true;
}

export interface BuildingSlot {
  buildingName: string;
  positionId: string;
}

/** What a building slot on the city view says about itself. */
interface SlotReading {
  /** "Warehouse", or the whole title when it has no level in brackets. */
  name: string;
  /** The level built so far; null when the title carries no brackets. */
  level: number | null;
  /** A level is being built right now. */
  upgrading: boolean;
}

function readBuildingSlot(element: Element): SlotReading {
  const title =
    qs(SEL.buildingHover, element)?.getAttribute("title")?.trim() ?? "";
  // "Warehouse (12)"; a building whose first level is being built reads
  // "Warehouse (Under construction)" instead, in the game's language. So
  // anything in the brackets that is not a number is level 0, without
  // reading the words; the `constructionSite` class says a level is being
  // built.
  const bracketed = title.match(/^(.*?)\s*\((.*)\)$/);
  const upgrading = element.classList.contains("constructionSite");
  if (!bracketed) return { name: title, level: null, upgrading };
  const inBrackets = bracketed[2].trim();
  return {
    name: bracketed[1],
    level: /^\d+$/.test(inBrackets) ? Number(inBrackets) : 0,
    upgrading,
  };
}

/** The label a slot is listed and saved under: `"Warehouse 12"`. */
function slotLabel({ name, level, upgrading }: SlotReading): string {
  const label = level === null ? name : `${name} ${level}`;
  // While upgrading, the level shown is still the old one — add one.
  return upgrading ? withLevel(label, levelOf(label) + 1) : label;
}

/** What each building slot of the town on screen holds, in page order. */
export function readTownSlots(): SlotState[] {
  return qsa(SEL.buildings).map((element) => ({
    positionId: qs(SEL.buildingHover, element)?.id.trim() ?? "",
    ...readBuildingSlot(element),
  }));
}

/** The settings dialog's list for these slots, sorted by label. */
export function buildingSlotsOf(slots: readonly SlotState[]): BuildingSlot[] {
  const listed: BuildingSlot[] = slots.map((slot) => ({
    buildingName: slotLabel(slot),
    positionId: slot.positionId,
  }));
  listed.sort(compareValues<BuildingSlot>("buildingName"));
  return listed;
}

/** Buildings in the currently open town, for the settings dialog. */
export function listBuildingsInCurrentTown(): BuildingSlot[] {
  return buildingSlotsOf(readTownSlots());
}

/**
 * The id the city view gives slot N's hoverable: `js_CityPosition8Link`.
 * Saved upgrades store this id, and the task handler clicks it.
 */
function positionLinkId(slotNumber: number): string {
  return `js_CityPosition${slotNumber}Link`;
}

/**
 * One entry of the `position` array the game sends with a town:
 * `{ name: "Warehouse", level: 20, isBusy: false, building: "warehouse" }`,
 * or `{ buildingId: null, building: "buildingGround land" }` for an empty slot.
 * The entry's index in the array is its slot number.
 */
interface PositionEntry {
  name?: unknown;
  level?: unknown;
  building?: unknown;
  isBusy?: unknown;
  completed?: unknown;
}

/** What a `position` entry says about its slot; null for an empty slot. */
function readPositionEntry(entry: unknown): SlotReading | null {
  if (entry === null || typeof entry !== "object") return null;
  const { name, level, building, isBusy, completed } = entry as PositionEntry;
  if (typeof name !== "string" || name.trim() === "") return null;
  // The same slots the city view's selector leaves out.
  if (typeof building === "string" && building.startsWith("buildingGround")) {
    return null;
  }
  const levelNumber = Number(level);
  return {
    name: name.trim(),
    level: Number.isInteger(levelNumber) && levelNumber >= 0 ? levelNumber : 0,
    // `completed` is the end time of a level being built, the field the
    // Empire Overview board reads; `isBusy` is sent alongside it.
    upgrading:
      isBusy === true ||
      (completed !== undefined && completed !== null && Number(completed) > 0),
  };
}

/**
 * What each slot holds, from the `position` array the game sends with a
 * town: the same readings `readTownSlots` takes from the city view.
 */
export function slotStatesFromPositions(positions: unknown): SlotState[] {
  if (!Array.isArray(positions)) return [];
  const slots: SlotState[] = [];
  positions.forEach((entry, slotNumber) => {
    const reading = readPositionEntry(entry);
    if (reading === null) return;
    slots.push({ positionId: positionLinkId(slotNumber), ...reading });
  });
  return slots;
}

/**
 * A town's buildings from the `position` array the game sends with it, as
 * the settings dialog lists them: the same labels and ids as
 * `listBuildingsInCurrentTown` reads from the city view.
 */
export function buildingsFromPositions(positions: unknown): BuildingSlot[] {
  return buildingSlotsOf(slotStatesFromPositions(positions));
}

/**
 * The `position` array of town `cityId` in a response, or null when the
 * response carries none for that town.
 *
 * Read from `updateGlobalData.backgroundData`, else from
 * `updateBackgroundData`, the two places the board reads buildings from. The
 * town's id is checked, so another town's slots are never listed, and saved,
 * under this one.
 */
export function positionsFromResponse(
  entries: readonly unknown[],
  cityId: string,
): unknown[] | null {
  const backgrounds: unknown[] = [];
  for (const entry of entries) {
    if (!Array.isArray(entry)) continue;
    const payload = entry[1] as { backgroundData?: unknown } | null | undefined;
    if (entry[0] === "updateGlobalData")
      backgrounds.push(payload?.backgroundData);
    if (entry[0] === "updateBackgroundData") backgrounds.push(payload);
  }
  for (const background of backgrounds) {
    if (background === null || typeof background !== "object") continue;
    const { id, position } = background as { id?: unknown; position?: unknown };
    if (String(id) === cityId && Array.isArray(position)) return position;
  }
  return null;
}

/**
 * Ask the game for town `cityId` and read its slots, without leaving the
 * town on screen: a town switch reloads the page, and the dialog with it.
 * Null when the answer carries no buildings for that town.
 */
export async function fetchTownSlots(
  cityId: string,
): Promise<SlotState[] | null> {
  const positions = positionsFromResponse(await fetchTown(cityId), cityId);
  return positions === null ? null : slotStatesFromPositions(positions);
}

/* ─────────────────── Building levels on the city view ──────────────────── */

/** The label each building on the city view carries. */
export const BUILDING_LEVEL_CLASS = "ika-building-level";

/** "12", or "12→13" while level 13 is being built. */
function buildingLevelText(reading: SlotReading): string | null {
  if (reading.level === null) return null;
  return reading.upgrading
    ? `${reading.level}→${reading.level + 1}`
    : String(reading.level);
}

/**
 * Write each building's level on the city view.
 *
 * The level comes from the same title the settings dialog reads. A label is
 * only written when its text changed, so the observer below, which sees the
 * label's own insertion, settles after one pass instead of looping.
 */
export function showBuildingLevels(): void {
  for (const element of qsa(SEL.buildings)) {
    const text = buildingLevelText(readBuildingSlot(element));
    let label = qs(`.${BUILDING_LEVEL_CLASS}`, element);
    if (text === null) {
      label?.remove();
      continue;
    }
    if (!label) {
      label = document.createElement("span");
      label.className = BUILDING_LEVEL_CLASS;
      element.appendChild(label);
    }
    if (label.textContent !== text) label.textContent = text;
  }
}

/**
 * Keep the levels current. The game redraws the town with its own ajax and
 * changes a slot's title and class when an upgrade starts or ends, so the
 * whole page is watched. The observer already hands over a burst of changes
 * as one batch, so each batch is one pass, with no timer of its own.
 */
export function startBuildingLevelObserver(): MutationObserver {
  showBuildingLevels();

  const observer = new MutationObserver(() => {
    showBuildingLevels();
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class", "title"],
  });
  return observer;
}
