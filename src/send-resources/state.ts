/**
 * Global state for Send Resources.
 *
 * The original scattered variables across the `main()` scope (`listSender`,
 * `listReceiver`, `listAccount`, `listAutoBuild`, `resourcesJson`, ...) and
 * called `setVar(...)` from everywhere. Here each group of data has exactly one
 * read path and one write path.
 *
 * localStorage KEYS ARE UNCHANGED from the old script so existing users do not
 * lose their queues when they update.
 */

import {
  ACCOUNT_LIST_KEY,
  accountStore,
  globalStore,
  type Store,
} from "@core/storage";
import { TaskQueue } from "@core/task-queue";
import { ERRORS } from "@core/messages/send-resources";
import type { AccountSummary, AutoBuildAccount, WineReceiver } from "./types";

/* ─────────────────── localStorage keys (unchanged) ─────────────────────── */

export const KEY = {
  /** Per account. Old code: `getVar("resource")`. */
  resource: "resource",
  listSender: "listSender",
  listReceiver: "listReceiver",
  /** Shared by all accounts. Old code: `getVar("listAccount", "[]", true)`. */
  listAccount: ACCOUNT_LIST_KEY,
  listAutoBuild: "listAutoBuild",
  /** Unified queue — NEW key, see `migrateLegacyQueues`. */
  globalTaskQueue: "ikaGlobalTaskQueue",
  /** Seconds a shipment takes, per route — see `recordRouteSeconds`. */
  routeTimes: "ikaRouteTimes",
  wineAtSea: "ikaWineAtSea",
  /** The queue as last agreed with the game's notepad — see `queue-note.ts`. */
  queueNoteBase: "ikaQueueNoteBase",
  /** When some tab's task runner started its task — see `markRunnerBusy`. */
  runnerBusy: "ikaRunnerBusy",
} as const;

/** Flat keys with no account prefix — the old code read/wrote `localStorage.x`. */
export const FLAG = {
  isAutoBuildStart: "isAutoBuildStart",
  isAutoReload: "isAutoReload",
  isSendResourceHidden: "isSendResourceHidden",
  reloadedMinute: "reloadedMinute",
  perShipCapacity: "ika_perShipCapacity",
  freighterCapacity: "ika_freighterCapacity",
} as const;

/** Label attached to Auto Wine shipments, used to group and clear them. */
export const AUTO_WINE_LABEL = "Auto Wine";

export function getFlag(key: string): string | null {
  return localStorage.getItem(key);
}

export function setFlag(key: string, value: string | boolean | number): void {
  localStorage.setItem(key, String(value));
}

export function isFlagTrue(key: string): boolean {
  return localStorage.getItem(key) === "true";
}

/* ────────────────────────────── Bootstrap ──────────────────────────────── */

export interface AppState {
  accountName: string;
  /** Account-scoped store. */
  account: Store;
  /** Store shared by every account on this server. */
  global: Store;
  /** Unified queue for shipments and building upgrades. */
  queue: TaskQueue;
}

let state: AppState | null = null;

/** Told whenever the shipment queue or the saved build list is written. */
let queueChangeListener: (() => void) | null = null;

/**
 * Be told about every write to the queue and to the build list, the two
 * things the game's notepad keeps a copy of. One listener; `null` removes it.
 */
export function setQueueChangeListener(listener: (() => void) | null): void {
  queueChangeListener = listener;
}

export function initState(accountName: string): AppState {
  const account = accountStore(accountName);
  state = {
    accountName,
    account,
    global: globalStore,
    // Account-scoped: the shipment queue always was per account, and town
    // indices only mean anything within one account.
    queue: new TaskQueue(account, KEY.globalTaskQueue, () =>
      queueChangeListener?.(),
    ),
  };
  return state;
}

export function getState(): AppState {
  if (!state) throw new Error(ERRORS.stateNotInitialised);
  return state;
}

/* ────────────────────── Auto Wine: senders / receivers ─────────────────── */

export function loadSenders(): string[] {
  return getState().account.getJSON<string[]>(KEY.listSender, []);
}

export function saveSenders(list: string[]): void {
  getState().account.setJSON(KEY.listSender, list);
}

export function loadReceivers(): WineReceiver[] {
  return getState().account.getJSON<WineReceiver[]>(KEY.listReceiver, []);
}

export function saveReceivers(list: WineReceiver[]): void {
  getState().account.setJSON(KEY.listReceiver, list);
}

/* ─────────────────────────── Shipment route times ──────────────────────── */

/** One route's key: source and destination city ids, which never shift. */
function routeKey(originCityId: string, destinationCityId: string): string {
  return `${originCityId}>${destinationCityId}`;
}

/**
 * Remember how long a shipment from one town to another takes, loading and
 * sailing together, as the shipment form showed it. The latest reading
 * wins. Keyed by city ids, not dropdown indexes: an index shifts when a town
 * is founded.
 */
export function recordRouteSeconds(
  originCityId: string,
  destinationCityId: string,
  seconds: number,
): void {
  const store = getState().account;
  const times = store.getJSON<Record<string, number>>(KEY.routeTimes, {});
  times[routeKey(originCityId, destinationCityId)] = seconds;
  store.setJSON(KEY.routeTimes, times);
}

/** The recorded time of a route, or `null` when none was seen yet. */
export function routeSeconds(
  originCityId: string,
  destinationCityId: string,
): number | null {
  const times = getState().account.getJSON<Record<string, number>>(
    KEY.routeTimes,
    {},
  );
  const seconds = times[routeKey(originCityId, destinationCityId)];
  return typeof seconds === "number" && seconds >= 0 ? seconds : null;
}

/** Wine this tool sent that has not landed yet. */
export interface WineAtSea {
  /** City id of the town it goes to. */
  toCityId: string;
  amount: number;
  /** Epoch ms it lands, from the route's time when it left. */
  arrivesAt: number;
}

function wineStillAtSea(now: number): WineAtSea[] {
  return getState()
    .account.getJSON<WineAtSea[]>(KEY.wineAtSea, [])
    .filter((entry) => entry.arrivesAt > now);
}

/**
 * Note a wine shipment that just sailed, so Auto Wine counts it until it
 * lands: the town's stock does not show it before then, and the next plan
 * sent that town its share again. What has landed is dropped here.
 */
export function recordWineAtSea(
  toCityId: string,
  amount: number,
  arrivesAt: number,
  now = Date.now(),
): void {
  const entries = wineStillAtSea(now);
  entries.push({ toCityId, amount, arrivesAt });
  getState().account.setJSON(KEY.wineAtSea, entries);
}

/**
 * Wine this tool sent to a town that has not landed yet. Shipments sent by
 * hand, or before this was recorded, are not known.
 */
export function wineAtSeaFor(toCityId: string, now = Date.now()): number {
  return wineStillAtSea(now)
    .filter((entry) => entry.toCityId === toCityId)
    .reduce((sum, entry) => sum + entry.amount, 0);
}

/* ───────────────────────── Multi-account summary ───────────────────────── */

export function loadAccounts(): AccountSummary[] {
  return getState().global.getJSON<AccountSummary[]>(KEY.listAccount, []);
}

export function saveAccounts(list: AccountSummary[]): void {
  getState().global.setJSON(KEY.listAccount, list);
}

/* ────────────────────────── Building upgrade config ────────────────────── */

export function loadAutoBuild(): AutoBuildAccount[] {
  return getState().global.getJSON<AutoBuildAccount[]>(KEY.listAutoBuild, []);
}

export function saveAutoBuild(list: AutoBuildAccount[]): void {
  getState().global.setJSON(KEY.listAutoBuild, list);
  queueChangeListener?.();
}

/* ─────────────────────────── Runner busy mark ──────────────────────────── */

/**
 * How long a busy mark counts. Longer than any task takes (the upgrade's
 * waits add up to well under a minute), so a mark left by a tab closed in
 * the middle of a task stops holding the other tabs back on its own.
 */
export const RUNNER_BUSY_MAX_AGE_MS = 2 * 60 * 1000;

/** Whether the mark in storage is this tab's own. */
let markedByThisTab = false;

/**
 * Mark the account as having a task runner on a task, or clear the mark.
 *
 * Kept in storage, which every tab of the game shares: a task opens a
 * building or a shipment form whose button carries the session token of
 * that moment, and a notepad save from ANY tab hands out a new one, so the
 * game refused the click. Only one tab runs the queue (`TabLock`), so one
 * mark per account is enough.
 */
export function markRunnerBusy(busy: boolean): void {
  const store = getState().account;
  if (busy) {
    store.setJSON(KEY.runnerBusy, { since: Date.now() });
  } else {
    store.remove(KEY.runnerBusy);
  }
  markedByThisTab = busy;
}

/** Whether some tab's task runner is on a task for this account now. */
export function isRunnerBusyInAnyTab(now = Date.now()): boolean {
  const mark = getState().account.getJSON<{ since?: unknown } | null>(
    KEY.runnerBusy,
    null,
  );
  const since = mark?.since;
  return typeof since === "number" && now - since < RUNNER_BUSY_MAX_AGE_MS;
}

/**
 * Clear the mark when this tab set it: the page is going away, perhaps in
 * the middle of a task (a town switch reloads it). Another tab's is left.
 */
export function clearOwnRunnerBusyMark(): void {
  if (markedByThisTab) markRunnerBusy(false);
}

/** Run one task with the account marked busy, the mark cleared after. */
export async function runWhileMarkedBusy<T>(
  work: () => Promise<T>,
): Promise<T> {
  markRunnerBusy(true);
  try {
    return await work();
  } finally {
    markRunnerBusy(false);
  }
}

/* ─────────────────────────────── Migration ─────────────────────────────── */

/** Legacy shape of `getVar("resource")`. */
interface LegacyResourceJson {
  isStart?: boolean;
  queue?: Array<{
    resource: string;
    amount: number | string;
    destination: string;
    origin: string;
  }>;
}

/**
 * Delete what older builds stored and nothing reads any more:
 *
 *  - `ikaQueueNoteMachine` (unprefixed): this computer's id for the notepad
 *    lease between two computers, read by nothing since that lease was
 *    taken out;
 *  - `ikaWindowOpen_<panel id>` (this account): whether the panel was left
 *    open, read by nothing since the panel is always open.
 *
 * Exact keys only — the panel's position sits next to the second under
 * `ikaWindow_<panel id>`. On every start, as a removal of what is gone does
 * nothing; another account's copy goes when that account loads.
 */
export function forgetUnreadKeys(panelWindowId: string): void {
  const { account, global } = getState();
  global.remove("ikaQueueNoteMachine");
  account.remove(`ikaWindowOpen_${panelWindowId}`);
}

/**
 * Move the old shipment queue into the unified queue.
 *
 * Runs once: afterwards the `queue` array in the legacy key is cleared but the
 * `isStart` flag is kept, since a user may roll back to the old JS build.
 * The building queue (`listAutoBuild`) is left alone — it stays the config
 * source for the UI and is only copied into the run queue on demand.
 */
export function migrateLegacyQueues(): number {
  const { account, queue } = getState();
  const legacy = account.getJSON<LegacyResourceJson>(KEY.resource, {});
  if (!legacy.queue || legacy.queue.length === 0) return 0;

  for (const item of legacy.queue) {
    queue.push({
      type: "sendResource",
      data: {
        origin: String(item.origin),
        destination: String(item.destination),
        resource: String(item.resource),
        amount: Number(item.amount),
      },
    });
  }
  const moved = legacy.queue.length;
  account.setJSON(KEY.resource, { isStart: legacy.isStart });
  return moved;
}

/** "Automation is on" flag — still stored inside the legacy `resource` key. */
export function isAutoStart(): boolean {
  return (
    getState().account.getJSON<LegacyResourceJson>(KEY.resource, {}).isStart ===
    true
  );
}

export function setAutoStart(value: boolean): void {
  const { account } = getState();
  const data = account.getJSON<LegacyResourceJson>(KEY.resource, {});
  data.isStart = value;
  account.setJSON(KEY.resource, data);
}
