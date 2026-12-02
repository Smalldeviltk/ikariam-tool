/**
 * Send Resources — application bootstrap.
 *
 * Exported as `start()` rather than self-executing, because the two packagings
 * need to invoke it differently: the userscript header already restricts which
 * views it loads on, while the Chrome extension has to filter at runtime
 * (Chrome match patterns cannot see the query string). See
 * `src/extension/view-guard.ts`.
 *
 * Startup order:
 *   1. Build the panel and install the event dispatcher
 *   2. Initialise per-account state, migrating any legacy queue
 *   3. Register a handler per task type on the shared runner
 *   4. Resume whatever automation the user left running last session
 */

import { isTypingTarget, qs } from "@core/dom";
import { errorMessage } from "@core/format";
import { getAccountName } from "@core/ikariam/globals";
import { DIALOG_ID, SEL } from "@core/ikariam/selectors";
import { installErrorHandlers } from "@core/bug-report";
import { clearLog, initLogger, logInfo } from "@core/logger";
import {
  notificationRefusal,
  notify,
  setNotificationEnabled,
} from "@core/notifications";
import { TabLock, TaskRunner, type TaskType } from "@core/task-queue";
import { showToast, TOAST_MAX_MS, toastDuration } from "@core/ui/window";

import {
  AUTO_WINE,
  BUG_REPORT,
  BUILD_DIALOG,
  CRAWL_DIALOG,
  ELEMENT_CRAWL,
  NOTIFICATIONS,
  PAGE_CRAWL,
  QUEUE_RUNNER,
  QUEUE_VIEW,
  RESEARCH_CRAWL,
  SEND_DIALOG,
  PIRATE,
  WINE_DIALOG,
} from "./messages";
import {
  clearPirateCaptchaHold,
  fetchFortressView,
  fortressPosition,
  isPirateCaptchaPending,
  isPirateCaptureInFlight,
  isPirateCaptureOutInAnyTab,
  isPirateRunning,
  openPendingFortress,
  pirateCaptureTraces,
  pirateSettingsOrDefault,
  resumePirate,
  savePirateSettings,
  setPirateHoldCheck,
  setPirateStateListener,
  startPirate,
  stopPirate,
  townNameOfCity,
} from "./features/pirate";
import {
  clearOwnRunnerBusyMark,
  FLAG,
  getFlag,
  getState,
  initState,
  isAutoStart,
  isFlagTrue,
  isRunnerBusyInAnyTab,
  loadSenders,
  forgetUnreadKeys,
  migrateLegacyQueues,
  saveReceivers,
  saveSenders,
  setAutoStart,
  runWhileMarkedBusy,
  setFlag,
  setQueueChangeListener,
} from "./state";

import {
  backToCity,
  isPageLeaving,
  openSpyBuilding,
  sendAllArmy,
  watchTownSwitchResponses,
} from "./navigation";

import {
  describeCurrentTransfer,
  enqueueSendResource,
  handleSendResource,
} from "./features/send-resources";
import {
  buildWineCsv,
  chooseWineSource,
  collectWineSettings,
  enqueueWineRun,
  enqueueWineTransport,
  loadConsumedWine,
  parseWineTransportFile,
  pickWineSource,
  saveMeasuredReceivers,
  type WineTransportFile,
} from "./features/auto-wine";
import {
  addBuildingToQueue,
  cleanAutoBuildConfig,
  enqueueAutoBuild,
  hasConfiguredUpgrades,
  handleUpgradeBuilding,
  moveBuildingInQueue,
  removeHighestLevel,
  clearTownQueue,
  removeUpgradeAndLater,
  resumeWalkScan,
  scanBuildings,
  startBuildingLevelObserver,
} from "./features/auto-build";
import {
  clearAccounts,
  editBuildTimeBuff,
  renderSummary,
  saveBuildTimeBuff,
  setAutoBuildChecked,
  setReloadGuard,
  updateCurrentAccount,
} from "./features/summary-account";
import { startBarbarianObserver } from "./features/barbarian";
import { saveBuildingHelpToFile } from "./features/building-help-crawler";
import {
  applyTransportStep,
  startTransportButtonObserver,
} from "./features/transport-buttons";
import {
  clearBugs,
  crawlCode,
  collectResearchViews,
  crawlElement,
  crawlErrorOf,
  crawlFileText,
  crawlPage,
  CrawlStopped,
  type CodeCrawl,
  type CrawlError,
  type ElementCrawl,
  type FailedElementCrawl,
  exportFullBugReport,
  getBugs,
  installDiagnostics,
} from "./diagnostics";
import { notifyLowWine } from "./features/wine-warning";
import {
  queueChanged,
  queueNoteAllowsRunning,
  setChangeSyncHold,
  startQueueNoteSync,
  syncQueueNoteFromScan,
} from "./queue-note";
import { pruneTownStats, recordCurrentTown } from "./town-cache";
import { calibrateShipCapacity } from "./ship-capacity";

import { installActionDispatcher, registerActions } from "./ui/actions";
import {
  downloadJson,
  downloadText,
  exportDataToFile,
  importDataFromFile,
  pickTextFile,
  timestampedFilename,
} from "./ui/data-transfer-ui";
import {
  closeDialog,
  openAutoBuildDialog,
  openAutoWineDialog,
  openCrawlDialog,
  openElementCrawlBox,
  closeElementCrawlBox,
  openPageCrawlBox,
  closePageCrawlBox,
  readElementCrawlForm,
  openSendResourcesDialog,
  openWineSourceDialog,
  readCrawlChoice,
  type CrawlKind,
  readSendForm,
  refreshTownQueueCell,
  pickedBuildTown,
  renderResourceTable,
  renderWinePlanPreview,
  openPirateDialog,
  readPirateDialog,
} from "./ui/dialogs";
import {
  buildPanel,
  refreshNotificationSwitch,
  refreshPirateButton,
  refreshPirateCapturePoints,
  refreshPirateHold,
  setAutoBuildButtonLabel,
  setQueueButtonLabel,
  setTransferInfo,
  WINDOW_ID,
} from "./ui/panel";
import {
  currentTask,
  refreshQueueView,
  setCurrentTaskSource,
} from "./ui/queue-view";

/** Queue poll interval in ms. The original used 1000 for the shipping loop. */
const QUEUE_INTERVAL_MS = 1000;
/** How often the multi-account summary is redrawn. */
const SUMMARY_INTERVAL_MS = 10_000;
/** How often the panel's status line is refreshed. */
const STATUS_INTERVAL_MS = 1000;
/**
 * How often the town currently on screen is snapshotted into the town cache.
 * Cheap: it only reads `ikariam.model` and writes one localStorage key.
 */
const TOWN_SNAPSHOT_INTERVAL_MS = 5_000;

/**
 * Physical keys for the hotkeys inherited from the original. `event.code`
 * names the key, not the character, so the bindings do not move with the
 * keyboard layout — which is also what the deprecated `keyCode` numbers the
 * original used amounted to on a Latin layout.
 */
const KEY_SEND_ALL_ARMY = "KeyA";
const KEY_AUTO_BUILD = "KeyB";
const KEY_SAFEHOUSE = "KeyS";

/**
 * The most of the newest bug the confirmation toast shows. The whole list is
 * in the file; 800 characters of it kept every such toast up for its 15 s
 * cap. Less when the rest of the message leaves less room (`bugReportToast`).
 */
const BUG_NEWEST_PREVIEW_CHARS = 40;
/** Shorter than this, the newest bug is left out rather than cut to a stub. */
const BUG_NEWEST_MIN_CHARS = 12;
/** Bug Report's file name starts with this, then the account and the time. */
const BUG_REPORT_FILE_PREFIX = "ikariam-bug-report";
/** Crawl's wine file name starts with this, then the account and the time. */
const WINE_CRAWL_FILE_PREFIX = "ikariam-wine";

let runner: TaskRunner;
/** Keeps a second tab of the same account from driving the same queue. */
let tabLock: TabLock;
/** Whether "another tab is running the queue" has been logged since. */
let waitingForTabLogged = false;

/** Start the runner, asking for the cross-tab lock it needs to do anything. */
function startRunner(): void {
  tabLock.acquire();
  runner.start();
}

/** Stop the runner and let another tab of this account take over. */
function stopRunner(): void {
  runner.stop();
  tabLock.release();
}

/**
 * The runner's `canRun`: only the tab holding the lock drives the queue, and
 * only once the notepad has said what other computers did (`queue-note.ts`).
 */
function mayRunQueue(): boolean {
  // Not while a Pirate capture is out: it moves the session token, and a
  // building or shipment form opened meanwhile would carry the old one.
  // Nor on a page the tool has just clicked away from: what starts there
  // (a town switch, a notepad claim) dies with the reload.
  return (
    !isPageLeaving() &&
    holdsTabLock() &&
    queueNoteAllowsRunning() &&
    !isPirateCaptureInFlight() &&
    !isPirateCaptureOutInAnyTab() &&
    !captchaHoldsQueue()
  );
}

let waitingForCaptchaLogged = false;

/**
 * Whether Pirate waits for the security word: the queue holds, or its next
 * task would replace the Pirate Fortress opened for the player to type in.
 * Said once in the log per wait.
 */
function captchaHoldsQueue(): boolean {
  if (!isPirateCaptchaPending()) {
    waitingForCaptchaLogged = false;
    return false;
  }
  if (!waitingForCaptchaLogged) {
    logInfo(
      "Pirate waits for the security word - the queue holds until Pirate or " +
        "the queue is started",
    );
    waitingForCaptchaLogged = true;
  }
  return true;
}

function holdsTabLock(): boolean {
  if (tabLock.isHeld) {
    waitingForTabLogged = false;
    return true;
  }
  if (!waitingForTabLogged) {
    logInfo("Another tab is running the task queue for this account - waiting");
    waitingForTabLogged = true;
  }
  return false;
}

/**
 * Whether the UI is ready for another task.
 *
 * The precondition for every task: check the UI state before starting one
 * (no popup, not loading). This script's OWN popup must block (the user is
 * editing settings); the GAME's popups must not, because tasks close those
 * themselves.
 */
function isUiReady(): boolean {
  if (qs(`#${DIALOG_ID}`)) return false;
  if (!qs(SEL.cityBread)) return false;
  return true;
}

/**
 * Start or stop the shared runner so it matches the two automation switches.
 *
 * There is one queue, one runner and one interval, but TWO buttons that turn
 * automation on: Transport's Start Timer and Build's Start Timer. Each used to
 * drive the runner directly, which made them fight:
 *
 *   - Transport's Stop called `runner.stop()` unconditionally, silently
 *     halting a running Auto Build while its button still read "Stop Timer".
 *   - Build's Stop never called `runner.stop()` at all, so queued upgrades
 *     carried on executing after the button said they had stopped.
 *   - Build's Start called `runner.start()`, which also began working through
 *     queued shipments while Transport's button still read "Start Timer".
 *
 * So the runner's state is derived here instead of poked from either handler:
 * it runs while either switch is on, and each button only owns its own flag.
 * That is the rule the startup path already used (`autoStart || autoBuildStart`),
 * now applied to the toggles as well.
 *
 * The third bullet is answered by `allowsTaskType`: each switch only lets its
 * own task type run, so Build's timer passes queued shipments over.
 */
function syncRunnerToFlags(): void {
  const wanted =
    isAutoStart() ||
    isFlagTrue(FLAG.isAutoBuildStart) ||
    oneOffRunTypes.size > 0;
  if (wanted && !runner.isRunning) startRunner();
  else if (!wanted && runner.isRunning) stopRunner();
}

/**
 * Task types a one-off run asked for, allowed until the queue drains: Build's
 * Start runs one lap of upgrades without switching Build's timer on.
 *
 * Kept in `sessionStorage` too (this tab only, like `ika_pendingTownSwitch`,
 * and out of the data export): every town switch reloads the page, and a set
 * held in memory alone ended the lap at its first switch, leaving the rest of
 * its upgrades queued with nothing to run them.
 */
const oneOffRunTypes = new Set<TaskType>();
const ONE_OFF_RUN_KEY = "ika_oneOffRunTypes";

function saveOneOffRunTypes(): void {
  try {
    if (oneOffRunTypes.size === 0) sessionStorage.removeItem(ONE_OFF_RUN_KEY);
    else
      sessionStorage.setItem(
        ONE_OFF_RUN_KEY,
        JSON.stringify([...oneOffRunTypes]),
      );
  } catch {
    // Without sessionStorage the run still goes on until the next reload.
  }
}

function addOneOffRunType(type: TaskType): void {
  oneOffRunTypes.add(type);
  saveOneOffRunTypes();
}

function clearOneOffRunTypes(): void {
  oneOffRunTypes.clear();
  saveOneOffRunTypes();
}

/**
 * After a page load, take back the one-off run of the page before — but only
 * for a type that still has tasks queued; the rest of that run is over.
 */
function restoreOneOffRunTypes(): void {
  let stored: unknown = [];
  try {
    stored = JSON.parse(sessionStorage.getItem(ONE_OFF_RUN_KEY) ?? "[]");
  } catch {
    stored = [];
  }
  oneOffRunTypes.clear();
  if (Array.isArray(stored)) {
    for (const type of stored as TaskType[]) {
      if (getState().queue.listOfType(type).length > 0)
        oneOffRunTypes.add(type);
    }
  }
  saveOneOffRunTypes();
}

/** The runner's `allowsType`: a task type runs while its own switch is on. */
function allowsTaskType(type: TaskType): boolean {
  if (oneOffRunTypes.has(type)) return true;
  switch (type) {
    case "sendResource":
      return isAutoStart();
    case "upgradeBuilding":
      return isFlagTrue(FLAG.isAutoBuildStart);
  }
}

/**
 * The player started the queue by hand: lift Pirate's captcha hold, which
 * would otherwise refuse every tick while the buttons say the queue runs.
 * Said in the log and a toast, since Pirate itself stays stopped.
 */
function releaseCaptchaHoldOnStart(): void {
  if (!clearPirateCaptchaHold()) return;
  logInfo("The queue was started: Pirate's captcha hold lifted");
  showToast(PIRATE.holdReleased);
}

function toggleQueueRunner(): void {
  // Read the flag, not `runner.isRunning` — the runner may well be up for Auto
  // Build's sake while this switch is off.
  const running = isAutoStart();
  if (!running) releaseCaptchaHoldOnStart();
  setAutoStart(!running);
  setQueueButtonLabel(!running);
  syncRunnerToFlags();
}

/**
 * A task is being carried out, in this tab or another. Auto Wine's plan is
 * not replaced then: the shipment under way is one of the tasks a new plan
 * takes out and queues again.
 */
function isQueueSending(): boolean {
  return runner.isBusy || isRunnerBusyInAnyTab();
}

/**
 * Plan a wine run and put it in the queue, without starting the runner.
 * Returns whether anything was queued.
 *
 * Never starts the runner directly: that started shipping while Transport's
 * switch still read "Start Timer", and because it bypassed
 * `syncRunnerToFlags` — which derives the runner's state from the two feature
 * flags — the next Build toggle would stop it again. Same class of bug the
 * comment above `syncRunnerToFlags` describes. Auto Wine's Start goes through
 * Transport's switch instead (`runAutoWine`).
 */
function queueWineRun(fromTown: string): boolean {
  if (enqueueWineRun(fromTown) === 0) return false;
  refreshQueueView();
  return true;
}

/**
 * Auto Wine's Start: the whole routine in one press. Scan every town and wait
 * for it to finish, take each town's consumption as Load then Save would,
 * queue the run, then switch Transport's timer on.
 *
 * With no source town (`null`: none ticked), the source is picked after the
 * scan, from the figures it has just measured (`pickWineSource`).
 */
async function runAutoWine(fromTown: string | null): Promise<void> {
  if (!(await scanBuildings(undefined, () => runner.isRunning))) return;
  const source = fromTown ?? pickWineSource();
  if (source === null) {
    showToast(WINE_DIALOG.noSourceTicked);
    return;
  }
  saveMeasuredReceivers();
  if (!queueWineRun(source)) return;
  // A start, even with Transport's timer already on.
  releaseCaptchaHoldOnStart();
  if (!isAutoStart()) toggleQueueRunner();
}

/**
 * Crawl's wine part, the first steps of Auto Wine's Start: scan every town
 * and wait for it, take each town's measured consumption as Load then Save
 * would, then save every town's wine figures but the source's as a
 * `const csv` snippet. Nothing is saved when the scan refuses to run.
 *
 * The source is found as Start finds it: with none ticked (`null`), picked
 * after the scan, from the figures it has just measured.
 *
 * Every town but the source gets a row, whether or not it needs wine: the
 * file feeds a split across accounts, which needs each town's figures.
 */
async function crawlWine(fromTown: string | null): Promise<void> {
  let refusal: string | null = null;
  const scanned = await scanBuildings(
    undefined,
    () => runner.isRunning,
    (reason) => (refusal = reason),
  );
  if (!scanned) {
    throw new CrawlStopped("scan", refusal ?? CRAWL_DIALOG.scanRefused);
  }
  const source = fromTown ?? pickWineSource();
  if (source === null) {
    throw new CrawlStopped("source", WINE_DIALOG.noSourceTicked);
  }
  saveMeasuredReceivers();
  const { accountName } = getState();
  const csv = buildWineCsv(source, accountName);
  const filename = timestampedFilename(
    accountName,
    WINE_CRAWL_FILE_PREFIX,
    "js",
  );
  downloadText(filename, csv.text, "text/javascript");
  logInfo(`Saved the wine figures of ${csv.rows} towns: ${filename}`);
  showToast(CRAWL_DIALOG.wineSaved(csv.rows, filename));
}

/**
 * The wine transport file read by Auto Wine Settings' Import, held while the
 * source-town popup is open (several towns ticked as Sender).
 */
let pendingWineTransport: WineTransportFile | null = null;

/**
 * An Import's file, kept in `sessionStorage` while the scan it waits on runs:
 * a walking scan's town switch reloads the page, and the file — held in
 * memory — went with it. The next press of Import uses it instead of asking
 * for the file again; nothing is queued until then.
 */
const KEPT_WINE_IMPORT_KEY = "ikaKeptWineImport";
/** A kept file older than this is dropped: the walk it waited on is over. */
const KEPT_WINE_IMPORT_MS = 5 * 60_000;

function keptWineImportKey(): string {
  return getState().accountName + KEPT_WINE_IMPORT_KEY;
}

function keepWineImport(file: WineTransportFile): void {
  try {
    sessionStorage.setItem(
      keptWineImportKey(),
      JSON.stringify({ file, savedAt: Date.now() }),
    );
  } catch {
    // Not kept: a reload loses the file, as before.
  }
}

function forgetKeptWineImport(): void {
  try {
    sessionStorage.removeItem(keptWineImportKey());
  } catch {
    // Nothing kept.
  }
}

/**
 * Start a kept file's five minutes again: called when a walking scan the
 * reload cut off has finished on this page, so the walk's own length does
 * not use up the time the player has to press Import again.
 */
function refreshKeptWineImport(): void {
  try {
    const raw = sessionStorage.getItem(keptWineImportKey());
    if (raw === null) return;
    const kept = JSON.parse(raw) as { file?: unknown };
    sessionStorage.setItem(
      keptWineImportKey(),
      JSON.stringify({ file: kept.file, savedAt: Date.now() }),
    );
  } catch {
    // Left as it is: it expires on its first time.
  }
}

/** The file kept for this account, taken (forgotten) as it is read. */
function takeKeptWineImport(): WineTransportFile | null {
  let kept: { file?: unknown; savedAt?: unknown } | null = null;
  try {
    kept = JSON.parse(sessionStorage.getItem(keptWineImportKey()) ?? "null");
  } catch {
    kept = null;
  }
  forgetKeptWineImport();
  if (
    !kept ||
    typeof kept.savedAt !== "number" ||
    Date.now() - kept.savedAt > KEPT_WINE_IMPORT_MS
  ) {
    return null;
  }
  try {
    // Checked again, as a file read from disk is.
    return parseWineTransportFile(JSON.stringify(kept.file));
  } catch {
    return null;
  }
}

/**
 * Auto Wine Settings' Import: read a wine transport file made by `tools/wine-transport.js`,
 * refuse another account's, then queue its shipments from the source found as
 * Start finds it and switch Transport's timer on. A file kept from before a
 * reload (`keepWineImport`) is used without asking for it again.
 */
function importWineTransportFile(): void {
  const kept = takeKeptWineImport();
  if (kept) {
    showToast(AUTO_WINE.importKeptFile(kept.account));
    acceptWineTransportFile(kept);
    return;
  }
  pickTextFile(
    "application/json,.json",
    (text) => {
      let file: WineTransportFile;
      try {
        file = parseWineTransportFile(text);
      } catch (error) {
        showToast(errorMessage(error));
        return;
      }
      acceptWineTransportFile(file);
    },
    (error) => showToast(errorMessage(error)),
  );
}

/** Refuse another account's file or an empty one; else queue it, as Import does. */
function acceptWineTransportFile(file: WineTransportFile): void {
  const { accountName } = getState();
  if (file.account !== accountName) {
    showToast(AUTO_WINE.importOtherAccount(file.account, accountName));
    return;
  }
  // An account the split sends nothing to: no scan, no Sender ticked.
  if (file.shipments.length === 0) {
    showToast(AUTO_WINE.importNothingToQueue(""));
    return;
  }
  closeDialog();
  pendingWineTransport = file;
  // None ticked: picked after a scan, from fresh figures, as Start does.
  if (loadSenders().length === 0) {
    void queueWineTransport(null);
    return;
  }
  withWineSource("wine.importFrom", (town) => void queueWineTransport(town));
}

/** Queue the held wine transport file from `fromTown`, or the picked source. */
async function queueWineTransport(fromTown: string | null): Promise<void> {
  const file = pendingWineTransport;
  pendingWineTransport = null;
  if (!file) return;
  let source = fromTown;
  if (source === null) {
    // Kept while the scan runs; forgotten once it is over on this page.
    keepWineImport(file);
    let scanned: boolean;
    try {
      scanned = await scanBuildings(undefined, () => runner.isRunning);
    } finally {
      forgetKeptWineImport();
    }
    if (!scanned) return;
    source = pickWineSource();
    if (source === null) {
      showToast(WINE_DIALOG.noSourceTicked);
      return;
    }
  }
  if (isQueueSending()) {
    showToast(AUTO_WINE.importWhileSending);
    return;
  }
  if (enqueueWineTransport(file, source) === 0) return;
  refreshQueueView();
  releaseCaptchaHoldOnStart();
  if (!isAutoStart()) toggleQueueRunner();
}

/**
 * Bug Report's confirmation, kept under the toast's cap: the newest bug is
 * cut to the room the rest leaves — at most `BUG_NEWEST_PREVIEW_CHARS`, and
 * left out below `BUG_NEWEST_MIN_CHARS`. A fixed cut still ran to the cap
 * with a long account name, no `createPopup` and the board's quick upgrades.
 */
function bugReportToast(
  filename: string,
  count: number,
  newestText: string,
  captured: Parameters<typeof BUG_REPORT.saved>[3],
): string {
  const cut = (chars: number) =>
    newestText.length > chars
      ? newestText.slice(0, chars - 1) + "…"
      : newestText;
  for (
    let chars = Math.min(BUG_NEWEST_PREVIEW_CHARS, newestText.length);
    chars >= BUG_NEWEST_MIN_CHARS;
    chars--
  ) {
    const message = BUG_REPORT.saved(filename, count, cut(chars), captured);
    if (toastDuration(message) < TOAST_MAX_MS) return message;
  }
  return BUG_REPORT.saved(filename, count, "", captured);
}

/**
 * Start Pirate / Stop Pirate. Starting switches its desktop notice on first,
 * so a stall is not missed; a refused permission is said, and Pirate starts
 * anyway.
 */
async function togglePirate(): Promise<void> {
  if (isPirateRunning()) {
    stopPirate();
    showToast(PIRATE.stopped);
    return;
  }
  const settings = pirateSettingsOrDefault();
  if (!settings) {
    showToast(PIRATE.noTown);
    return;
  }
  const noticeOn = await setNotificationEnabled("pirateCaptureFailed", true);
  refreshNotificationSwitch("pirateCaptureFailed");
  if (!noticeOn) showToast(notificationRefusal());
  if (!startPirate()) return;
  logInfo(
    `Pirate started: level ${settings.level} from ` +
      townNameOfCity(settings.cityId),
  );
  showToast(PIRATE.started(townNameOfCity(settings.cityId), settings.level));
}

/**
 * Crawl's Pirate part: the fortress view of Pirate's town, as the game's own
 * params give it, and the last failed captures, saved as one JSON file.
 */
async function crawlPirate(): Promise<void> {
  const settings = pirateSettingsOrDefault();
  if (!settings) throw new CrawlStopped("settings", PIRATE.noTown);
  let view;
  try {
    view = await fetchFortressView(settings.cityId, settings.position);
  } catch (e) {
    throw new CrawlStopped("fetch", PIRATE.levelsFailed(errorMessage(e)), e);
  }
  const { accountName } = getState();
  const filename = timestampedFilename(accountName, "ikariam-pirate", "json");
  downloadJson(
    filename,
    JSON.stringify(
      {
        account: accountName,
        savedAt: new Date().toISOString(),
        cityId: settings.cityId,
        town: townNameOfCity(settings.cityId),
        position: settings.position,
        level: settings.level,
        fortress: view,
        failedCaptures: pirateCaptureTraces(),
      },
      null,
      2,
    ),
  );
  logInfo(`Saved the Pirate Fortress view: ${filename}`);
  showToast(PIRATE.crawlSaved(filename));
}

/**
 * Crawl's Research part: the game's own views of every town that show
 * research effects, population, satisfaction and the scientists' gold, saved
 * as they came (`collectResearchViews`).
 *
 * Refused while the task queue runs or is busy in any tab, while a page is
 * leaving, or while a Pirate capture is out. A defensive choice: an action
 * moves the session token and a view was measured not to, but whether a
 * research track switch (`noViewChange`) does is not measured, and a moved
 * token would race the runner's open building or shipment form.
 */
async function crawlResearch(): Promise<void> {
  if (
    runner.isRunning ||
    runner.isBusy ||
    isRunnerBusyInAnyTab() ||
    isPageLeaving() ||
    isPirateCaptureInFlight() ||
    isPirateCaptureOutInAnyTab()
  ) {
    throw new CrawlStopped("queue", RESEARCH_CRAWL.queueBusy);
  }
  const { crawl, tokens } = await collectResearchViews();
  const captures = [
    ...crawl.towns.flatMap((town) => [
      town.townHall,
      ...Object.values(town.buildings),
    ]),
    crawl.palace,
    crawl.researchAdvisor,
    ...Object.values(crawl.researchTracks.tracks),
    crawl.finances,
  ].filter((capture) => capture !== null);
  const failed = captures.filter((capture) => capture.error !== undefined);
  const { accountName } = getState();
  const filename = timestampedFilename(
    accountName,
    "ikariam-crawl-research",
    "json",
  );
  const saved = saveCrawlFile(
    filename,
    "Crawl research",
    {
      ok: true,
      account: accountName,
      savedAt: new Date().toISOString(),
      ...crawl,
    },
    tokens,
  );
  if (!saved) return;
  logInfo(
    `Crawl research: saved ${captures.length} views, ${failed.length} failed - ${filename}`,
  );
  showToast(RESEARCH_CRAWL.saved(captures.length, failed.length, filename));
}

/**
 * The Crawl page box's button: the game screen open now, saved to a file.
 * The box stays open, for the next screen.
 */
function runPageCrawl(): void {
  const { accountName } = getState();
  const filename = timestampedFilename(
    accountName,
    "ikariam-crawl-page",
    "json",
  );
  let capture;
  try {
    capture = { ok: true, ...crawlPage() };
  } catch (e) {
    const error = crawlErrorOf("unexpected", e);
    const saved = saveCrawlFile(filename, "Crawl page", {
      ok: false,
      url: location.href,
      error,
    });
    if (saved) showToast(CRAWL_DIALOG.failed(error.message, filename));
    return;
  }
  const saved = saveCrawlFile(filename, "Crawl page", {
    savedAt: new Date().toISOString(),
    ...capture,
  });
  if (!saved) return;
  logInfo(`Crawl page: saved ${filename}`);
  showToast(
    PAGE_CRAWL.saved(capture.forms.length, filename, capture.truncated),
  );
}

/**
 * What each crawl of the Crawl dialog runs. A `Record` over every kind, so a
 * crawl added to `CRAWL_DIALOG.kinds` without a run here does not compile.
 */
const CRAWLS: Record<CrawlKind, () => void> = {
  building: () => void runCrawlSavingErrors("building", saveBuildingHelpToFile),
  wine: () => {
    // None ticked: picked after the scan, from fresh figures, as Start does.
    if (loadSenders().length === 0) {
      void runCrawlSavingErrors("wine", () => crawlWine(null));
      return;
    }
    withWineSource(
      "crawl.wineFrom",
      (town) => void runCrawlSavingErrors("wine", () => crawlWine(town)),
    );
  },
  pirate: () => void runCrawlSavingErrors("pirate", crawlPirate),
  element: openElementCrawlBox,
  page: openPageCrawlBox,
  research: () => void runCrawlSavingErrors("research", crawlResearch),
};

/**
 * Run a crawl, and when it cannot be done, save why to a file instead:
 * `ok: false`, the crawl's name, and the error (the step that failed, its
 * name, message and stack, and the error behind it). A crawl stops by
 * throwing, `CrawlStopped` for the reasons it knows, anything else for those
 * it does not.
 */
async function runCrawlSavingErrors(
  crawl: CrawlKind,
  run: () => void | Promise<void>,
): Promise<void> {
  try {
    await run();
  } catch (e) {
    saveCrawlFailure(crawl, crawlErrorOf("unexpected", e));
  }
}

function saveCrawlFailure(crawl: CrawlKind, error: CrawlError): void {
  const { accountName } = getState();
  const filename = timestampedFilename(
    accountName,
    `ikariam-crawl-${crawl}-failed`,
    "json",
  );
  const saved = saveCrawlFile(filename, `Crawl ${crawl}`, {
    ok: false,
    crawl,
    savedAt: new Date().toISOString(),
    url: location.href,
    error,
  });
  if (!saved) return;
  logInfo(
    `Crawl ${crawl} failed (${error.stage}: ${error.name}: ${error.message}) - details in ${filename}`,
  );
  showToast(CRAWL_DIALOG.failed(error.message, filename));
}

/**
 * Save a crawl's file, every session token taken out (`crawlFileText`),
 * `moreTokens` too: the ones a crawl's own requests were answered with. False
 * when the browser would not take it, which is said on screen and in the log.
 */
function saveCrawlFile(
  filename: string,
  what: string,
  payload: object,
  moreTokens: Iterable<string> = [],
): boolean {
  try {
    downloadJson(filename, crawlFileText(payload, moreTokens));
    return true;
  } catch (e) {
    const message = errorMessage(e);
    logInfo(`${what}: could not save ${filename}: ${message}`);
    showToast(CRAWL_DIALOG.notSaved(message));
    return false;
  }
}

/**
 * The Crawl by id box's button: the HTML and CSS of the element typed, or
 * what the JS typed returns, saved to a file. The box stays open, for the
 * next look.
 *
 * A crawl that fails still saves a file, with `ok: false` and the error:
 * where it stopped, its name, message and stack. Only an empty box saves
 * nothing, and a file the browser would not take is reported on screen and
 * in the log.
 */
async function runElementCrawl(): Promise<void> {
  const form = readElementCrawlForm();
  if (!form) return;
  if (form.target === "") {
    showToast(ELEMENT_CRAWL.nothingTyped);
    return;
  }
  const { accountName } = getState();
  const filename = timestampedFilename(
    accountName,
    `ikariam-crawl-${form.mode}`,
    "json",
  );

  let capture: ElementCrawl | FailedElementCrawl | CodeCrawl;
  try {
    capture =
      form.mode === "js"
        ? await crawlCode(form.target)
        : crawlElement(form.target);
  } catch (e) {
    // Neither crawl throws by design; this is the net under that.
    const failed: FailedElementCrawl = {
      ok: false,
      target: form.target,
      error: crawlErrorOf("unexpected", e),
    };
    capture = failed;
  }

  const saved = saveCrawlFile(filename, "Crawl by id", {
    savedAt: new Date().toISOString(),
    url: location.href,
    mode: form.mode,
    ...capture,
  });
  if (!saved) return;

  // A failed crawl, of either kind, is the one that carries an error.
  if ("error" in capture) {
    const { error } = capture;
    logInfo(
      `Crawl by id failed (${error.stage}: ${error.name}: ${error.message}) - details in ${filename}`,
    );
    showToast(CRAWL_DIALOG.failed(error.message, filename));
    return;
  }
  logInfo(`Crawl by id: saved ${filename}`);
  showToast(
    "elements" in capture
      ? ELEMENT_CRAWL.savedHtml(capture.elements.length, filename)
      : ELEMENT_CRAWL.savedJs(filename),
  );
}

/** The Crawl dialog's button: the one crawl picked. */
function runCrawl(): void {
  const kind = readCrawlChoice();
  if (kind === null) {
    showToast(CRAWL_DIALOG.nothingChosen);
    return;
  }
  closeDialog();
  CRAWLS[kind]();
}

/**
 * Run `run` with the wine source town: the only one ticked as Sender, or the
 * one the player picks from a popup whose buttons fire `chooseAction`. With
 * none ticked, the one `pickWineSource` ticks from the figures known now.
 */
function withWineSource(
  chooseAction: string,
  run: (fromTown: string) => void,
): void {
  const senders = loadSenders();
  if (senders.length === 0) {
    const picked = pickWineSource();
    if (picked === null) showToast(WINE_DIALOG.noSourceTicked);
    else run(picked);
    return;
  }
  if (senders.length === 1) {
    run(senders[0]);
    return;
  }
  openWineSourceDialog(chooseAction);
}

/** A row of the queue view moved one place: any task is its neighbour. */
function moveQueuedTask(element: HTMLElement, direction: "up" | "down"): void {
  const id = element.dataset.ikaTask;
  if (!id) return;
  getState().queue.moveOneStep(id, direction);
  refreshQueueView();
}

/**
 * A row of Transport Settings moved one place. That table lists shipments
 * only, so the neighbour is the next shipment; upgrades in between stay put.
 */
function moveShipment(element: HTMLElement, direction: "up" | "down"): void {
  const id = element.dataset.ikaTask;
  if (!id) return;
  getState().queue.moveOneStep(id, direction, "sendResource");
  renderResourceTable();
  refreshQueueView();
}

/** A saved upgrade in Auto Build Settings moved one place in its town. */
function moveSavedUpgrade(
  element: HTMLElement,
  direction: "up" | "down",
): void {
  const { ikaPosition, ikaBuilding, ikaTown } = element.dataset;
  if (!ikaPosition || !ikaBuilding || !ikaTown) return;
  moveBuildingInQueue(ikaPosition, ikaBuilding, ikaTown, direction);
  refreshTownQueueCell(ikaTown);
}

function registerUiActions(): void {
  registerActions({
    "dialog.close": closeDialog,

    /* ── Send resources ── */
    "send.settings": openSendResourcesDialog,
    "send.add": () => {
      const form = readSendForm();
      if (!form) {
        showToast(SEND_DIALOG.errors.incomplete);
        return;
      }
      if (form.origin === form.destination) {
        showToast(SEND_DIALOG.errors.sameTown);
        return;
      }
      if (form.invalid.length > 0) {
        showToast(SEND_DIALOG.errors.invalidAmount(form.invalid.join(", ")));
        return;
      }
      if (form.amounts.length === 0) {
        showToast(SEND_DIALOG.errors.noAmount);
        return;
      }
      // One queued row per resource filled in.
      for (const { resource, amount } of form.amounts) {
        enqueueSendResource(form.origin, form.destination, resource, amount);
      }
      renderResourceTable();
    },
    "send.removeFirst": () => {
      const { queue } = getState();
      const first = queue.listOfType("sendResource")[0];
      if (first) queue.removeById(first.id);
      renderResourceTable();
    },
    "send.removeLast": () => {
      const { queue } = getState();
      const all = queue.listOfType("sendResource");
      const last = all[all.length - 1];
      if (last) queue.removeById(last.id);
      renderResourceTable();
    },
    // Every shipment the dialog's table lists, Auto Wine's included.
    "send.clearAll": () => {
      getState().queue.removeType("sendResource");
      renderResourceTable();
    },
    "send.moveUp": (element) => moveShipment(element, "up"),
    "send.moveDown": (element) => moveShipment(element, "down"),
    "queue.toggle": toggleQueueRunner,

    /* ── Auto wine ── */
    "wine.settings": openAutoWineDialog,
    // Save also queues the run, so the step-by-step route ends with only
    // Start Timer left to press.
    "wine.save": () => {
      const { senders, receivers } = collectWineSettings();
      saveSenders(senders);
      saveReceivers(receivers);
      closeDialog();
      if (isQueueSending()) {
        showToast(AUTO_WINE.savedNotQueued);
        return;
      }
      withWineSource("wine.queueFrom", queueWineRun);
    },
    "wine.load": loadConsumedWine,
    "wine.import": importWineTransportFile,
    "wine.importFrom": (element) => {
      const town = element.dataset.ikaTown;
      if (!town) return;
      closeDialog();
      void queueWineTransport(town);
    },
    "wine.preview": () => {
      // With several sources, preview against the first one. With none, the
      // one a run would pick — not ticked here: the dialog's Save writes the
      // ticks back from the form.
      const source = loadSenders()[0] ?? chooseWineSource()?.townNumber;
      if (source === undefined) {
        showToast(WINE_DIALOG.noSourceTicked);
        return;
      }
      renderWinePlanPreview(source);
    },
    "wine.autoRun": () => {
      // None ticked: Start picks the source after its scan, from fresh figures.
      if (loadSenders().length === 0) {
        void runAutoWine(null);
        return;
      }
      withWineSource("wine.autoRunFrom", (town) => void runAutoWine(town));
    },
    "wine.autoRunFrom": (element) => {
      const town = element.dataset.ikaTown;
      if (!town) return;
      closeDialog();
      void runAutoWine(town);
    },
    "wine.queueFrom": (element) => {
      const town = element.dataset.ikaTown;
      if (!town) return;
      closeDialog();
      if (isQueueSending()) {
        showToast(AUTO_WINE.savedNotQueued);
        return;
      }
      queueWineRun(town);
    },

    /* ── Auto build ── */
    "build.settings": openAutoBuildDialog,
    "build.add": (element) => {
      const { ikaPosition, ikaBuilding, ikaTown } = element.dataset;
      if (!ikaPosition || !ikaBuilding || !ikaTown) return;
      addBuildingToQueue(ikaPosition, ikaBuilding, ikaTown);
      refreshTownQueueCell(ikaTown);
    },
    "build.remove": (element) => {
      const { ikaPosition, ikaBuilding, ikaTown } = element.dataset;
      if (!ikaPosition || !ikaBuilding || !ikaTown) return;
      // With the later levels of that building, which cannot be built
      // without it.
      removeUpgradeAndLater(ikaPosition, ikaBuilding, ikaTown);
      refreshTownQueueCell(ikaTown);
    },
    "build.decrease": (element) => {
      const { ikaPosition, ikaTown } = element.dataset;
      if (!ikaPosition || !ikaTown) return;
      removeHighestLevel(ikaPosition, ikaTown);
      refreshTownQueueCell(ikaTown);
    },
    // The town picked in the dropdown only; the other towns keep theirs.
    "build.clearTown": () => {
      const townName = pickedBuildTown();
      if (!townName) return;
      clearTownQueue(townName);
      refreshTownQueueCell(townName);
    },
    "build.moveUp": (element) => moveSavedUpgrade(element, "up"),
    "build.moveDown": (element) => moveSavedUpgrade(element, "down"),
    // Save only closes the dialog, as the original's did: every + and - is
    // already saved. Starting the queue is the panel's Start button's job;
    // the dialog doing it too ("Run queue") was a second Start.
    "build.save": closeDialog,
    "build.startNow": () => {
      if (enqueueAutoBuild() === 0) return;
      releaseCaptchaHoldOnStart();
      addOneOffRunType("upgradeBuilding");
      syncRunnerToFlags();
    },
    "build.toggleTimer": () => {
      const running = isFlagTrue(FLAG.isAutoBuildStart);
      // Nothing to build: the timer stays off. Started anyway, it only went
      // off again when the whole queue drained, so behind Transport's
      // shipments it read "Stop Timer" over no work at all.
      if (!running && !hasConfiguredUpgrades()) {
        showToast(BUILD_DIALOG.nothingToBuild);
        return;
      }
      if (!running) releaseCaptchaHoldOnStart();
      setFlag(FLAG.isAutoBuildStart, !running);
      setAutoBuildButtonLabel(!running);
      // Stopping has to take the upgrades back out of the queue as well. The
      // queue is shared, so leaving them there means Transport's timer carries
      // on building after the Build button says it stopped. Nothing is lost:
      // `enqueueAutoBuild` rebuilds them from the saved build list, which is
      // exactly what it does on the way back in (it clears them first too).
      if (running) getState().queue.removeType("upgradeBuilding");
      else enqueueAutoBuild();
      syncRunnerToFlags();
      refreshQueueView();
    },
    // The runner navigates too, so the scan needs to know whether it is live.
    // Scan also syncs the queue with the game's notepad.
    "build.scan": () =>
      void scanBuildings(undefined, () => runner.isRunning).then((scanned) => {
        if (scanned) void syncQueueNoteFromScan();
      }),

    /* ── Quick amounts on the game's shipment form ── */
    "transport.add": (element) => {
      const { ikaResource, ikaShips, ikaKind, ikaSet } = element.dataset;
      if (!ikaResource) return;
      applyTransportStep(
        ikaResource,
        Number(ikaShips) || 0,
        ikaKind === "freighter" ? "freighter" : "merchant",
        ikaSet === "1",
      );
    },

    /* ── Queue ── */
    "queue.remove": (element) => {
      const id = element.dataset.ikaTask;
      if (!id) return;
      getState().queue.removeById(id);
      refreshQueueView();
    },
    "queue.moveUp": (element) => moveQueuedTask(element, "up"),
    "queue.moveDown": (element) => moveQueuedTask(element, "down"),
    "queue.clear": () => {
      const pending = getState().queue.length;
      if (pending === 0) return;
      // Losing a queue by a stray click is worth one confirmation.
      if (!confirm(QUEUE_VIEW.confirmClear(pending))) return;
      getState().queue.clear();
      refreshQueueView();
    },

    /* ── Multi-account summary ── */
    "account.update": updateCurrentAccount,
    "account.clear": clearAccounts,
    "account.editBuildTimeBuff": editBuildTimeBuff,
    "account.saveBuildTimeBuff": saveBuildTimeBuff,

    /* ── Moving data between browsers ── */
    // The userscript build runs on Edge and the extension on Chrome. Those are
    // separate browser profiles, so they have separate localStorage and no way
    // to share it automatically; a file is the only channel.
    "data.export": exportDataToFile,
    "data.import": importDataFromFile,

    /* ── Diagnostics ── */
    // Saved even with no bug recorded: the report also carries data read from
    // the game itself (`captureGameData`). A file rather than the
    // clipboard: a report full of repeats ran past what a chat paste keeps,
    // and the end — where the game data is — was cut off.
    "bug.report": () => {
      const bugs = getBugs();
      const report = exportFullBugReport();
      const filename = timestampedFilename(
        getState().accountName,
        BUG_REPORT_FILE_PREFIX,
      );
      downloadJson(filename, report.text);
      // Cleared once they are in the file, so the next report holds only what
      // went wrong since. A repeating fault had filled the 50 slots with old
      // records, and the new ones never showed.
      const newest = bugs.reduce<(typeof bugs)[number] | null>(
        (latest, bug) => (!latest || bug.lastAt > latest.lastAt ? bug : latest),
        null,
      );
      const newestText = newest ? `[${newest.kind}] ${newest.message}` : "";
      clearBugs();
      showToast(bugReportToast(filename, bugs.length, newestText, report));
    },
    "bug.clear": () => {
      clearBugs();
      showToast(BUG_REPORT.cleared);
    },

    /* ── Misc ── */
    "ship.calibrate": calibrateShipCapacity,
    "log.clear": clearLog,
    "crawl.open": openCrawlDialog,

    /* ── Pirate ── */
    "pirate.toggle": () => togglePirate(),
    "pirate.settings": openPirateDialog,
    "pirate.save": () => {
      const chosen = readPirateDialog();
      if (!chosen) {
        showToast(PIRATE.noFortressHere);
        return;
      }
      savePirateSettings({
        cityId: chosen.cityId,
        position: fortressPosition(chosen.cityId),
        level: chosen.level,
      });
      closeDialog();
      showToast(PIRATE.saved(townNameOfCity(chosen.cityId), chosen.level));
    },
    "crawl.run": runCrawl,
    "crawl.element.run": runElementCrawl,
    "crawl.element.close": closeElementCrawlBox,
    "crawl.page.run": runPageCrawl,
    "crawl.page.close": closePageCrawlBox,
    "crawl.wineFrom": (element) => {
      const town = element.dataset.ikaTown;
      if (!town) return;
      closeDialog();
      void runCrawlSavingErrors("wine", () => crawlWine(town));
    },
  });

  // The summary table's auto-build checkbox reacts to `change`, not `click`,
  // so it does not go through the data-ika-action dispatcher.
  document.addEventListener("change", (event) => {
    const element = (
      event.target as HTMLElement | null
    )?.closest<HTMLInputElement>(".js-ika-autobuild");
    if (!element) return;
    const account = element.dataset.ikaAccount;
    if (account) setAutoBuildChecked(account, element.checked);
  });
}

/**
 * Hotkeys — the original's bindings, less Space. The original also toggled
 * this window on Space, and so does Empire Overview its board, so one press
 * toggled both; Space is Empire Overview's alone now (the user's choice).
 * This window is always on screen; its menu entry and Escape fold it to its
 * title bar and back.
 */
function registerHotkeys(): void {
  document.addEventListener("keydown", (event) => {
    if (isTypingTarget(event.target)) return;

    switch (event.code) {
      case KEY_SEND_ALL_ARMY:
        sendAllArmy();
        break;
      case KEY_SAFEHOUSE:
        openSpyBuilding();
        break;
      case KEY_AUTO_BUILD:
        openAutoBuildDialog();
        break;
    }
  });
}

export function start(): void {
  let accountName: string;
  try {
    accountName = getAccountName();
  } catch {
    // The original reloaded whenever the account name was unreadable. Kept,
    // but only once, so a genuinely broken page cannot cause a reload loop.
    if (!sessionStorage.getItem("ikaReloadedOnce")) {
      sessionStorage.setItem("ikaReloadedOnce", "1");
      location.reload();
    }
    return;
  }
  sessionStorage.removeItem("ikaReloadedOnce");

  initState(accountName);
  // Every change to the queue or the build list is copied to the notepad.
  setQueueChangeListener(queueChanged);
  buildPanel();
  initLogger(accountName);
  // Installed early so failures during the rest of startup are still captured.
  installDiagnostics();
  installErrorHandlers();
  installActionDispatcher();
  registerUiActions();
  registerHotkeys();
  startBarbarianObserver();
  startTransportButtonObserver();
  startBuildingLevelObserver();
  watchTownSwitchResponses();

  forgetUnreadKeys(WINDOW_ID);
  const moved = migrateLegacyQueues();
  if (moved > 0) {
    logInfo(`Migrated ${moved} shipment orders into the unified queue`);
  }

  // The original's guard against running on the load its own run caused: a
  // finished run sets `isAutoReload` and reloads, and the load that follows
  // only clears the flag. The next run waits for the keep-alive reload, which
  // clears it first. Without this every load drained at once and reloaded
  // again, so the page never stopped loading.
  const loadedAfterRun = getFlag(FLAG.isAutoReload) === "true";
  setFlag(FLAG.isAutoReload, false);

  tabLock = new TabLock(`ika-task-runner:${accountName}`, undefined, (held) => {
    if (held) logInfo("This tab now runs the task queue for this account");
  });
  runner = new TaskRunner(getState().queue, {
    intervalMs: QUEUE_INTERVAL_MS,
    canRun: mayRunQueue,
    allowsType: allowsTaskType,
    isUiReady,
    onDrain: () => {
      clearOneOffRunTypes();
      stopRunner();
      setAutoStart(false);
      setQueueButtonLabel(false);
      cleanAutoBuildConfig();
      // Nothing left to build: switch Build's timer off rather than leave its
      // button reading "Stop Timer" over a runner with no work.
      if (!hasConfiguredUpgrades()) {
        setFlag(FLAG.isAutoBuildStart, false);
        setAutoBuildButtonLabel(false);
      }
      if (loadedAfterRun) return;
      setFlag(FLAG.isAutoReload, true);
      backToCity("the queue ran dry");
    },
    // Storage full after a task ran: the runner has stopped for this page.
    // Only a toast — writing anything else to storage would fail too.
    onResultNotRecorded: (task) => {
      showToast(QUEUE_RUNNER.resultNotRecorded(describeCurrentTransfer(task)));
    },
    // ...and the result is kept for this tab's next page, which applies it
    // rather than run the task again. In `sessionStorage`, per account.
    unrecordedResultsKey: `${getState().accountName}ikaUnrecordedTaskResults`,
    onTaskDropped: (task, reason) => {
      notify({
        kind: "taskDropped",
        key: `taskDropped:${task.id}`,
        title: NOTIFICATIONS.taskDroppedTitle,
        body: NOTIFICATIONS.taskDroppedBody(
          describeCurrentTransfer(task),
          reason,
        ),
      });
    },
  })
    // Marked busy in storage while on a task, so another tab holds its
    // notepad sync too (`setChangeSyncHold` below).
    .register("sendResource", (task) =>
      runWhileMarkedBusy(() => handleSendResource(task)),
    )
    .register("upgradeBuilding", (task) =>
      runWhileMarkedBusy(() => handleUpgradeBuilding(task)),
    );
  window.addEventListener("pagehide", clearOwnRunnerBusyMark);

  // Never let the keep-alive reload interrupt a task in flight, nor wipe the
  // Pirate Fortress opened for the security word.
  setReloadGuard(
    () => !runner.isBusy && !isPirateCaptchaPending() && !isPageLeaving(),
  );
  // Nor a Pirate capture: an Upgrade button or shipment form opened by the
  // task carries the session token of that moment, and a capture moves it.
  // This tab's runner, or the one in another tab: Pirate's lock and the
  // runner's are taken separately, so the two can sit in different tabs.
  setPirateHoldCheck(
    () => runner.isBusy || isRunnerBusyInAnyTab() || isPageLeaving(),
  );
  // Nor a notepad sync after a change: its save moves the token the same way.
  // This tab's runner, or the one in another tab of the same account.
  // Nor on a page the tool has just clicked away from: a finished task's
  // change arms a sync that would land as the page reloads, and the next
  // page's own sync carries the change.
  setChangeSyncHold(
    () => runner.isBusy || isRunnerBusyInAnyTab() || isPageLeaving(),
  );
  // The queue's ▶ and the status line follow the task the runner is on.
  setCurrentTaskSource(() => runner.currentTaskId);

  updateCurrentAccount();

  // Build up per-town wine figures as the player (or the queue) moves around.
  // This is what lets Auto Wine work without the Empire Overview board.
  pruneTownStats(getState().account);
  recordCurrentTown(getState().account);
  // The same beat checks for towns running out of wine, for the desktop
  // notification; it does nothing while that is switched off.
  window.setInterval(() => {
    recordCurrentTown(getState().account);
    notifyLowWine(getState().accountName);
  }, TOWN_SNAPSHOT_INTERVAL_MS);

  window.setInterval(renderSummary, SUMMARY_INTERVAL_MS);
  window.setInterval(
    () => setTransferInfo(describeCurrentTransfer(currentTask())),
    STATUS_INTERVAL_MS,
  );

  // Restore the automation state from the previous session.
  const autoStart = isAutoStart();
  const autoBuildStart = isFlagTrue(FLAG.isAutoBuildStart);
  setQueueButtonLabel(autoStart);
  setAutoBuildButtonLabel(autoBuildStart);

  // A lap the keep-alive reload cut short is still in the stored queue: carry
  // on with it. Queueing a fresh lap here started over from the first town on
  // every reload, so a long lap never reached its last towns.
  const lapInProgress =
    getState().queue.listOfType("upgradeBuilding").length > 0;
  if (autoBuildStart && !loadedAfterRun && !lapInProgress) enqueueAutoBuild();
  restoreOneOffRunTypes();
  syncRunnerToFlags();
  // What other computers ran or added, before this page's first task.
  void startQueueNoteSync();
  // A Pirate run an earlier page started carries on at its saved time.
  setPirateStateListener(() => {
    refreshPirateButton();
    refreshPirateCapturePoints();
    refreshPirateHold();
  });
  resumePirate();
  // A captcha on an earlier page switched town to open the fortress here.
  openPendingFortress();
  // A walking scan whose town switch reloaded the page carries on here.
  void resumeWalkScan(() => runner.isRunning).then((resumed) => {
    if (resumed) refreshKeptWineImport();
  });
}
