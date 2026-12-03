/**
 * Every user-facing string Send Resources shows, in one place.
 *
 * Kept apart from the code that uses them so the wording can be reviewed in
 * one sitting and a translation can later be swapped in without touching
 * logic. Strings that take values are functions. Log lines are not here:
 * they are for diagnosing, not for the player.
 *
 * The shared core keeps its own strings in `common.ts` beside this file; see
 * there for how the folder is laid out.
 */

/**
 * Send Resources's name and description, as the userscript header (and so Tampermonkey) shows them. Read at build
 * time only (`build/vite.*.ts`), so they are not in the bundle.
 * Changing `name` matters: Tampermonkey identifies an installed script by `@name` + `@namespace`, so a new name installs as a second script.
 */
export const SCRIPT_META = {
  name: "Ikariam Send Resources",
  description:
    "Automates the routine tasks in Ikariam: bulk resource shipments, wine distribution and building upgrades.",
} as const;

/**
 * Messages of the errors Send Resources throws. The town switch and the
 * shipment form's ones can reach the "Task dropped" notification (a handler
 * that keeps throwing); `stateNotInitialised` is a programming error.
 */
export const ERRORS = {
  stateNotInitialised: "State not initialised — call initState first",
  noTownAtIndex: (townNumber: number | string) =>
    `No town at dropdown index ${townNumber}`,
  switchDidNotLand: (target: string, now: string) =>
    `The switch to "${target}" did not land (now in "${now}") - not sending it again`,
  noWayToSwitch: (target: string) =>
    `No way to switch to "${target}" on this page`,
  noCityIdAtIndex: (index: number | string) =>
    `No city id for the town at dropdown index ${index}`,
  noAjaxHandlerCall: "The game's ajaxHandlerCall is not on this page",
} as const;

/** Words used on buttons in more than one place. */
export const BUTTON = {
  start: "Start",
  startTransport: "Start Transport",
  stopTransport: "Stop Transport",
  startBuild: "Start Build",
  stopBuild: "Stop Build",
  settings: "Settings",
  save: "Save",
  load: "Load",
  close: "Close",
  cancel: "Cancel",
  add: "Add",
} as const;

/** What each resource is called on screen, by its id in the game's DOM. */
export const RESOURCE_LABEL = {
  wood: "Wood",
  wine: "Wine",
  marble: "Marble",
  // The game calls crystal "glass" in the DOM but shows "Crystal" in the UI.
  glass: "Crystal",
  sulfur: "Sulfur",
} as const;

/** How long something lasts, as the wine warning shows it. */
export const DURATION = {
  unknown: "—",
  underAnHour: "<1h",
  hours: (hours: number) => `${hours}h`,
  /** Hours to one decimal, as the Auto Wine dialog and its preview show them. */
  hoursToTenths: (hours: number) => `${hours.toFixed(1)}h`,
  days: (days: number) => `${days}d`,
  daysAndHours: (days: number, hours: number) => `${days}d ${hours}h`,
} as const;

/** Tooltips of the ↑ and ↓ buttons that reorder a list one row at a time. */
export const MOVE_BUTTON = {
  up: "Move up",
  down: "Move down",
} as const;

export const PANEL = {
  title: "Send Resources",
  launcher: "Send Resources",
  groups: {
    wine: "Wine",
    transport: "Transport",
    build: "Build",
    queue: "Queue",
    account: "Account",
    data: "Data",
    notifications: "Notifications",
    pirate: "Pirate",
  },
  calibrateCargo: "Calibrate Cargo",
  scan: "Scan",
  updateAccount: "Update Account",
  exportData: "Export",
  importData: "Import",
  bugReport: "Bug Report",
  clearLog: "Clear Log",
  crawl: "Crawl",
  /** The footer, while tasks are waiting. */
  footerWithQueue: (status: string, pending: number) =>
    `${status}  —  ${pending} queued`,
  footerWithCounters: (
    status: string,
    merchants: number,
    freighters: number,
    actionPoints: number,
  ) =>
    `${status}  —  Idle ships ${merchants} + ${freighters} freighters  ·  AP ${actionPoints}`,
} as const;

export const WINE_WARNING = {
  unknown:
    "No wine figures yet — open the Empire Overview board, or visit a town.",
  allComfortable: (towns: number) => `Wine: ${towns} towns, all comfortable`,
  townLine: (town: string, left: string) => `${town} — ${left}`,
} as const;

/** Desktop notifications: the panel switches and the notices themselves. */
export const NOTIFICATIONS = {
  wineLowSwitch: "Wine running low",
  wineLowSwitchTitle: (hours: number) =>
    `When a town has under ${hours}h of wine left. Once per town, until it has more again.`,
  taskDroppedSwitch: "Task dropped",
  taskDroppedSwitchTitle:
    "When the queue gives up on a task: it failed, or kept throwing errors.",
  wineLowTitle: (town: string) => `Wine running low in ${town}`,
  wineLowBody: (left: string) => `${left} of wine left.`,
  pirateFailedSwitch: "Pirate capture failed",
  pirateFailedSwitchTitle:
    "When Pirate stopped: the game asks for the security word, or no " +
    "capture could start for 30s. Start Pirate ticks it.",
  taskDroppedTitle: "Task dropped from the queue",
  taskDroppedBody: (task: string, reason: string) => `${task}: ${reason}`,
} as const;

export const QUEUE_VIEW = {
  empty: "The queue is empty.",
  more: (count: number) => `+ ${count} more`,
  headerTask: "Task",
  remove: "Remove",
  clearAll: "Clear all",
  upgrade: (building: string, town: string) => `Upgrade ${building} in ${town}`,
  confirmClear: (pending: number) => `Remove all ${pending} queued task(s)?`,
} as const;

/** The task runner, when it cannot go on. */
export const QUEUE_RUNNER = {
  resultNotRecorded: (task: string) =>
    `The browser's storage is full: "${task}" ran, but the queue could not ` +
    "record it. The queue has stopped so it is not run again; free some " +
    "storage, check the queue, then reload the page.",
} as const;

/**
 * Why a queued task was given up: the reason the "Task dropped" notification
 * shows (`NOTIFICATIONS.taskDroppedBody`). The log and the bug report carry
 * the same text.
 */
export const TASK_FAILED = {
  sameTown: "Source and destination are the same",
  townNotFound: (townName: string) => `Town "${townName}" not found`,
} as const;

/** The status line describing what is transferring. */
export const TRANSFER_STATUS = {
  idle: "Nothing is transferring",
} as const;

export const SEND_DIALOG = {
  title: "Mass transport resources",
  from: "From: ",
  destination: "Destination: ",
  amount: "Amount",
  removeFirst: "Remove First",
  removeLast: "Remove Last",
  clearAll: "Clear All",
  columns: ["Origin", "Destination", "Resource", "Amount", "Source", ""],
  /** Beside an amount when the source town's stock is not known. */
  stockUnknown: "—",
  stockUnknownTitle:
    "No figure for this town's stock yet: press Scan (the Empire Overview " +
    "board records it).",
  /** What is left, then the stock less each queued amount: `1,234 (1,834-500-100)`. */
  stockLeft: (left: string, stockAndQueued: string[]) =>
    `${left} (${stockAndQueued.join("-")})`,
  stockTitle:
    "The source town's stock as the Empire Overview board last saved it " +
    "(its own estimate at that moment, not counted forward), less what the " +
    "queue already ships of it from there.",
  errors: {
    incomplete: "Please choose both towns.",
    sameTown: "Source and destination are the same!",
    noAmount: "Enter an amount for at least one resource.",
    invalidAmount: (resources: string) =>
      `Amounts must be whole numbers (empty or 0 = none): ${resources}`,
  },
} as const;

export const WINE_DIALOG = {
  title: "Auto Wine",
  columns: ["Sender", "Town Name", "Wine/h", "Stock", "Lasts"],
  help:
    "<b>Sender</b> and <b>Wine/h</b> are the two roles and they are mutually " +
    "exclusive: tick a town to make it a source, or give it a Wine/h above 0 " +
    "to make it a receiver. A ticked town is never a receiver.<br/>" +
    "<b>Stock</b> and <b>Lasts</b> come from the Empire Overview board, or " +
    'from the last time each town was visited. When they show "—" there is ' +
    "no measurement yet and Auto Wine uses the <b>Wine/h</b> you type here, " +
    "assuming zero stock.",
  previewPlan: "Preview plan",
  importTransport: "Import",
  importTransportTitle:
    "Queue the shipments of a wine transport file made by tools/wine-transport.js from the " +
    "Crawl Wine files, and press Start Transport for you.",
  chooseSourceTitle: "Choose the wine source town",
  noSourceTicked:
    "No town is ticked as a wine source, and no town's wine figures are " +
    "known.\n\n" +
    "Open the Empire Overview board or press Scan, then try again — or " +
    "tick the source in Auto Wine Settings.",
} as const;

export const WINE_PREVIEW = {
  noSpare: "The source town has no spare wine to send.",
  boardUnavailable:
    " (The Empire Overview board is not available, so its stock could not be read.)",
  storageFull: " (storage full)",
  levelEveryone: (hours: string) => `levelling everyone to <b>~${hours}h</b>.`,
  levelExcept: (hours: string, towns: string, count: number) =>
    `levelling to <b>~${hours}h</b>, except ${towns}: storage full, so ` +
    `${count === 1 ? "it ends" : "they end"} lower and the rest stays at ` +
    `the source for the next run.`,
  summary: (
    source: string,
    used: string,
    spare: string,
    unused: string,
    levelling: string,
  ) =>
    `<b>Source:</b> ${source} — shipping ${used} wine ` +
    `(spare ${spare}, ${unused} left over), ${levelling}`,
  columns: ["Town", "Stock", "Consume/h", "Send", "Lasts after"],
} as const;

export const AUTO_WINE = {
  /**
   * How Transport Settings' table names Auto Wine's shipments. Display only:
   * the queue and the notepad mark them with `AUTO_WINE_LABEL` (`state.ts`),
   * which stays as it is so stored shipments keep matching.
   */
  queueLabel: "Auto Wine",
  noReceivers: (senders: number, towns: number) =>
    `No town is set to receive wine — ${senders} of ${towns} towns are ` +
    "ticked as Sender.\n\n" +
    "Sender and receiver are exclusive roles: tick a town to make it a " +
    "source, or leave it unticked and give it a Wine/h above 0 to make it a " +
    "receiver. The Load button fills those figures in.",
  onlyReceiverIsSource:
    "The only town set to receive wine is the one you are sending from.\n\n" +
    "Pick a different source, or give another town a Wine/h figure.",
  noSpareWine: (reserve: number) =>
    `The source town has no spare wine (it must hold more than ${reserve}).`,
  allMakeTheirOwn: (towns: readonly string[]) =>
    "No town needs wine shipped. These make at least as much wine as they " +
    `drink, so they get none: ${towns.join(", ")}.\n\n` +
    "A town gets wine only when it drinks more than its island makes.",
  nothingToSend:
    "Every receiving town already has enough wine — nothing to send.",
  sourcePicked: (town: string, perHour: number) =>
    `No town was ticked as the wine source: ${town} makes the most wine ` +
    `(${perHour}/h), so it is ticked now.`,
  sourcePickedByStock: (town: string, stock: number, hours: number) =>
    "No town was ticked as the wine source, and none is known to make " +
    `wine: ${town} holds the most hours of it (${stock}, ` +
    (Number.isFinite(hours)
      ? `${Math.floor(hours)}h at its own consumption`
      : "and drinks none") +
    "), so it is ticked now.",
  importNotTransportFile:
    "This is not a wine transport file: pick an " +
    "ikariam-wine-transport-<account>-<time>.json file made by tools/wine-transport.js.",
  importKeptFile: (account: string) =>
    `Import: using ${account}'s wine transport file kept from before the ` +
    "page reloaded.",
  importOtherAccount: (fileAccount: string, account: string) =>
    `This wine transport file is for the account "${fileAccount}", not ` +
    `"${account}": nothing was queued.`,
  savedNotQueued:
    "Settings saved. The run was not queued: the task queue is sending " +
    "right now, and a new plan would replace the one it is on.\n\n" +
    "Save again once it is idle.",
  importWhileSending:
    "Nothing queued: the task queue is sending right now, and the file's " +
    "plan would replace the one it is on.\n\nImport again once it is idle.",
  importNothingToQueue: (skipped: string) =>
    "Nothing to queue from this wine transport file." +
    (skipped ? `\n\n${skipped}` : ""),
  importQueued: (
    shipments: number,
    wine: number,
    source: string,
    skipped: string,
  ) =>
    `Queued ${shipments} wine shipment(s), ${wine} wine from ${source}; ` +
    "Transport is running (Stop Transport stops it)." +
    (skipped ? `\n\n${skipped}` : ""),
  importUnknownTowns: (towns: readonly string[]) =>
    `Not in this account's town list, so skipped: ${towns.join(", ")}.`,
  importCappedToStorage: (towns: readonly string[]) =>
    "Cut to the room left in storage, the rest kept at the source: " +
    `${towns.join(", ")}.`,
  importFullStorage: (towns: readonly string[]) =>
    `Storage already full, so skipped: ${towns.join(", ")}.`,
  importSourceInFile: (town: string) =>
    `${town} is the source town, so its row was skipped.`,
  noFigures:
    "No wine figures are available yet.\n\n" +
    "They come from the Empire Overview board, or from visiting a town " +
    "(each visit records that town's wine). Visit the towns once, or open " +
    "the board, then press Load again — or just type the Wine/h values.",
} as const;

export const PIRATE = {
  start: "Start Pirate",
  stop: "Stop Pirate",
  capturePoints: (points: string, time: string) =>
    `Capture Points: ${points} (at ${time})`,
  capturePointsUnknown: "Capture Points: —",
  capturePointsTitle:
    "As the Pirate Fortress last showed them: on each capture, before it " +
    "runs, and on Settings or Crawl.",
  dialogTitle: "Pirate",
  town: "Town: ",
  level: "Capture level: ",
  /** Beside a town the board knows has a Pirate Fortress. */
  hasFortress: " (Pirate Fortress)",
  levelOption: (level: number, name: string, duration: string) =>
    `${level} — ${name} (${duration})`,
  loadingLevels: "Reading the Pirate Fortress…",
  noFortressHere: "No Pirate Fortress in this town.",
  levelsFailed: (reason: string) =>
    `Could not read the Pirate Fortress: ${reason}`,
  help:
    "Start Pirate sends the crew on this capture run, and again each time " +
    "it is back (its duration + 10s). When the game asks for the security " +
    "word, it sends a desktop notice, stops and opens the Pirate Fortress: " +
    "type the word in, press Capture, then press Start Pirate again. Any " +
    "other failure is tried again for 30s before it does the same.",
  saved: (town: string, level: number) =>
    `Pirate: level ${level} captures from ${town}.`,
  noTown:
    "No town with a Pirate Fortress is known yet. Open the Empire Overview " +
    "board or press Scan, or pick the town in Pirate Settings.",
  started: (town: string, level: number) =>
    `Pirate started: level ${level} captures from ${town}.`,
  stopped: "Pirate stopped.",
  noMissionStarted: "the answer shows no mission under way",
  captchaReason: "the game asks for the security word",
  captchaNoticeTitle: (town: string) => `Pirate needs a captcha in ${town}`,
  captchaNoticeBody:
    "The Pirate Fortress asks for the security word. Type it in and press " +
    "Capture, then press Start Pirate. The queue waits until Pirate or the " +
    "queue is started again.",
  captchaToast: (town: string) =>
    `Pirate stopped: the Pirate Fortress in ${town} asks for the security ` +
    "word.\n\nType it in and press Capture, then press Start Pirate. The " +
    "Transport and Build queue waits until Pirate or the queue is started " +
    "again.",
  /** Under the Pirate buttons while the captcha holds the queue. */
  holdLine:
    "Queue held: Pirate waits for the security word. Start Pirate, or start " +
    "the queue, to go on.",
  holdReleased:
    "The queue was held for Pirate's security word; starting it lifted the " +
    "hold. Pirate stays stopped until Start Pirate.",
  failedNoticeTitle: (town: string) => `Pirate stopped in ${town}`,
  failedNoticeBody: (reason: string) =>
    `No capture could be started for 30s (${reason}). Solve the captcha, ` +
    "if there is one, then press Start Pirate.",
  failedToast: (reason: string) =>
    `Pirate stopped: no capture could be started for 30s (${reason}).\n\n` +
    "Solve the captcha in the Pirate Fortress, if there is one, then press " +
    "Start Pirate.",
  crawlSaved: (filename: string) =>
    `Saved the Pirate Fortress view.\n${filename}`,
} as const;

export const BUILD_DIALOG = {
  town: "Town: ",
  /** The town on screen, when the town list has no entry by its name. */
  openTownNotListed: (town: string) => `${town} (on screen, not in the list)`,
  buildingList: "List Building",
  emptyTown: "-empty-",
  /** Empties the saved list of the town picked in the dropdown only. */
  clearTown: "Clear All",
  savedAsYouGo: "Changes are saved as you add or remove entries.",
  loadingBuildings: "Loading this town's buildings…",
  noTownId: "This town has no id in the town list.",
  noBuildings: "The game sent no buildings for this town.",
  buildingsFailed: (reason: string) =>
    `Could not load this town's buildings: ${reason}`,
  /** Start Build with no saved upgrade a town in the list can run. */
  nothingToBuild:
    "Nothing to build: no saved upgrade is in a town of this account's town " +
    "list. Add upgrades in Build's Settings, then press Start Build.",
} as const;

export const SCAN = {
  alreadyRunning: "A scan is already walking the towns.",
  noTownList: "No town list on this page — open a town view and try again.",
  queueRunning:
    "The task queue is running and also changes town.\n\n" +
    "Stop it first, then scan.",
  syncFinished: (
    synced: number,
    total: number,
    seconds: string,
    failed: string,
  ) =>
    `Sync finished: ${synced}/${total} towns in ${seconds}s` +
    (failed ? `, failed: ${failed}` : ""),
  walkFinished: (visited: number, total: number, failed: string) =>
    `Scan finished: ${visited}/${total} towns visited` +
    (failed ? `, failed: ${failed}` : ""),
  walkResumed:
    "\nThe page reloaded on the way. If Auto Wine's Start, its Import or " +
    "Crawl Wine started the scan, press it again (Import uses the file it " +
    "kept).",
} as const;

/** The queue copy kept in the game's notepad, shared between computers. */
export const QUEUE_NOTE = {
  /** Why a sync stopped, in `failed`'s toast. */
  townListUnreadable: "the town list is not readable",
  synced: (entries: number) =>
    `Queue synced with the game's notepad: ${entries} entries.`,
  confirmTakeOver:
    "The game's notepad holds text that is not this tool's queue, or a queue " +
    "written for a different town list.\n\n" +
    "Replace the notepad with this computer's queue? Its current text is lost.",
  foreign:
    "The game's notepad holds other text, so the queue is not copied there. " +
    "Press Scan to replace it with the queue.",
  overflow: (left: number) =>
    `The game's notepad is full: ${left} queued entries stay on this ` +
    "computer only.",
  failed: (reason: string) =>
    `Could not sync the queue with the game's notepad: ${reason}`,
  /** Name of an upgrade received from the notepad, which carries no names. */
  placeholderBuilding: (slot: number, level: number) =>
    `Position ${slot} ${level}`,
} as const;

/** Tooltips of the quick-amount buttons on the game's shipment form. */
export const TRANSPORT_BUTTONS = {
  step: (adding: boolean, count: number, freighter: boolean) =>
    `${adding ? "Add" : "Remove"} ${count} ` +
    `${freighter ? "freighter" : "merchant ship"}${count === 1 ? "" : "s"}`,
  clear: "Clear",
} as const;

export const ACCOUNT_SUMMARY = {
  columns: ["Account", "Time Left", "Total Wood"],
  woodPerHour: "Wood Per h",
  woodPerWeek: "1 Week",
  buildTimeBuff: "Build time -%",
  buildTimeBuffHint:
    "The server's construction-time buff for this account, in percent (36 = 36%). " +
    "The Empire Overview board takes it off every upgrade time.",
  editBuildTimeBuff: "Edit the build time buff",
  saveBuildTimeBuff: "Save the build time buff",
  invalidBuildTimeBuff:
    "Build time buff must be a number from 0 to below 100 (e.g. 36 for 36%).",
} as const;

export const SHIP_CAPACITY = {
  calibrated: (merchant: number | null, freighter: number | null) =>
    "Calibrated!\n" +
    (merchant ? `Merchant Ship: ${merchant}` : "") +
    (freighter ? `\nFreighter: ${freighter}` : ""),
  notReadable:
    "Could not read cargo capacity. Open the Trading Port or the Shipyard, then click again.",
} as const;

export const BUG_REPORT = {
  /**
   * Short on purpose: a toast stays 4 s plus 50 ms a character, up to 15 s,
   * and the long version always ran to the cap. Only what is missing is
   * named; every bug is in the file.
   */
  saved: (
    filename: string,
    count: number,
    newest: string,
    captured: {
      shipmentFormCaptured: boolean;
      createPopupCaptured: boolean;
      quickUpgradesCaptured: number;
    },
  ) =>
    `Saved ${filename}` +
    (count > 0 ? `: ${count} issue(s), cleared.` : ": no bugs recorded.") +
    (captured.createPopupCaptured ? "" : "\ncreatePopup not readable here.") +
    (captured.shipmentFormCaptured
      ? "\nShipment form captured."
      : "\nNo shipment form (open it, press again).") +
    (captured.quickUpgradesCaptured > 0
      ? `\nQuick upgrades: ${captured.quickUpgradesCaptured}.`
      : "") +
    (newest ? `\nNewest: ${newest}` : ""),
  cleared: "Bug reports cleared.",
} as const;

export const DATA_TRANSFER = {
  /** How each kind of stored data is named to the player. */
  groupLabels: {
    config: "settings (wine lists, build queue, cargo calibration)",
    measurements: "measurements (town cache, account summary)",
    runtime: "in-flight work (task queue, running flags)",
    diagnostics: "logs and bug reports",
  },
  nothingToExport: "There is nothing to export yet.",
  saved: (
    count: number,
    description: string,
    moved: readonly string[],
    notMoved: string,
  ) =>
    `Saved ${count} entries.\n\n${description}\n\n` +
    `Moved: ${moved.join(" and ")}.\n\n` +
    `NOT moved: ${notMoved}. Two browsers running the same queue would ` +
    "both drive one game account and double-send.",
  otherAccount: (accounts: string, current: string) =>
    `This export holds data for a different account (${accounts}), ` +
    `but you are logged in as "${current}".\n\n` +
    `OK  = rewrite it onto "${current}"\n` +
    "Cancel = import only the account-independent entries",
  skippingOtherAccount:
    "Account-specific entries are kept under the other account's name. " +
    "Nothing in this account reads them.",
  confirmImport: (description: string) =>
    `Import this?\n\n${description}\n\n` +
    "Existing settings with the same names will be OVERWRITTEN.",
  imported: (imported: number, skipped: number, notes: string) =>
    `Imported ${imported} entries, skipped ${skipped}.\n\n` +
    "Reload the page for everything to take effect." +
    (notes ? `\n\n${notes}` : ""),
  failed: (reason: string) => `Import failed: ${reason}`,
} as const;

export const CRAWL_DIALOG = {
  title: "Crawl",
  /**
   * Every crawl the dialog offers, in the order shown: one radio button each.
   * A new crawl starts here, then needs its run in the app's `CRAWLS`.
   */
  kinds: {
    building: "Building — the one open in Help > building details",
    wine: "Wine — Auto Wine's receiving towns (scans every town first)",
    pirate: "Pirate — the Pirate Fortress view, and the last failed captures",
    element: "By id — an element's HTML and CSS, or what a piece of JS returns",
    page: "Page — the game screen open now: its forms, controls and HTML (opens a box)",
    research:
      "Research — Town Hall, Academy, Temple, Palace, Research Advisor and Finances views of every town",
    debug:
      "Debug — every measurement still owed by the game, read on this page (the file says what to open for the rest)",
  },
  run: "Crawl",
  nothingChosen: "Pick what to crawl.",
  /** A crawl failed; the file holds the error in full. */
  failed: (message: string, filename: string) =>
    `Could not crawl: ${message}\nThe details are saved in ${filename}`,
  notSaved: (message: string) => `Could not save the crawl's file: ${message}`,
  /** Wine's scan refused to start without saying why. */
  scanRefused: "The scan of every town did not start.",
  wineSaved: (rows: number, filename: string) =>
    `Saved the wine figures of ${rows} towns.\n${filename}`,
} as const;

export const ELEMENT_CRAWL = {
  title: "Crawl by id",
  target: "Element id or CSS selector, or JS code:",
  placeholder:
    "autoBuildTable  |  #ikaMationTransporterDialog .popupContent  |  ikariam.model",
  modes: {
    html: "HTML — the element's HTML, and its CSS and its children's",
    js: "JS — run the code and save what it returns",
  },
  hint:
    "Stays open beside the game's dialogs: open the dialog to look at, then " +
    "press Crawl here. JS: one expression, or statements with a return.",
  run: "Crawl",
  nothingTyped: "Type an element id, a CSS selector or some JS first.",
  notFound: (target: string) =>
    `No element has the id "${target}", and no element matches it as a CSS selector.`,
  savedHtml: (elements: number, filename: string) =>
    `Saved the HTML and CSS of ${elements} elements.\n${filename}`,
  savedJs: (filename: string) => `Saved what the code returned.\n${filename}`,
} as const;

export const PAGE_CRAWL = {
  title: "Crawl page",
  hint:
    "Stays open beside the game's screens: open the screen to look at, then " +
    "press Crawl here. Saves every form on the page with all its fields, the " +
    "controls showing, and the page's HTML. Nothing is clicked or sent.",
  run: "Crawl",
  saved: (forms: number, filename: string, truncated: boolean) =>
    `Saved the page: ${forms} forms.` +
    (truncated ? " Its HTML was too long and is cut short." : "") +
    `\n${filename}`,
} as const;

export const RESEARCH_CRAWL = {
  /** Refused: the requests would race the runner for the session token. */
  queueBusy:
    "The task queue is running or busy (in this tab or another). Stop it " +
    "first, then crawl.",
  saved: (views: number, failed: number, filename: string) =>
    `Saved ${views} views of the game` +
    (failed > 0 ? `, ${failed} could not be read (the file says why)` : "") +
    `.\n${filename}`,
} as const;

export const DEBUG_CRAWL = {
  saved: (
    measured: number,
    elsewhere: number,
    refused: number,
    failed: number,
    filename: string,
  ) =>
    `Saved ${measured} measurements` +
    (elsewhere > 0
      ? `; ${elsewhere} need another screen (the file says which)`
      : "") +
    (refused > 0
      ? `; ${refused} not asked of the game while the queue is busy`
      : "") +
    (failed > 0 ? `; ${failed} failed` : "") +
    `.\n${filename}`,
} as const;

export const BUILDING_CRAWL = {
  noDialog:
    "Open Help > building details first, pick a building and wait for it " +
    "to load, then Crawl with Building picked.",
  saved: (name: string, levels: number, filename: string) =>
    `Saved ${name}: ${levels} levels.\n${filename}`,
} as const;

export const MISC = {
  noSafehouse: "No safehouse in this town!",
  popupUnavailable:
    "Could not open the settings dialog - the game's own popup API is not " +
    "available on this screen. Try again from the town view.",
} as const;
