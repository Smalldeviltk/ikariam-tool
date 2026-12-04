/**
 * Crawl → Debug: every measurement the handover still waits on from the game
 * (`docs/session-handover.md` sections B and F), saved in one file per press.
 *
 * Each measurement is one probe in `PROBES`. A new point to measure on the
 * game is one more entry there, keyed by the handover row it settles. A probe
 * that cannot be read on the page open now says what to open instead, so the
 * file always holds every probe and the reader sees which ones still need a
 * visit to another screen.
 *
 * Two probes read what recorders noted earlier, because the moment they look
 * at has passed by the time Debug is pressed: the page's own unload around a
 * town switch (`recordPageLoad` / the `pagehide` listener), and the size of
 * each settings popup as it opened (`recordPopupWidths`) — the Crawl dialog
 * takes the same popup, so Transport, Auto Build and Pirate cannot be
 * measured while it is open.
 *
 * The file is diagnostics, like the Bug Report: its field names and notes are
 * English and stay in this module, not in the messages.
 */

import { qs, qsa } from "@core/dom";
import { getBuildInfo } from "@core/bug-report";
import { errorMessage } from "@core/format";
import {
  findNotesText,
  ikariamRequest,
  tokenInEntries,
  townSwitchTraces,
} from "@core/ikariam/http";
import { pageWindow, readBoardNumberFormat } from "@core/ikariam/globals";
import {
  getModel,
  modelCurrentCityId,
  modelOwnCities,
  modelWineSpendingsKind,
} from "@core/ikariam/model";
import { getBugs } from "@core/bug-report";
import { empireKeyPrefix } from "@core/storage";
import { DIALOG_ID, SEL } from "@core/ikariam/selectors";

/** What one probe found. */
export type ProbeResult =
  | { status: "measured"; value: unknown }
  /** Not readable here; `open` says where it is. */
  | { status: "notOnThisPage"; open: string }
  /** A probe that asks the game, not sent while the queue is at work. */
  | { status: "refused"; reason: string }
  | { status: "failed"; error: string };

/** A probe's record in the file: what it answers, and what it found. */
export interface ProbeRecord {
  /** The handover row it settles, e.g. "B2". */
  handover: string;
  question: string;
  result: ProbeResult;
}

/** What a probe gets: whether it may ask the game, and where to note tokens. */
export interface ProbeContext {
  /** Why requests are not sent now, or `null` when they may be. */
  requestsRefused: string | null;
  /** Session tokens seen in answers, for the file's redaction. */
  tokens: Set<string>;
  /** The account, for what the board stored under its name. */
  accountName: string;
  /**
   * The id of the panel's "Queue held" line. Passed in rather than imported:
   * the panel module imports half the features, and importing it here closed
   * an import cycle through the dialogs.
   */
  queueHeldLineId: string;
}

interface Probe {
  id: string;
  handover: string;
  question: string;
  run: (context: ProbeContext) => ProbeResult | Promise<ProbeResult>;
}

/* ─────────────────────────────── Recorders ─────────────────────────────── */

/** This tab's last page loads and unloads, oldest first. */
export const PAGE_LIFECYCLE_KEY = "ikaPageLifecycle";
/** The last size of each settings popup Debug reports, by its kind. */
export const POPUP_WIDTHS_KEY = "ikaPopupWidths";
/** How many page events are kept: a few town switches' worth. */
const PAGE_LIFECYCLE_KEPT = 30;

interface PageEvent {
  type: "load" | "pagehide";
  at: number;
  url: string;
  /** On a load: the town the game's model says is open (URLs often carry none). */
  cityId?: string | null;
  /** On a load: a town switch was sent from the page before it. */
  afterSwitch?: boolean;
}

function readSession<T>(key: string, fallback: T): T {
  try {
    const raw = sessionStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function writeSession(key: string, value: unknown): void {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Without sessionStorage the probe reports what it has: nothing.
  }
}

function notePageEvent(event: PageEvent): void {
  const events = readSession<PageEvent[]>(PAGE_LIFECYCLE_KEY, []);
  events.push(event);
  writeSession(PAGE_LIFECYCLE_KEY, events.slice(-PAGE_LIFECYCLE_KEPT));
}

/**
 * Note this page's load, and its unload when it comes. Called at startup,
 * before anything acts on a town switch the page before sent: `afterSwitch`
 * is whether one was still pending, which is what tells a switch's reload
 * from any other.
 */
export function recordPageLoad(afterSwitch: boolean): void {
  const town = modelCurrentCityId();
  notePageEvent({
    type: "load",
    at: Date.now(),
    url: location.href,
    cityId: town === null ? null : String(town),
    afterSwitch,
  });
  window.addEventListener("pagehide", () =>
    notePageEvent({ type: "pagehide", at: Date.now(), url: location.href }),
  );
}

interface PopupWidths {
  /** As drawn: Auto Build's is the town's name. */
  title: string;
  at: number;
  viewport: number;
  dialog: number;
  /** The frame's own classes: whether it is the `.popupMessage` the CSS names. */
  dialogClass: string;
  /** How the header is laid out, for why a width rule does or does not take. */
  header: {
    position: string;
    float: string;
    display: string;
    width: string;
    inlineStyle: string | null;
  } | null;
  /** The frame's own parts (header, content, footer…), by their classes. */
  parts: { className: string; width: number }[];
}

/** Note the size of the popup just drawn, under its kind. */
export function recordPopupWidths(kind: string, title: string): void {
  const dialog = qs<HTMLElement>(`#${DIALOG_ID}`);
  if (!dialog) return;
  const parts = [...dialog.children].map((part) => ({
    className: part.className,
    width: (part as HTMLElement).offsetWidth,
  }));
  const all = readSession<Record<string, PopupWidths>>(POPUP_WIDTHS_KEY, {});
  const header = qs<HTMLElement>(`#${DIALOG_ID} > .header`);
  const headerStyle = header ? getComputedStyle(header) : null;
  all[kind] = {
    title,
    at: Date.now(),
    viewport: window.innerWidth,
    dialog: dialog.offsetWidth,
    dialogClass: dialog.className,
    header:
      header && headerStyle
        ? {
            position: headerStyle.position,
            float: headerStyle.cssFloat,
            display: headerStyle.display,
            width: headerStyle.width,
            inlineStyle: header.getAttribute("style"),
          }
        : null,
    parts,
  };
  writeSession(POPUP_WIDTHS_KEY, all);
}

/* ──────────────────────────────── Probes ───────────────────────────────── */

const ON_CITY_VIEW = "the city view of one of your towns";

/** The `cityId` of a page address, or `null` when it has none. */
function cityIdInUrl(url: string): string | null {
  try {
    return new URL(url).searchParams.get("cityId");
  } catch {
    return null;
  }
}

/** The city view's building slots, or `null` off the city view. */
function citySlots(): HTMLElement[] | null {
  const slots = qsa<HTMLElement>("div[id^='position'].building");
  return slots.length > 0 ? slots : null;
}

/** Every string inside a response, for finding the HTML it carries. */
function stringsIn(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((item) => stringsIn(item, out));
  else if (value && typeof value === "object")
    Object.values(value).forEach((item) => stringsIn(item, out));
  return out;
}

/** The entry of a response with this name, e.g. `updateGlobalData`. */
function entryData(entries: unknown[], name: string): unknown {
  const entry = entries.find(
    (item) => Array.isArray(item) && item[0] === name,
  ) as unknown[] | undefined;
  return entry?.[1];
}

/** Ask the game, noting the token its answer carries. */
async function ask(
  request: Record<string, string | number>,
  context: ProbeContext,
): Promise<unknown[]> {
  const entries = await ikariamRequest(request);
  const token = tokenInEntries(entries);
  if (token) context.tokens.add(token);
  return entries;
}

const CELL_CHARS = 60;
const ROWS_KEPT = 40;

/** The text of each cell of each table in a piece of HTML. */
function tableCells(html: string): string[][][] {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return [...doc.querySelectorAll("table")].map((table) =>
    [...table.querySelectorAll("tr")]
      .slice(0, ROWS_KEPT)
      .map((row) =>
        [...row.querySelectorAll("th, td")].map((cell) =>
          (cell.textContent ?? "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, CELL_CHARS),
        ),
      ),
  );
}

const NOTES_HTML_CHARS = 1500;
/** Cells kept per troops table, and characters per cell. */
const MILITARY_CELLS_KEPT = 40;
const MILITARY_CELL_CHARS = 24;

/**
 * One table of the Troops in town view as the board reads it on the page
 * (`parseCityMilitary`: the `td` cells of `#tabUnits > div.contentBox01h`
 * and `#tabShips > …`, by position), with the header cells' text or picture
 * title, to tell which position is which unit.
 */
function troopsTable(doc: Document, tab: string) {
  const box = doc.querySelector(`#${tab} > div.contentBox01h`);
  if (!box) return null;
  const text = (element: Element) =>
    (
      element.textContent?.trim() ||
      element.querySelector("img")?.getAttribute("title") ||
      element.querySelector("img")?.getAttribute("alt") ||
      ""
    )
      .replace(/\s+/g, " ")
      .slice(0, MILITARY_CELL_CHARS);
  return {
    headers: [...box.querySelectorAll("th")]
      .slice(0, MILITARY_CELLS_KEPT)
      .map(text),
    cells: [...box.querySelectorAll("td")]
      .slice(0, MILITARY_CELLS_KEPT)
      .map(text),
  };
}
/** The board's last errors kept in the file, and how much of each message. */
const BOARD_BUGS_KEPT = 8;
const BUG_MESSAGE_CHARS = 200;

export const PROBES: readonly Probe[] = [
  {
    id: "townList",
    handover: "B1, B3",
    question:
      "This account's towns, id to name, as the game's model lists them: for reading the town switches and the Finances rows",
    run: () => {
      const towns = modelOwnCities();
      if (towns.length === 0)
        return { status: "notOnThisPage", open: "any page of the game" };
      return {
        status: "measured",
        value: towns.map((town) => [String(town.id), town.name]),
      };
    },
  },
  {
    id: "board",
    handover: "B6",
    question:
      "The Empire Overview board: what it drew, what it stored for this account, the page's jQuery UI, and its last errors (empty in the extension build, 03/12)",
    run: (context) => {
      const count = (selector: string) => qsa(selector).length;
      let stored: Record<string, unknown> | null = null;
      try {
        stored = JSON.parse(
          localStorage.getItem(
            empireKeyPrefix(context.accountName) + "cities",
          ) ?? "null",
        );
      } catch {
        stored = null;
      }
      const bugs = getBugs()
        .filter((bug) => {
          const latest = bug.contexts[bug.contexts.length - 1] as
            { build?: { script?: string } } | undefined;
          return latest?.build?.script === "empire-overview";
        })
        .sort((a, b) => b.lastAt - a.lastAt)
        .slice(0, BOARD_BUGS_KEPT)
        .map((bug) => ({
          kind: bug.kind,
          message: bug.message.slice(0, BUG_MESSAGE_CHARS),
          count: bug.count,
          lastAt: new Date(bug.lastAt).toISOString(),
          where: (bug.contexts[bug.contexts.length - 1] as { where?: unknown })
            ?.where,
          stack: bug.stack?.split("\n").slice(0, 4).join("\n"),
        }));
      const page = pageWindow as unknown as {
        jQuery?: { ui?: { version?: string } };
      };
      return {
        status: "measured",
        value: {
          drawn: {
            board: count("#empireBoard"),
            tabs: count("#empire_Tabs"),
            resTabTownRows: count("#ResTab > table > tbody > tr"),
            // Rows can be there with every cell blank: count the figures.
            stockCellsWithFigures: qsa("#ResTab span.current").filter((cell) =>
              /\d/.test(cell.textContent ?? ""),
            ).length,
            buildTab: count("#BuildTab"),
            menuEntry: qs(".empire_Menu .namebox")?.textContent?.trim() ?? null,
          },
          pageJQueryUi: page.jQuery?.ui?.version ?? null,
          stored:
            stored === null
              ? null
              : {
                  towns: Object.keys(stored).length,
                  // A town is created with every resource `_measured: false`;
                  // one the game has told the board about has a real one.
                  townsWithFigures: Object.values(stored).filter((town) =>
                    Object.values(
                      (
                        town as {
                          _resources?: Record<string, { _measured?: unknown }>;
                        }
                      )?._resources ?? {},
                    ).some((resource) => resource?._measured !== false),
                  ).length,
                  ids: Object.keys(stored),
                },
          bugs,
        },
      };
    },
  },
  {
    id: "townSwitches",
    handover: "B1",
    question:
      "Town switches that did not land: the answer, the token tags and the tool's last requests of each",
    run: () => ({ status: "measured", value: townSwitchTraces() }),
  },
  {
    id: "modelWineSpendings",
    handover: "B2",
    question:
      "ikariam.model.wineSpendings, the page's dataSetForView.wineSpendings (what the board reads on a page load) and the Wine Press level of the town on screen (compare with townHallWineSpendings: gross or net of the press?)",
    run: () => {
      if (!citySlots()) return { status: "notOnThisPage", open: ON_CITY_VIEW };
      const press = qs<HTMLElement>(SEL.winePress);
      const level = press?.className.match(/\blevel(\d+)\b/)?.[1];
      return {
        status: "measured",
        value: {
          cityId: modelCurrentCityId(),
          modelWineSpendings: getModel()?.wineSpendings ?? null,
          dataSetForViewWineSpendings:
            (
              pageWindow as unknown as {
                dataSetForView?: { wineSpendings?: unknown };
              }
            ).dataSetForView?.wineSpendings ?? null,
          winePressLevel: level === undefined ? null : Number(level),
          // How the tool reads the model's figure now (`model.ts`).
          modelReadAs: modelWineSpendingsKind(),
        },
      };
    },
  },
  {
    id: "townHallWineSpendings",
    handover: "B2",
    question:
      "headerData.wineSpendings of the town on screen, asked of the game at the same moment",
    run: async (context) => {
      if (context.requestsRefused)
        return { status: "refused", reason: context.requestsRefused };
      const cityId = modelCurrentCityId();
      if (cityId === null)
        return { status: "notOnThisPage", open: ON_CITY_VIEW };
      const entries = await ask(
        {
          view: "townHall",
          cityId,
          position: 0,
          backgroundView: "city",
          currentCityId: cityId,
        },
        context,
      );
      const global = entryData(entries, "updateGlobalData") as
        { headerData?: { wineSpendings?: unknown } } | undefined;
      return {
        status: "measured",
        value: {
          cityId,
          headerWineSpendings: global?.headerData?.wineSpendings ?? null,
        },
      };
    },
  },
  {
    id: "financesTable",
    handover: "B3",
    question:
      "The Finances table, cell by cell: how its rows map to towns (parseFinances reads them by key order)",
    run: async (context) => {
      if (context.requestsRefused)
        return { status: "refused", reason: context.requestsRefused };
      const entries = await ask({ view: "finances" }, context);
      const html = stringsIn(entries).find((text) => /<table/i.test(text));
      return {
        status: "measured",
        value: { tables: html === undefined ? [] : tableCells(html) },
      };
    },
  },
  {
    id: "popupWidths",
    handover: "B4",
    question:
      "The popup frame's width and its parts' widths, as Transport, Auto Build and Pirate Settings last opened in this tab",
    run: () => {
      const all = readSession<Record<string, PopupWidths>>(
        POPUP_WIDTHS_KEY,
        {},
      );
      const dialogs = [
        "transportSettings",
        "autoBuildSettings",
        "pirateSettings",
      ];
      if (!dialogs.some((kind) => kind in all))
        return {
          status: "notOnThisPage",
          open: "Transport Settings, Auto Build Settings and Pirate Settings, one after the other, then Debug",
        };
      return {
        status: "measured",
        value: Object.fromEntries(
          dialogs.map((kind) => [kind, all[kind] ?? "not opened in this tab"]),
        ),
      };
    },
  },
  {
    id: "trainingCounts",
    handover: "B5",
    question:
      "The counts the game writes beside units in training: a thousands separator or a k?",
    run: () => {
      const armies = qsa("#unitConstructionList .army");
      if (armies.length === 0)
        return {
          status: "notOnThisPage",
          open: "a barracks or shipyard with units in training",
        };
      return {
        status: "measured",
        value: armies.map(
          (army) => army.nextElementSibling?.textContent?.trim() ?? null,
        ),
      };
    },
  },
  {
    id: "packaging",
    handover: "B6",
    question:
      "Which build runs: the extension or the userscript, its version, and the page's jQuery (run from the extension, this file shows it loaded)",
    run: () => {
      const page = pageWindow as unknown as {
        jQuery?: { fn?: { jquery?: string } };
      };
      return {
        status: "measured",
        value: {
          // Which build this is: `build.packaging`. (A `GM_info` check was
          // here and read false under Tampermonkey: Send Resources runs with
          // `@grant none`, which does not expose it.)
          build: getBuildInfo(),
          pageJQuery: page.jQuery?.fn?.jquery ?? null,
          userAgent: navigator.userAgent,
        },
      };
    },
  },
  {
    id: "pageLifecycle",
    handover: "B8",
    question:
      "Does pagehide come before the reload of a town switch? This tab's last loads and unloads",
    run: () => {
      const events = readSession<PageEvent[]>(PAGE_LIFECYCLE_KEY, []);
      const switchLoads = events
        .map((event, index) => ({ event, index }))
        .filter(({ event }) => event.type === "load" && event.afterSwitch);
      const afterPagehide = (index: number) =>
        index > 0 && events[index - 1].type === "pagehide";
      // Every load into another town than the load before, whoever switched:
      // the first measurement (03/12) was a switch the player made, which
      // `afterSwitch` (a switch this tool sent) does not cover.
      const townChanges: number[] = [];
      let previousTown: string | null = null;
      events.forEach((event, index) => {
        if (event.type !== "load") return;
        const town = event.cityId ?? cityIdInUrl(event.url);
        if (previousTown !== null && town !== null && town !== previousTown)
          townChanges.push(index);
        if (town !== null) previousTown = town;
      });
      return {
        status: "measured",
        value: {
          switchReloads: switchLoads.length,
          switchReloadsAfterPagehide: switchLoads.filter(({ index }) =>
            afterPagehide(index),
          ).length,
          townChangeReloads: townChanges.length,
          townChangeReloadsAfterPagehide:
            townChanges.filter(afterPagehide).length,
          events,
        },
      };
    },
  },
  {
    id: "sharedWindow",
    handover: "B9",
    question:
      "Do both scripts see one page window? Send Resources looks for what the Empire Overview board publishes on it",
    run: () => {
      const boardOnPage = qs("#empireBoard") !== null;
      if (!boardOnPage)
        return {
          status: "notOnThisPage",
          open: "a page with the Empire Overview board running",
        };
      const format = readBoardNumberFormat();
      return {
        status: "measured",
        value: {
          boardOnPage,
          boardPublished: format !== null,
          shared: format !== null,
        },
      };
    },
  },
  {
    id: "queueHeldLine",
    handover: "F",
    question:
      "The panel's \"Queue held\" line while hidden: does the game's CSS show it anyway?",
    run: (context) => {
      const line = qs<HTMLElement>(`#${context.queueHeldLineId}`);
      if (!line)
        return { status: "notOnThisPage", open: "the Send Resources panel" };
      return {
        status: "measured",
        value: {
          hidden: line.hidden,
          computedDisplay: getComputedStyle(line).display,
        },
      };
    },
  },
  {
    id: "buildingTitles",
    handover: "F",
    question:
      "Each building slot's class and title on the city view: where the game's names differ from the page's",
    run: () => {
      const slots = citySlots();
      if (!slots) return { status: "notOnThisPage", open: ON_CITY_VIEW };
      return {
        status: "measured",
        value: slots.map((slot) => ({
          position: slot.id,
          className: slot.className,
          title: slot.querySelector("a[title]")?.getAttribute("title") ?? null,
        })),
      };
    },
  },
  {
    id: "cityMilitary",
    handover: "Military",
    question:
      "The Troops in town view asked of the game, for the town on screen and another one: is it each town's own, and are its tables the ones the board reads (for a Scan that loads the troops)",
    run: async (context) => {
      if (context.requestsRefused)
        return { status: "refused", reason: context.requestsRefused };
      const current = modelCurrentCityId();
      if (current === null)
        return { status: "notOnThisPage", open: ON_CITY_VIEW };
      const other = modelOwnCities()
        .map((town) => Number(town.id))
        .find((id) => id !== current);
      // The other town first, the one on screen last, so the game's
      // selection ends where the player is.
      const towns = other === undefined ? [current] : [other, current];
      const answers = [];
      for (const cityId of towns) {
        // `currentCityId` the town asked for, as Scan's Town Hall request
        // does (`fetchTown`): asked with the town on screen's (03/12) the
        // game answered with the town on screen's garrison.
        const entries = await ask(
          {
            view: "cityMilitary",
            activeTab: "tabUnits",
            cityId,
            backgroundView: "city",
            currentCityId: cityId,
            templateView: "cityMilitary",
          },
          context,
        );
        const html =
          stringsIn(entries).find((text) => /id=["']tabUnits["']/.test(text)) ??
          null;
        const doc =
          html === null
            ? null
            : new DOMParser().parseFromString(html, "text/html");
        const global = entryData(entries, "updateGlobalData") as
          { backgroundData?: { id?: unknown } } | undefined;
        answers.push({
          askedFor: cityId,
          entries: entries.map((entry) =>
            Array.isArray(entry) ? String(entry[0]) : typeof entry,
          ),
          backgroundCityId: global?.backgroundData?.id ?? null,
          heading:
            doc?.querySelector("h3, .header h3")?.textContent?.trim() ?? null,
          units: doc ? troopsTable(doc, "tabUnits") : null,
          ships: doc ? troopsTable(doc, "tabShips") : null,
        });
      }
      return {
        status: "measured",
        value: { modelTownAfter: modelCurrentCityId(), answers },
      };
    },
  },
  {
    id: "notepadResponse",
    handover: "F",
    question:
      "The game's answer to view=avatarNotes: its entries, the length of the text found, and the HTML around the box",
    run: async (context) => {
      if (context.requestsRefused)
        return { status: "refused", reason: context.requestsRefused };
      const entries = await ask({ view: "avatarNotes" }, context);
      const html =
        stringsIn(entries).find((text) => /<textarea/i.test(text)) ?? null;
      const box = html === null ? -1 : html.search(/<textarea/i);
      return {
        status: "measured",
        value: {
          entries: entries.map((entry) =>
            Array.isArray(entry) ? String(entry[0]) : typeof entry,
          ),
          notesTextLength: findNotesText(entries)?.length ?? null,
          // The box's text left out (the player's notepad): only its length,
          // above. The markup around it is what the probe is for.
          boxHtml:
            html === null
              ? null
              : html
                  .slice(Math.max(0, box - 300), box + NOTES_HTML_CHARS)
                  .replace(
                    /(<textarea[^>]*>)[\s\S]*?(<\/textarea>)/i,
                    "$1[text left out]$2",
                  ),
        },
      };
    },
  },
];

/** Run every probe; one that throws is recorded as failed, the rest go on. */
export async function runDebugProbes(context: ProbeContext): Promise<{
  probes: Record<string, ProbeRecord>;
  counts: Record<ProbeResult["status"], number>;
}> {
  const probes: Record<string, ProbeRecord> = {};
  const counts = { measured: 0, notOnThisPage: 0, refused: 0, failed: 0 };
  for (const probe of PROBES) {
    let result: ProbeResult;
    try {
      result = await probe.run(context);
    } catch (e) {
      result = { status: "failed", error: errorMessage(e) };
    }
    counts[result.status]++;
    probes[probe.id] = {
      handover: probe.handover,
      question: probe.question,
      result,
    };
  }
  return { probes, counts };
}
