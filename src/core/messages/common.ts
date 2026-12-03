/**
 * Every user-facing string the shared core produces, in one place.
 *
 * Kept apart from the code that uses them so the wording can be reviewed in
 * one sitting and a translation can later be swapped in without touching
 * logic. Strings that take values are functions. Log lines are not here:
 * they are for diagnosing, not for the player.
 *
 * Every script's strings live in this folder, one file each, so a translation
 * has one place to look: this file for the shared core,
 * `send-resources.ts` for Send Resources, `empire-overview.ts` for the
 * Empire Overview board (its English table; the board picks a language
 * through `Constant.LanguageData`). Each bundle imports only its own file and
 * this one.
 *
 * These files are the English source. A translation is to be a separate table
 * with the same keys, chosen for what the player sees; the log and the bug
 * report keep reading these English ones, whatever the language shown (the
 * user's decision of 03/12): they are read by whoever fixes the bug.
 *
 * Left in the code on purpose: the game's own words that the scripts match
 * against its page (`selectors.ts`'s ship titles, the forms of government in
 * Empire Overview) and the letters it prints after a duration (`format.ts`).
 * They are the game's text, not ours, and work on English servers only.
 */

/**
 * The extension's name and description, as the Chrome extensions page shows them. Read at build
 * time only (`build/build-extension.mjs`), so they are not in the bundle.
 * Changing `name` matters: Chrome shows it as the extension's name.
 */
export const EXTENSION_META = {
  name: "Ikariam Tools -VN-",
  description:
    "Empire overview plus automated shipments, wine distribution and building upgrades for Ikariam.",
} as const;

/**
 * Messages of the errors the shared core throws. Several reach the player:
 * a task whose handler keeps throwing is dropped with its error's message in
 * the "Task dropped" notification, and a failed notepad sync or Pirate capture
 * shows it in a toast. Code never tests these texts (`IkariamHttpError`
 * carries the status for that), so they can be translated.
 */
export const CORE_ERRORS = {
  httpStatus: (status: number) => `Ikariam request failed with HTTP ${status}`,
  notJson: (bytes: number) =>
    `Ikariam returned ${bytes} bytes that are not JSON - ` +
    "session expired, or this is a login page",
  noActionRequest: "No actionRequest available - the game has not loaded",
  notResponseArray: "Ikariam returned JSON that is not a response array",
  notResponseObject: "Ikariam returned JSON that is not a response object",
  noNotepadBox: "The notepad response has no notepad text box",
  /** `waitFor` gave up; `what` is the caller's label. */
  timedOut: (what: string, timeoutMs: number, lastError: string | null) =>
    `${what}: timed out after ${timeoutMs}ms` +
    (lastError === null ? "" : ` (last check threw: ${lastError})`),
  noAccountName: "Account name unavailable (avatar bar not rendered)",
  selectorMiss: (selector: string) => `No match for selector: ${selector}`,
} as const;

/**
 * What a countdown shows once it has run out.
 *
 * Returned by `formatTimeLengthToStr` for negative durations, and compared
 * against by callers, so it is exported as a constant rather than retyped.
 */
export const TIME_FINISHED = "Finished.";

/**
 * The letter after each unit of a duration this tool prints (`"2D 5h"`,
 * `formatTimeLengthToStr`). What the game prints is read by its own table in
 * `format.ts`, so these can be translated without touching that.
 */
export const TIME_UNIT_LABELS = {
  year: "Y",
  month: "M",
  day: "D",
  hour: "h",
  minute: "m",
  second: "s",
} as const;

/**
 * How this tool writes numbers (`formatNumToStr`, `formatInteger`). The
 * game's numbers are read by `parseGameNumber`, which does not use these.
 */
export const NUMBER_FORMAT = {
  thousandsSeparator: ",",
  decimalSeparator: ".",
  /** For `toLocaleString`. */
  locale: "en-US",
} as const;

/** Tooltip of the close button on the shared window widget. */
export const WINDOW_CLOSE_TITLE = "Close";

/** Tooltips of the fold button on a collapsible window, by what it will do. */
export const WINDOW_COLLAPSE_TITLE = "Collapse";
export const WINDOW_EXPAND_TITLE = "Expand";

export const BUGS_NONE_RECORDED = "No bugs recorded.";

/** Why a notification switch stayed off (`notifications.ts`). */
export const NOTIFICATION_PERMISSION = {
  blocked:
    "The browser did not allow notifications for this site. Allow them in the site settings (the icon left of the address), then tick the box again.",
  unsupported: "This browser cannot show notifications.",
} as const;

/** Reasons an import file is rejected. */
export const IMPORT_ERRORS = {
  notJson: "That is not valid JSON.",
  notOurFormat:
    "That file was not produced by this tool (missing or wrong format tag).",
  unsupportedVersion: (found: unknown, supported: number) =>
    `Unsupported export version ${found}; this build understands up to ${supported}.`,
  noEntries: "The export contains no entries.",
} as const;

/** Notes shown after an import, one per entry that was not written. */
export const IMPORT_NOTES = {
  keptExisting: (key: string) => `kept existing ${key}`,
  couldNotWrite: (key: string, reason: string) =>
    `could not write ${key}: ${reason}`,
  notOurs: (key: string) => `left out ${key}: not data of these scripts`,
} as const;

/** The breakdown shown before an import is applied. */
export const IMPORT_SUMMARY = {
  exportedAt: (when: string) => `Exported ${when}`,
  entries: (count: number, groups: string) =>
    `${count} entries (${groups || "none"})`,
  accounts: (accounts: string) =>
    `Accounts: ${accounts || "none (global data only)"}`,
} as const;
