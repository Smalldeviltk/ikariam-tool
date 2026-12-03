/**
 * In-game navigation: reading the town list, switching towns, opening the port.
 *
 * This is the most-used module and the one the original duplicated most:
 * `gotoTown`, `townClick` and `townClickWine` were all the same recursive shape.
 */

import { clickIfPresent, qs, qsa, waitForElement } from "@core/dom";
import { waitFor } from "@core/async";
import {
  getCurrentTownName,
  pageWindow,
  readTownName,
} from "@core/ikariam/globals";
import {
  pageModelToken,
  recordTownSwitch,
  redactTokens,
  responseFeedback,
  tokenTag,
  toolNewestToken,
} from "@core/ikariam/http";
import { modelCityName } from "@core/ikariam/model";
import { SEL } from "@core/ikariam/selectors";
import { logInfo } from "@core/logger";
import { showToast } from "@core/ui/window";
import { ERRORS, MISC } from "@core/messages/send-resources";
import type { TownEntry } from "./types";

/** How long to wait for a town switch before giving up. */
const TOWN_SWITCH_TIMEOUT_MS = 15_000;

/** The town `<li>` nodes. Re-read every time because the DOM is swapped on reload. */
function townNodes(): ChildNode[] {
  const container = qs(SEL.townListContainer);
  return container ? Array.from(container.childNodes) : [];
}

export function getTownCount(): number {
  return townNodes().length;
}

/**
 * The `<a>` inside a town's dropdown entry.
 *
 * Real markup: `<li selectvalue="78038" class="ownCity"><a title="W-Athens"> W-Athens</a></li>`
 * — note the LEADING SPACE inside the anchor, which is why every name read from
 * here is trimmed.
 */
function townAnchor(townNumber: number | string): HTMLElement | null {
  // Indexed through `childNodes`, not `children`: a dropdown index is what
  // every stored task and setting records, and it has always counted nodes.
  // Anything that is not an element (a text node) simply has no anchor.
  const node = townNodes()[Number(townNumber)];
  if (!(node instanceof HTMLElement)) return null;
  const anchor = node.querySelector("a") ?? node.firstElementChild;
  return anchor instanceof HTMLElement ? anchor : null;
}

/**
 * City id of a dropdown entry, from its `selectvalue`. `null` when there is none.
 *
 * Measured: `<li selectvalue="297034">` is the town whose model entry is
 * `city_297034`, so this is the bridge from a dropdown index to the model.
 */
export function townCityId(townNumber: number | string): string | null {
  const node = townNodes()[Number(townNumber)];
  if (!(node instanceof HTMLElement)) return null;
  const cityId = node.getAttribute("selectvalue");
  return cityId && /^\d+$/.test(cityId) ? cityId : null;
}

/**
 * Town name for a dropdown index, always trimmed.
 *
 * Read from the model first, which names the town exactly as the breadcrumb
 * does. The dropdown's `title` does not always: with the game's "show
 * coordinates" option on it reads `"[42:97]  S-Clone1"`, so every name looked
 * up or waited for from it never matched, and Auto Build failed every task
 * with `Town "S-Clone1" not found`. The `title` stays as the fallback for a
 * page without the model.
 */
export function getTownNameFromList(townNumber: number | string): string {
  const cityId = townCityId(townNumber);
  const fromModel = cityId === null ? null : modelCityName(cityId);
  if (fromModel) return fromModel;

  const anchor = townAnchor(townNumber);
  if (!anchor) return "";
  // `title` carries the clean name; the text has a stray leading space, which
  // `readTownName` trims.
  return anchor.getAttribute("title")?.trim() ?? readTownName(anchor);
}

/**
 * Town list for display, ordered by the prefix players put in front of the name.
 *
 * The original assumed a NUMERIC prefix (`"3-Athens"` -> 3) and sorted on
 * `Number(name.split("-")[0])`. Real town names often use a letter prefix
 * instead — a live account shows `W-Athens`, `M-Corinth`, `C-Thebes`,
 * `S-Sparta` (the resource each town trades). `Number("W")` is NaN, and NaN
 * compares false both ways, so the comparator returned 0 for every pair and the
 * sort was a silent no-op for those players.
 *
 * Now: numeric prefixes sort numerically and come first; everything else sorts
 * alphabetically, which groups a letter-prefix scheme the way it was meant.
 *
 * `townNumber` is untouched by any of this — it stays the dropdown position the
 * game navigates by. Only presentation order changes.
 */
export function getTownList(): TownEntry[] {
  const list: TownEntry[] = [];
  for (let i = 0; i < townNodes().length; i++) {
    // Trimmed here, not at each call site: the raw innerHTML carries a leading
    // space, and `getTownNameFromList` trims while this used not to — so the
    // same town had two different spellings depending on which one you asked.
    const townName = getTownNameFromList(i);
    list.push({
      index: Number(townName.split("-")[0]),
      townNumber: i,
      townName,
    });
  }

  list.sort((a, b) => {
    const aNumbered = Number.isFinite(a.index);
    const bNumbered = Number.isFinite(b.index);
    if (aNumbered && bNumbered) {
      return a.index - b.index || a.townName.localeCompare(b.townName);
    }
    if (aNumbered) return -1;
    if (bNumbered) return 1;
    return a.townName.localeCompare(b.townName);
  });
  return list;
}

/** Dropdown index of a town, looked up by name. `null` when not found. */
export function getTownNumberByName(townName: string): number | null {
  const target = townName.trim();
  for (let i = 0; i < townNodes().length; i++) {
    if (getTownNameFromList(i) === target) return i;
  }
  return null;
}

/**
 * The town switch sent last, kept in `sessionStorage` across the page load it
 * causes, so the next page can tell whether it landed. This tab only, and out
 * of the data export, like the board's pending view.
 */
const PENDING_SWITCH_KEY = "ika_pendingTownSwitch";

/** Whether the page before sent a town switch not settled yet. */
export function townSwitchPending(): boolean {
  try {
    return sessionStorage.getItem(PENDING_SWITCH_KEY) !== null;
  } catch {
    return false;
  }
}

/**
 * How long a sent switch counts as just sent. A switch reloads the page in
 * about 0.3 s (measured 02/10); past this, sending it again is a new attempt.
 */
const SWITCH_LANDING_WINDOW_MS = 30_000;

interface PendingSwitch {
  target: string;
  /** The target's city id, as the switch request names it. */
  cityId?: string;
  sentAt: number;
  /** Whether the landing in another town was already traced. */
  traced?: boolean;
  /** Whether it was sent again after the server refused it. */
  resent?: boolean;
}

/**
 * Thrown by `gotoTown` when the same switch was sent within
 * `SWITCH_LANDING_WINDOW_MS` and the page is still in another town. A caller
 * that would lose its task to the runner's give-up (after a few throws in a
 * row, well inside the window) can catch it and wait its turn instead.
 */
export class TownSwitchPendingError extends Error {}

function readPendingSwitch(): PendingSwitch | null {
  try {
    const raw = sessionStorage.getItem(PENDING_SWITCH_KEY);
    return raw ? (JSON.parse(raw) as PendingSwitch) : null;
  } catch {
    return null;
  }
}

function forgetPendingSwitch(): void {
  sessionStorage.removeItem(PENDING_SWITCH_KEY);
}

/**
 * Whether a town switch was sent within `SWITCH_LANDING_WINDOW_MS` and the
 * page is not in its town yet. A request of ours that moves the session
 * token (an action) should wait meanwhile: a switch is refused when the
 * token it carries is no longer the newest.
 */
export function isTownSwitchInFlight(): boolean {
  const pending = readPendingSwitch();
  return (
    pending !== null &&
    Date.now() - pending.sentAt < SWITCH_LANDING_WINDOW_MS &&
    getCurrentTownName() !== pending.target
  );
}

/**
 * Switch to `townNumber` and wait until the breadcrumb reflects it.
 *
 * The original (`gotoTown`) used an `isCallback` flag so it clicked only once
 * and then polled; the same semantics are kept here.
 *
 * Unlike the original this gives up after `TOWN_SWITCH_TIMEOUT_MS` instead of
 * polling forever. With a single shared task runner an unbounded wait no longer
 * stalls just one feature — it wedges every automated action permanently.
 * Throwing lets the runner retry on the next tick.
 *
 * A SWITCH RELOADS THE PAGE. Measured 02/10 from a city view: the server
 * answers `changeCurrentCity` with `["custom", ["reload", {link:
 * "?view=city&cityId=<target>&currentCityId=<target>"}]]`, and the game loads
 * that page — the dropdown does the same by hand. The wait below dies with
 * the old page; the task is still queued, runs again on the new one, and finds
 * itself in the right town. A switch that did not land would reload into the
 * wrong town and send the same switch again, for ever, so the switch is noted
 * before it is sent and not sent twice to the same town within
 * `SWITCH_LANDING_WINDOW_MS`: the task throws instead, and the runner gives up
 * on it after a few.
 *
 * Three routes, in order:
 *
 *  1. The game's own form (`submitChangeCityForm`) — what the dropdown sends.
 *     It needs nothing but the page. The reload loop it was blamed for on
 *     26/09 was the coordinates in the town names: the page landed, the name
 *     never matched, and the switch was sent again.
 *  2. The Empire Overview board's town name (`clickBoardTownName`), which
 *     sends the same `changeCurrentCity` over ajax.
 *  3. A click on the dropdown's `<a>`, which is known not to switch town
 *     (measured, 25/09) and is kept only as the last resort it always was.
 */
export async function gotoTown(townNumber: number | string): Promise<void> {
  const target = getTownNameFromList(townNumber);
  if (!target) {
    throw new Error(ERRORS.noTownAtIndex(townNumber));
  }
  if (getCurrentTownName() === target) {
    forgetPendingSwitch();
    return;
  }

  const pending = readPendingSwitch();
  if (
    pending?.target === target &&
    Date.now() - pending.sentAt < SWITCH_LANDING_WINDOW_MS
  ) {
    // The seconds go to the log, not into the message: the bug reporter
    // groups repeats by message, and a message that changed every second
    // made one fault fill all 50 records (03/10).
    const secondsAgo = Math.round((Date.now() - pending.sentAt) / 1000);
    logInfo(`The switch to "${target}" was sent ${secondsAgo}s ago`);
    // Traced once per switch: every queued task from that town comes here
    // for the rest of the window, and one trace says all of it.
    if (!pending.traced) {
      recordTownSwitch({
        kind: `reloaded into another town ${secondsAgo}s after the switch`,
        target,
        pageTown: getCurrentTownName(),
        answer: null,
        sentToken: null,
      });
      sessionStorage.setItem(
        PENDING_SWITCH_KEY,
        JSON.stringify({ ...pending, traced: true }),
      );
    }
    throw new TownSwitchPendingError(
      ERRORS.switchDidNotLand(target, getCurrentTownName()),
    );
  }

  const sent: PendingSwitch = {
    target,
    cityId: townCityId(townNumber) ?? undefined,
    sentAt: Date.now(),
  };
  sessionStorage.setItem(PENDING_SWITCH_KEY, JSON.stringify(sent));
  const route = submitChangeCityForm(townNumber)
    ? "the game's form"
    : clickBoardTownName(target)
      ? "the board's town name"
      : clickDropdownTown(townNumber)
        ? "the dropdown"
        : null;
  if (!route) {
    forgetPendingSwitch();
    throw new Error(ERRORS.noWayToSwitch(target));
  }
  // With the server's answer (`watchTownSwitchResponses`), the log says what
  // happened to a switch that did not land.
  // The tags show whether the page's token (what the game's form sends) is
  // still the one the tool's own requests were last answered with.
  logInfo(
    `Switch to "${target}" sent through ${route} ` +
      `(page token ${tokenTag(pageModelToken()) ?? "none"}, ` +
      `tool's newest ${tokenTag(toolNewestToken()) ?? "none"})`,
  );

  try {
    await waitFor(() => getCurrentTownName() === target, {
      intervalMs: 100,
      timeoutMs: TOWN_SWITCH_TIMEOUT_MS,
      label: `gotoTown(${target})`,
    });
  } catch (error) {
    recordTownSwitch({
      kind: `not in the town ${TOWN_SWITCH_TIMEOUT_MS / 1000}s after the switch`,
      target,
      pageTown: getCurrentTownName(),
      answer: null,
      sentToken: null,
    });
    throw error;
  }
  // Landed without a reload: nothing for the next page to check.
  forgetPendingSwitch();
}

/**
 * Change town the way the game's dropdown does. Returns whether it was sent.
 *
 * Put the city id into `#js_cityIdOnChange` and submit `#changeCityForm`
 * through the game's `ajaxHandlerCallFromForm` — what the Empire Overview
 * board uses to open another town's view (`switchTownWithGameForm` in
 * `game-api.ts`) and what IkaEasy V4 does. The game answers with a reload
 * into the new town (see `gotoTown`).
 *
 * Sends nothing, and returns false, when the entry has no city id or the page
 * lacks the form or the game function.
 */
function submitChangeCityForm(townNumber: number | string): boolean {
  const cityId = townCityId(townNumber);
  return cityId !== null && submitChangeCityFormFor(cityId);
}

/** `submitChangeCityForm` for a city id. Returns whether it was sent. */
function submitChangeCityFormFor(cityId: string): boolean {
  const form = qs<HTMLFormElement>(SEL.changeCityForm);
  const cityInput = qs<HTMLInputElement>(SEL.changeCityInput);
  const submitForm = (
    pageWindow as { ajaxHandlerCallFromForm?: (form: HTMLFormElement) => void }
  ).ajaxHandlerCallFromForm;
  if (!form || !cityInput) return false;
  if (typeof submitForm !== "function") return false;

  cityInput.value = cityId;
  submitForm(form);
  return true;
}

/**
 * `provideFeedback` type of the answer "The last action was invalid", the
 * server's word for a request that carried an old session token. Measured
 * 03/11, on a town switch sent with the token an action of ours had moved on.
 */
const INVALID_ACTION_FEEDBACK_TYPE = 11;

/**
 * Wait before sending a refused switch again: the game is still handling the
 * refusal when the watcher hears of it. The same gap as the tool's requests.
 */
const REFUSED_SWITCH_RESEND_DELAY_MS = 300;

/**
 * Send this page's switch again, once, when the server refused it as an
 * invalid action.
 *
 * The refusal itself brings the server's current token, and the game puts it
 * into its model, so the next switch carries it: on 03/11 the same switch,
 * sent again by hand 5 s later, reloaded into the town. Without this the
 * switch is not sent again for `SWITCH_LANDING_WINDOW_MS`, and every task
 * from that town waits it out.
 *
 * Only a switch `gotoTown` sent, to the town the answer names, not yet sent
 * again, and the page still not there; one the player sent by hand is theirs.
 */
function resendRefusedSwitch(cityId: string): string {
  const pending = readPendingSwitch();
  if (!pending || pending.cityId !== cityId)
    return "not resent: not sent by this tab's tool";
  if (pending.resent) return "not resent: already resent once";
  if (Date.now() - pending.sentAt >= SWITCH_LANDING_WINDOW_MS)
    return "not resent: too long after it was sent";
  sessionStorage.setItem(
    PENDING_SWITCH_KEY,
    JSON.stringify({ ...pending, resent: true }),
  );
  window.setTimeout(() => {
    if (getCurrentTownName() === pending.target) return;
    const sent = submitChangeCityFormFor(cityId);
    if (sent) {
      logInfo(
        `The switch to "${pending.target}" was refused as an invalid ` +
          `action - sent again with the page's new token`,
      );
    }
    // What became of it: the record of the refusal only says it was planned.
    recordTownSwitch({
      kind: sent
        ? "resent after an invalid-action refusal"
        : "resend after an invalid-action refusal could not be sent",
      target: pending.target,
      pageTown: getCurrentTownName(),
      answer: null,
      sentToken: null,
      sentByTool: true,
    });
  }, REFUSED_SWITCH_RESEND_DELAY_MS);
  return `resend in ${REFUSED_SWITCH_RESEND_DELAY_MS / 1000}s`;
}

/** The game's request that changes town (`action=header&function=…`). */
const CHANGE_CITY_FUNCTION = "function=changeCurrentCity";

/** How much of the server's answer goes into one log line. */
const SWITCH_ANSWER_MAX_CHARS = 400;

let watchingTownSwitches = false;

/**
 * Log the server's answer to every town switch sent from this page.
 *
 * Switches that did not land came back in the old town (a bug report of
 * 24/10, once with no other navigation in between), and nothing recorded what
 * the server had said. A switch that lands is answered with `["custom",
 * ["reload", {link: "?view=city&cityId=<target>…"}]]` (measured 02/10). This
 * writes the city id asked for, the answer's entry names and its `custom`
 * entry to the log, which Bug Report carries — tokens taken out.
 *
 * The switch goes through the game's own ajax, so it is seen through the page
 * jQuery's global ajax events, as Empire Overview watches responses. Nothing
 * here throws; without the page's jQuery it does nothing.
 */
export function watchTownSwitchResponses(): void {
  if (watchingTownSwitches) return;
  const pageJQuery = (pageWindow as { jQuery?: unknown }).jQuery;
  if (typeof pageJQuery !== "function") return;
  const wrapped = (
    pageJQuery as (target: Document) => {
      on?: (event: string, handler: (...args: never[]) => void) => unknown;
    }
  )(pageWindow.document);
  if (typeof wrapped?.on !== "function") return;
  watchingTownSwitches = true;
  wrapped.on(
    "ajaxComplete",
    (
      _event: unknown,
      xhr: { responseText?: unknown } | undefined,
      settings: { url?: unknown; data?: unknown } | undefined,
    ) => {
      try {
        const request = ajaxRequestText(settings);
        if (!request.includes(CHANGE_CITY_FUNCTION)) return;
        const answer = readSwitchAnswer(request, xhr?.responseText);
        logInfo(`Town switch answered: ${answer.line}`);
        // Read before a resend changes the pending switch.
        const sentByTool = readPendingSwitch()?.cityId === answer.askedFor;
        const resend = answer.refused
          ? resendRefusedSwitch(answer.askedFor)
          : undefined;
        // A switch that lands is a reload, or — measured 03/12 — an answer
        // that changes the view in place; the records then showed the page
        // already in the target town. Only one that left the page elsewhere
        // (or was refused) is kept, apart from the log, which rolls over.
        const landedInPlace =
          !answer.reloads &&
          !answer.refused &&
          modelCityName(answer.askedFor) === getCurrentTownName();
        if (!answer.reloads && !landedInPlace) {
          recordTownSwitch({
            kind: "answered without a reload",
            target: `city id ${answer.askedFor}`,
            pageTown: getCurrentTownName(),
            answer: answer.line,
            sentToken: answer.sentToken,
            sentByTool,
            resend,
          });
        }
      } catch {
        // A diagnostic must never get in the way of the game's own request.
      }
    },
  );
}

/** The URL and body of a jQuery ajax request, as one searchable string. */
function ajaxRequestText(
  settings: { url?: unknown; data?: unknown } | undefined,
): string {
  const url = typeof settings?.url === "string" ? settings.url : "";
  const data = settings?.data;
  const body =
    typeof data === "string"
      ? data
      : data && typeof data === "object"
        ? new URLSearchParams(data as Record<string, string>).toString()
        : "";
  return `${url}&${body}`;
}

/** How much of the game's feedback text goes into the log line. */
const SWITCH_FEEDBACK_MAX_CHARS = 120;

interface SwitchAnswer {
  /** One line for the log, tokens out. */
  line: string;
  askedFor: string;
  /** Whether the server answered with a reload — a switch that lands. */
  reloads: boolean;
  /** Whether the server refused it as an invalid action, without a reload. */
  refused: boolean;
  /** The token the switch request carried, raw; never logged. */
  sentToken: string | null;
}

/** What the server said to a town switch. */
function readSwitchAnswer(
  request: string,
  responseText: unknown,
): SwitchAnswer {
  const askedFor = /(?:^|[?&])cityId=(\d+)/.exec(request)?.[1] ?? "?";
  const sentToken =
    /(?:^|[?&])actionRequest=([^&]*)/.exec(request)?.[1] ?? null;
  // Not JSON, or JSON that is not the usual response array.
  const notAnArray = `not a response array: ${String(responseText).slice(0, 80)}`;
  let answer = notAnArray;
  let reloads = false;
  let refused = false;
  try {
    const entries = JSON.parse(String(responseText)) as unknown;
    // Anything else keeps `answer` as it is.
    if (Array.isArray(entries)) {
      const names = entries.map((entry) =>
        Array.isArray(entry) ? String(entry[0]) : typeof entry,
      );
      const custom = entries.find(
        (entry) => Array.isArray(entry) && entry[0] === "custom",
      ) as unknown[] | undefined;
      reloads = Array.isArray(custom?.[1]) && custom[1][0] === "reload";
      const feedback = responseFeedback(entries);
      refused = !reloads && feedback?.type === INVALID_ACTION_FEEDBACK_TYPE;
      answer =
        `[${names.join(", ")}]` +
        (custom ? ` custom: ${JSON.stringify(custom[1])}` : " (no custom)") +
        (feedback
          ? ` feedback: type ${feedback.type} ` +
            JSON.stringify(
              (feedback.text ?? "").slice(0, SWITCH_FEEDBACK_MAX_CHARS),
            )
          : "");
    }
  } catch {
    answer = notAnArray;
  }
  const tags =
    ` (sent ${tokenTag(sentToken) ?? "no token"}, ` +
    `tool's newest ${tokenTag(toolNewestToken()) ?? "none"})`;
  const line = `city id ${askedFor} -> ${answer}`;
  return {
    line:
      redactTokens(line, new Set()).slice(0, SWITCH_ANSWER_MAX_CHARS) + tags,
    askedFor,
    reloads,
    refused,
    sentToken,
  };
}

/**
 * Click the town's name on the Empire Overview board's Build tab. Returns
 * whether it was there to click.
 *
 * `#BuildTab` belongs to the Empire Overview userscript, not to the game; a
 * live capture with only the game running matched it zero times.
 */
function clickBoardTownName(target: string): boolean {
  for (const span of qsa<HTMLElement>(SEL.buildTabTownNames)) {
    if (readTownName(span) === target) {
      span.click();
      return true;
    }
  }
  return false;
}

/** Click the town's entry in the game's dropdown. Returns whether it was there. */
function clickDropdownTown(townNumber: number | string): boolean {
  const anchor = townAnchor(townNumber);
  if (anchor) {
    anchor.click();
    return true;
  }
  return false;
}

/**
 * Whether the current town has a port, read from the town view's sea slots.
 *
 * The original probed `#position1` then `#position2`, and accepted a port
 * under construction as well; the same test, without clicking it — the
 * shipment form is opened directly now (`openShipmentForm`).
 */
export function townHasPort(): boolean {
  return townHasBuiltPort() || seaSlotHas("constructionSite");
}

/**
 * Whether a sea slot holds a port that is not under construction. A slot
 * under construction cannot be told apart: it reads `building
 * constructionSite` whatever is being built there (measured 26/09), and the
 * other sea building is the shipyard.
 */
export function townHasBuiltPort(): boolean {
  return seaSlotHas("port");
}

function seaSlotHas(className: string): boolean {
  return [1, 2].some((position) =>
    qs(SEL.position(position))?.className.includes(className),
  );
}

/** How long the shipment form has to appear after asking for it. */
const SHIPMENT_FORM_TIMEOUT_MS = 15_000;

/**
 * Open the shipment form from the current town to `destination` (a dropdown
 * index), and wait until it is on screen for that town.
 *
 * The game's port no longer lists destinations to click. Its transport panel
 * (`#js_transportPanel`, hidden in every page) holds one `a.action_transport`
 * per town, `href="?view=transport&destinationCityId=<id>"` with
 * `onclick="ajaxHandlerCall(this.href)"` (measured 26/09); the form that
 * opens carries the destination in a hidden `destinationCityId` field
 * (captured 03/10). This makes the same call with the destination's city id
 * — the dropdown entry's `selectvalue` — and waits for that field to hold it,
 * so a form for another town is never filled in. Nothing is entered here, so
 * throwing is safe: the runner retries, and gives up after a few.
 */
export async function openShipmentForm(
  destination: number | string,
): Promise<void> {
  const cityId = townCityId(destination);
  if (cityId === null) {
    throw new Error(ERRORS.noCityIdAtIndex(destination));
  }
  const ajaxHandlerCall = (
    pageWindow as { ajaxHandlerCall?: (url: string) => void }
  ).ajaxHandlerCall;
  if (typeof ajaxHandlerCall !== "function") {
    throw new Error(ERRORS.noAjaxHandlerCall);
  }
  ajaxHandlerCall(`?view=transport&destinationCityId=${cityId}`);
  await waitForElement(SEL.shipmentDestination(cityId), {
    timeoutMs: SHIPMENT_FORM_TIMEOUT_MS,
  });
}

/**
 * Return to the town view — which, on the live game, reloads the page.
 *
 * `reason` is required and logged, so a log that shows the page reloading
 * over and over also says who did it. Five places call this, and the reload
 * loops of 26/09 could not be told apart without it.
 */
/**
 * How long the page counts as leaving after the tool clicks back to the town
 * view. The click reloads the page 1-3 s later (measured after a shipment); past
 * this, no reload came and the page carries on.
 */
export const PAGE_LEAVING_HOLD_MS = 8_000;

/** When the tool last clicked away from this page; null when it did not. */
let leavingSince: number | null = null;

/**
 * Whether the page is about to reload because the tool clicked back to the
 * town view. Nothing new may start on it meanwhile: a town switch sent then
 * is lost to the reload (four in a row in the bug report of 23/11, each sent
 * within a second of "Back to the town view"), and a notepad claim started
 * then is cut off. In memory: the reload is what ends it.
 */
export function isPageLeaving(now = Date.now()): boolean {
  return leavingSince !== null && now - leavingSince < PAGE_LEAVING_HOLD_MS;
}

/**
 * Click back to the town view. The page counts as leaving afterwards
 * (`isPageLeaving`), unless the caller waits for the town view on this same
 * page (`expectsReload` false) — it then carries on there itself.
 */
export function backToCity(reason: string, expectsReload = true): void {
  if (!clickIfPresent(SEL.cityLink)) return;
  if (expectsReload) leavingSince = Date.now();
  logInfo(`Back to the town view: ${reason}`);
}

/** Forget the leaving mark; for tests. */
export function resetPageLeavingForTests(): void {
  leavingSince = null;
}

/** Whether neither the element nor any of its ancestors is `display: none`. */
function isDisplayed(element: Element): boolean {
  for (let node: Element | null = element; node; node = node.parentElement) {
    if (getComputedStyle(node).display === "none") return false;
  }
  return true;
}

/**
 * Close the game's own popup if one is open.
 *
 * Only a close button that is on screen is clicked. The game's transport
 * panel (`#js_transportPanel`) sits hidden in every page with a `.close` of
 * its own, the first in the document, and clicking it SHOWS the panel
 * (measured, 26/09) — so taking the first `.close`, as the original did,
 * opened the transport panel on every Auto Build task.
 */
export function closeGamePopup(): void {
  const button = qsa<HTMLElement>(SEL.closeButton).find(isDisplayed);
  button?.click();
}

/** Open the safehouse (hotkey S). */
export function openSpyBuilding(): void {
  if (!clickIfPresent(SEL.safehouse)) {
    showToast(MISC.noSafehouse);
  }
}

/** Press "max" on every unit slot (hotkey A). */
export function sendAllArmy(): void {
  qsa<HTMLElement>(SEL.setMax).forEach((button) => button.click());
}
