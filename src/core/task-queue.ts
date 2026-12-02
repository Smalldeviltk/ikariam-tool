/**
 * The single task queue shared by every automated action.
 *
 * ── Problem being solved ────────────────────────────────────────────────────
 * The old script ran two independent loops against the same DOM:
 *   - `checkAndProcess`          — setInterval 1s, sending resources
 *   - `autoCheckFinishedAccount` — setInterval 10s, upgrading buildings
 * They drove the game UI concurrently. The consequence is visible in the old
 * code itself: with the upgrade popup open, a send would click the wrong thing,
 * fail, and still decrement the queue -> the order was silently lost. The old
 * patch was an `isAutoSendResourceRunning` flag checked at the top of
 * `checkAndProcessAutoBuild`, but it only guarded one direction: sending
 * blocked auto build, while auto build never blocked sending.
 *
 * ── Solution ────────────────────────────────────────────────────────────────
 * One queue, one runner, exactly one task touching the DOM at a time. Tasks are
 * persisted to localStorage so they survive a page reload, which is mandatory
 * because the script reloads the page periodically to keep the session alive.
 *
 * This module is a REDESIGN, not a mechanical port. The business logic inside
 * each handler still mirrors the original.
 */

import { reportBug } from "./bug-report";
import { errorMessage } from "./format";
import { logInfo, writeToConsole } from "./logger";
import type { Store } from "./storage";

/* ────────────────────────────── Task shapes ────────────────────────────── */

export interface SendResourceTaskData {
  /** Index of the source town in the town dropdown. */
  origin: string;
  /** Index of the destination town. */
  destination: string;
  /** `wood` | `wine` | `marble` | `glass` | `sulfur`. */
  resource: string;
  /** Amount STILL to send. Decreases after every shipment. */
  amount: number;
  /**
   * Amount to keep at the source town.
   * Auto Wine uses this so a run never drains the sending town dry.
   */
  reserve?: number;
  /** Tag shown in the log, e.g. `"Auto Wine"`. Also used to group tasks. */
  label?: string;
  /**
   * The order's id in the game's notepad, shared with every computer that
   * syncs this account's queue (`send-resources/queue-note.ts`). Absent until
   * the order is first synced.
   */
  noteId?: string;
}

export interface UpgradeBuildingTaskData {
  townName: string;
  positionId: string;
  buildingName: string;
}

/**
 * Sending wine has no dedicated task type: it is just `sendResource` with
 * `resource: "wine"` plus a `reserve`. The original carried two nearly
 * identical code paths (`sendResources`/`enterValue` and
 * `sendWine`/`enterValueWine`); merging them removes the duplicate so every
 * fix only has to be made once.
 */
export type Task =
  | { id: string; type: "sendResource"; data: SendResourceTaskData }
  | { id: string; type: "upgradeBuilding"; data: UpgradeBuildingTaskData };

export type TaskType = Task["type"];

/**
 * `Omit` over a union collapses to the shared keys, which would break the link
 * between `type` and `data` and let `{type: "sendResource", data: <building>}`
 * type-check. Distributing over the union preserves the correlation.
 */
type DistributiveOmit<T, K extends keyof any> = T extends unknown
  ? Omit<T, K>
  : never;

/** A task as supplied by callers: same shape as `Task` but `id` is optional. */
export type NewTask = DistributiveOmit<Task, "id"> & { id?: string };

/**
 * Outcome of one handler run; decides what happens to the task.
 *
 * The distinction between `retry` and `defer` matters. `retry` is for blockers
 * that stop every task OF THIS TYPE (no idle ships at all for a shipment) —
 * the task holds its place among its own type, because rotating them would
 * only burn navigations, while tasks of another type queued behind it still
 * run (see `TaskRunner.nextTask`). `defer` is for blockers specific to THIS
 * task (this town is already building, has no port, is out of action points)
 * where other queued tasks could still succeed.
 *
 * The block a `retry` sets lives in memory, so a page load clears it. A
 * handler that has already switched town (which reloads the page) must not
 * answer `retry`: the next task's own switch reloads again, and the blocked
 * task runs first on the new page and switches back.
 *
 * Getting that wrong causes head-of-line blocking: the original moved on to the
 * next town when one was mid-construction, and a plain `retry` here would instead
 * stall every other town's upgrade until that build finished — possibly hours.
 */
export type TaskResult =
  /** Fully complete — drop from the queue. */
  | { status: "done" }
  /** Partial progress (e.g. ships filled but the amount is not covered yet). */
  | { status: "progress"; task: Task }
  /**
   * Blocked for every task of this type — keep its place, run other types
   * meanwhile, and retry once nothing else can run.
   */
  | { status: "retry"; reason?: string }
  /** Blocked for this task only — move to the back so others can run. */
  | { status: "defer"; reason?: string }
  /** Unrecoverable — drop from the queue and log. */
  | { status: "failed"; reason: string };

export type TaskHandler<T extends Task = Task> = (
  task: T,
) => Promise<TaskResult>;

/* ─────────────────────────── Persistent queue ──────────────────────────── */

let idCounter = 0;

/** Session-stable id. Global uniqueness is not required. */
export function makeTaskId(type: TaskType): string {
  idCounter += 1;
  return `${type}-${Date.now().toString(36)}-${idCounter}`;
}

export class TaskQueue {
  constructor(
    private readonly store: Store,
    /**
     * Storage key, required on purpose: the data export classifies the real
     * one (`ikaGlobalTaskQueue`), and a default would write somewhere it
     * never looks.
     */
    private readonly key: string,
    /** Called after every write, e.g. to copy the queue to the notepad. */
    private readonly onChange?: () => void,
  ) {}

  list(): Task[] {
    return this.store.getJSON<Task[]>(this.key, []);
  }

  private write(tasks: Task[]): void {
    this.store.setJSON(this.key, tasks);
    this.onChange?.();
  }

  get length(): number {
    return this.list().length;
  }

  head(): Task | undefined {
    return this.list()[0];
  }

  /** Tasks of one type only — used to render each feature's own table. */
  listOfType<T extends TaskType>(type: T): Extract<Task, { type: T }>[] {
    return this.list().filter((t) => t.type === type) as Extract<
      Task,
      { type: T }
    >[];
  }

  push(task: NewTask): Task {
    const full = { ...task, id: task.id ?? makeTaskId(task.type) } as Task;
    const tasks = this.list();
    tasks.push(full);
    this.write(tasks);
    return full;
  }

  /**
   * Replace a task by id.
   *
   * Deliberately id-based rather than positional: the user can delete queue
   * entries from the settings dialog while a task is running, so "the task at
   * index 0" may no longer be the task that just finished.
   */
  replaceById(id: string, task: Task): void {
    const tasks = this.list();
    const index = tasks.findIndex((t) => t.id === id);
    if (index < 0) return;
    tasks[index] = task;
    this.write(tasks);
  }

  removeById(id: string): void {
    this.write(this.list().filter((t) => t.id !== id));
  }

  /** Move a task to the back of the queue, preserving everything else's order. */
  moveToBack(id: string): void {
    const tasks = this.list();
    const index = tasks.findIndex((t) => t.id === id);
    if (index < 0) return;
    const [task] = tasks.splice(index, 1);
    tasks.push(task);
    this.write(tasks);
  }

  /**
   * Swap a task with its neighbour one place up or down.
   *
   * With `withinType`, the neighbour is the nearest task of that type and
   * tasks of other types in between keep their places: a feature's own table
   * shows only its own tasks, so one step there is one of its rows.
   *
   * Does nothing when the task is already first or last.
   */
  moveOneStep(
    id: string,
    direction: "up" | "down",
    withinType?: TaskType,
  ): void {
    const tasks = this.list();
    const index = tasks.findIndex((t) => t.id === id);
    if (index < 0) return;
    const step = direction === "up" ? -1 : 1;
    let neighbour = index + step;
    while (
      withinType &&
      neighbour >= 0 &&
      neighbour < tasks.length &&
      tasks[neighbour].type !== withinType
    ) {
      neighbour += step;
    }
    if (neighbour < 0 || neighbour >= tasks.length) return;
    [tasks[index], tasks[neighbour]] = [tasks[neighbour], tasks[index]];
    this.write(tasks);
  }

  removeType(type: TaskType): void {
    this.write(this.list().filter((t) => t.type !== type));
  }

  /** Drop every `sendResource` task carrying the given label. */
  removeByLabel(label: string): void {
    this.write(
      this.list().filter(
        (t) => !(t.type === "sendResource" && t.data.label === label),
      ),
    );
  }

  clear(): void {
    this.write([]);
  }

  /** Replace the whole queue, e.g. with the copy merged from the notepad. */
  replaceAll(tasks: Task[]): void {
    this.write(tasks);
  }
}

/* ─────────────────────────── Cross-tab lock ─────────────────────────────── */

/**
 * One tab at a time per account drives the queue.
 *
 * The queue is in localStorage, which every tab of the game's origin shares,
 * while the runner's `busy` flag is per page. Two tabs of one account would
 * each run the same head task — two town switches fighting over the same
 * account, or the same shipment sent twice.
 *
 * Built on the Web Locks API, as IkaEasy V4 does (`js/helper/syncLock.js`):
 * the browser grants the lock to one page at a time and takes it back by
 * itself when that page closes or reloads, so a crashed or reloading tab can
 * never leave it stuck. A tab that asks while another holds it waits in the
 * browser's queue and gets it as soon as it is free.
 *
 * Where the API is missing, `acquire` grants at once — no protection, but the
 * runner works exactly as it did before the lock existed.
 */
export class TabLock {
  private requested = false;
  private held = false;
  private releaseHeld: (() => void) | null = null;
  private abortWait: AbortController | null = null;

  constructor(
    private readonly name: string,
    /** Injected for tests; the page's own `navigator.locks` by default. */
    private readonly locks: LockManager | null = navigator.locks ?? null,
    /** Called with `true` when the lock is granted, `false` when given up. */
    private readonly onChange?: (held: boolean) => void,
  ) {}

  get isHeld(): boolean {
    return this.held;
  }

  /** Ask for the lock. Does nothing if already held or already asked for. */
  acquire(): void {
    if (this.requested) return;
    this.requested = true;
    if (!this.locks) {
      this.held = true;
      return;
    }

    const abort = new AbortController();
    this.abortWait = abort;
    this.locks
      .request(this.name, { signal: abort.signal }, () => {
        // Released between the grant and this callback: hand it straight back.
        if (abort.signal.aborted) return;
        this.abortWait = null;
        this.held = true;
        this.onChange?.(true);
        // Held for as long as this promise is pending.
        return new Promise<void>((resolve) => {
          this.releaseHeld = resolve;
        });
      })
      .catch((error: unknown) => {
        // An abort while still waiting rejects the request — `release` aborts
        // too — and nothing is to be done.
        if (abort.signal.aborted) return;
        // Anything else (the browser refusing the lock API) left the runner
        // waiting for a grant that never came, with no word anywhere. Record
        // it and run as a browser without Web Locks does: granted at once,
        // without the cross-tab protection.
        writeToConsole("error", error);
        reportBug("manual", error, { where: "tab lock", lock: this.name });
        this.abortWait = null;
        this.held = true;
        this.onChange?.(true);
      });
  }

  /** Give the lock back, or stop waiting for it. */
  release(): void {
    if (!this.requested) return;
    this.requested = false;
    this.abortWait?.abort();
    this.abortWait = null;
    const wasHeld = this.held;
    this.held = false;
    this.releaseHeld?.();
    this.releaseHeld = null;
    if (wasHeld && this.locks) this.onChange?.(false);
  }
}

/* ─────────────────────────────── Runner ─────────────────────────────────── */

/**
 * Consecutive throws before a task is given up on.
 *
 * High enough that a slow page render never reaches it — the DOM waits inside
 * the handlers time out at `DEFAULT_TIMEOUT_MS` (15 s, `core/async.ts`) each,
 * so five in a row is over a minute of the same failure.
 */
const DEFAULT_MAX_ERRORS = 5;

/** Results the stored queue could not take, by task id, with the task's type. */
type UnrecordedResults = Record<string, { type: TaskType; result: TaskResult }>;

/** Queue poll interval when none is given; the original's send loop used 1 s. */
const DEFAULT_INTERVAL_MS = 1000;

/** Pause after every queued task has deferred in a row, when none is given. */
const DEFAULT_DEFER_COOLDOWN_MS = 60_000;

export interface TaskRunnerOptions {
  /** Queue poll interval in ms. The original used 1000 for sending. */
  intervalMs?: number;
  /**
   * Whether this page may drive the queue at all — `false` while another tab
   * of the same account holds the `TabLock`.
   *
   * Checked before anything else, the drain included: the queue lives in
   * localStorage, so a waiting tab sees the driving tab's queue empty out and
   * would otherwise run `onDrain` (and reload) for a run it took no part in.
   */
  canRun?: () => boolean;
  /**
   * Whether tasks of this type may run now.
   *
   * Shipments and upgrades share this runner, but each has its own switch;
   * a task of a type that is switched off stays queued, in its place, and is
   * passed over. A queue holding only such tasks counts as drained.
   */
  allowsType?: (type: TaskType) => boolean;
  /**
   * Whether the UI is idle (no popup, not loading).
   * Returning `false` makes the runner skip this tick without consuming a task.
   */
  isUiReady?: () => boolean;
  /** Called when the queue empties. The original used this to stop the timer. */
  onDrain?: () => void;
  /**
   * Called when a task is dropped without being done: it returned `failed`,
   * or threw `maxConsecutiveErrors` times in a row. The player's order is
   * gone at that point, which is worth telling them.
   */
  onTaskDropped?: (task: Task, reason: string) => void;
  /**
   * Called when a task's handler finished but its result could not be written
   * to the stored queue (storage full). The runner has stopped by then, and
   * stays stopped until the page reloads.
   */
  onResultNotRecorded?: (task: Task, error: unknown) => void;
  /**
   * `sessionStorage` key where such a result is kept for this tab's next
   * page, which applies it instead of running the task again.
   *
   * Needed because the stop is in memory and a shipment's click reloads the
   * page: the task was still in the stored queue there, the new page started
   * the runner again, and with the storage still full the same cargo could
   * be sent on every load. `sessionStorage` is not where the queue lives (a
   * quota of its own in Chrome); if it is full too, nothing is kept and the
   * next page behaves as it did before. Per account, as a tab's session
   * outlives a switch of account. Without a key nothing is kept.
   */
  unrecordedResultsKey?: string;
  /**
   * How many times one task may throw in a row before it is given up on.
   *
   * A throw keeps the task (see the catch in `tick`), which is right for a DOM
   * that is merely not ready yet and wrong for one that is never going to be.
   * With no cap the two are indistinguishable and the second case becomes an
   * endless loop: a stale selector had the shipment handler open the game's
   * trading-port panel, wait 15s for a destination list that no longer exists,
   * throw, and do it again a second later — visible to the player as the panel
   * opening and closing by itself, forever, with a bug record filed each lap.
   */
  maxConsecutiveErrors?: number;
  /**
   * How long to pause after every queued task has deferred in a row.
   *
   * Without this the runner would rotate the whole queue once per tick, and each
   * rotation costs a real town navigation. When every town is mid-construction
   * there is nothing to gain from checking again a second later.
   */
  deferCooldownMs?: number;
}

export class TaskRunner {
  private readonly handlers = new Map<TaskType, TaskHandler>();
  private timer: number | null = null;
  /**
   * The core guarantee of the whole design: one task touching the DOM at a
   * time. Deliberately in memory rather than localStorage — a reload must reset
   * it, otherwise one mid-task crash would wedge the queue permanently.
   */
  private busy = false;
  private drained = false;
  /** Consecutive `defer` results, used to detect "nothing is runnable". */
  private deferStreak = 0;
  /**
   * Consecutive throws per task id.
   *
   * In memory for the same reason as `busy`: a reload is the player's way out
   * of a wedged queue, and a count that survived one would keep punishing a
   * task whose real problem was fixed by the reload.
   */
  private readonly errorStreaks = new Map<string, number>();
  /** Epoch ms before which ticks are skipped, set when the whole queue defers. */
  private pausedUntil = 0;
  /**
   * Task types whose last run returned `retry`, skipped while a task of
   * another type can run.
   *
   * Shipments and upgrades share this runner, and a shipment waiting for the
   * fleet to come home used to hold the head of the queue: every upgrade
   * behind it waited too, although an upgrade needs no ships. In memory like
   * `busy`: a reload starts from the head again.
   */
  private readonly blockedTypes = new Set<TaskType>();
  /** Id of the task whose handler is running, while `busy`. */
  private runningTaskId: string | null = null;
  /**
   * Set once a task's result could not be written to the stored queue
   * (storage full): the task still sits in it as if never run, and a shipment
   * that sailed would be sent again. The runner stops and refuses to start or
   * tick again until the page reloads, whatever the timers' switches say. In
   * memory, since writing is exactly what failed.
   */
  private halted = false;

  constructor(
    private readonly queue: TaskQueue,
    private readonly options: TaskRunnerOptions = {},
  ) {}

  register<T extends TaskType>(
    type: T,
    handler: TaskHandler<Extract<Task, { type: T }>>,
  ): this {
    this.handlers.set(type, handler as TaskHandler);
    return this;
  }

  get isRunning(): boolean {
    return this.timer !== null;
  }

  get isBusy(): boolean {
    return this.busy;
  }

  /** Stopped for good on this page: a task's result could not be recorded. */
  get isHalted(): boolean {
    return this.halted;
  }

  /**
   * The task this runner is working on; between ticks, the one the next tick
   * would pick. `null` while it is stopped and idle, or has nothing it may run.
   *
   * What the queue view's ▶ and the panel's status line show. They used to
   * take the head of the queue, which since a `retry` blocks only its own
   * type (and `allowsType` passes over a switched-off type) is often not the
   * task running: a shipment waiting for ships stayed marked while the
   * upgrades behind it ran.
   */
  get currentTaskId(): string | null {
    if (this.runningTaskId !== null) return this.runningTaskId;
    if (this.timer === null) return null;
    const tasks = this.allowedTasks();
    const next =
      tasks.find((task) => !this.blockedTypes.has(task.type)) ?? tasks[0];
    return next?.id ?? null;
  }

  start(): void {
    if (this.timer !== null || this.halted) return;
    this.drained = false;
    // A rest left from before a stop must not hold back a fresh start: the
    // player pressed Start to run the queue now, not after the cooldown.
    this.pausedUntil = 0;
    this.timer = window.setInterval(
      () => void this.tick(),
      this.options.intervalMs ?? DEFAULT_INTERVAL_MS,
    );
  }

  stop(): void {
    if (this.timer === null) return;
    window.clearInterval(this.timer);
    this.timer = null;
  }

  /** Run exactly one tick, bypassing the timer. */
  async runOnce(): Promise<void> {
    await this.tick();
  }

  /** Queued tasks of the types `allowsType` lets run, in queue order. */
  private allowedTasks(): Task[] {
    const { allowsType } = this.options;
    const tasks = this.queue.list();
    return allowsType ? tasks.filter((task) => allowsType(task.type)) : tasks;
  }

  /**
   * The task to run this tick: the first allowed one whose type is not
   * blocked by a `retry`. When every allowed type is blocked, the blocks are
   * forgotten and the first allowed task runs, so a blocker that has cleared
   * (the fleet is back) is noticed on the next tick, as before any type was
   * skipped.
   */
  private nextTask(): Task | undefined {
    const tasks = this.allowedTasks();
    const runnable = tasks.find((task) => !this.blockedTypes.has(task.type));
    if (runnable) return runnable;
    this.blockedTypes.clear();
    return tasks[0];
  }

  private async tick(): Promise<void> {
    // Not even the drain: its reload would bring back a task whose result
    // could not be recorded, and run it again.
    if (this.halted) return;
    if (this.busy) return;
    if (this.options.canRun && !this.options.canRun()) return;
    if (Date.now() < this.pausedUntil) return;

    const task = this.nextTask();
    if (!task) {
      if (!this.drained) {
        this.drained = true;
        this.deferStreak = 0;
        this.options.onDrain?.();
      }
      return;
    }
    this.drained = false;

    // What an earlier page of this tab could not record is applied, not run
    // again — before the UI check: the game's page is not needed for it.
    if (this.applyKeptResult(task)) return;

    if (this.options.isUiReady && !this.options.isUiReady()) return;

    const handler = this.handlers.get(task.type);
    if (!handler) {
      const reason = `No handler registered for task "${task.type}"`;
      logInfo(`${reason}, dropping it`);
      try {
        this.queue.removeById(task.id);
      } catch (e) {
        this.haltOnUnrecordedResult(task, { status: "failed", reason }, e);
      }
      return;
    }

    this.busy = true;
    this.runningTaskId = task.id;
    try {
      let result: TaskResult;
      try {
        result = await handler(task);
      } catch (e) {
        // A thrown handler does NOT drop the task: most throws here are the DOM
        // not being ready yet, and the next tick will succeed. A genuinely broken
        // task must return `failed` explicitly.
        const message = errorMessage(e);
        logInfo(`Error while running task ${task.type}: ${message}`);
        reportBug("task-error", e, {
          taskType: task.type,
          taskData: task.data,
        });
        // Never a bare `console.error`: on the game's page it is not a
        // function, and throwing here skipped the streak count below.
        writeToConsole("error", e);

        // ...but "the next tick will succeed" has to stop being assumed at some
        // point. A task that has thrown this many times in a row is not waiting
        // on the DOM, it is broken, and every further lap repeats whatever the
        // handler did before it threw — which for a shipment means driving the
        // game's UI. Drop it, the same way an explicit `failed` is dropped.
        const streak = (this.errorStreaks.get(task.id) ?? 0) + 1;
        const limit = this.options.maxConsecutiveErrors ?? DEFAULT_MAX_ERRORS;
        if (streak >= limit) {
          logInfo(
            `Task ${task.type} threw ${streak} times in a row, giving up on it: ${message}`,
          );
          // The drop is a result too: with the storage full the removal
          // threw out of here after the count was reset, so the task stayed
          // and ran five more times, for ever.
          try {
            this.queue.removeById(task.id);
          } catch (removeError) {
            this.haltOnUnrecordedResult(
              task,
              { status: "failed", reason: message },
              removeError,
            );
            return;
          }
          this.errorStreaks.delete(task.id);
          this.options.onTaskDropped?.(task, message);
        } else {
          this.errorStreaks.set(task.id, streak);
        }
        return;
      }
      // Recording the result is kept out of the handler's try: a write that
      // failed there (storage full) was taken for a throw by the handler, the
      // task stayed in the stored queue, and a shipment that had sailed was
      // sent again on the next tick, up to the throw limit.
      try {
        this.recordResult(task, result);
      } catch (e) {
        this.haltOnUnrecordedResult(task, result, e);
      }
    } finally {
      this.busy = false;
      this.runningTaskId = null;
    }
  }

  /** Apply a handler's result to the stored queue and the runner's state. */
  private recordResult(task: Task, result: TaskResult): void {
    if (result.status !== "defer") this.deferStreak = 0;
    // It returned rather than threw, so whatever was wrong before is over.
    this.errorStreaks.delete(task.id);
    if (result.status === "retry") this.blockedTypes.add(task.type);
    else this.blockedTypes.delete(task.type);

    switch (result.status) {
      case "done":
        this.queue.removeById(task.id);
        break;
      case "progress":
        this.queue.replaceById(task.id, result.task);
        break;
      case "retry":
        // Leave the task in place. Its type is skipped while another type
        // can run, then it is tried again.
        break;
      case "defer": {
        this.queue.moveToBack(task.id);
        this.deferStreak += 1;
        // A full lap with nothing runnable: back off instead of spinning.
        // Tasks passed over by `allowsType` take no part in the lap.
        if (this.deferStreak >= this.allowedTasks().length) {
          const cooldown =
            this.options.deferCooldownMs ?? DEFAULT_DEFER_COOLDOWN_MS;
          this.pausedUntil = Date.now() + cooldown;
          this.deferStreak = 0;
          logInfo(
            `Nothing in the queue can run right now (${result.reason ?? "deferred"}); ` +
              `pausing for ${Math.round(cooldown / 1000)}s`,
          );
        }
        break;
      }
      case "failed":
        logInfo(`Task ${task.type} failed: ${result.reason}`);
        // A dropped task is silent data loss from the user's point of view,
        // so it is worth a bug record even though nothing threw.
        reportBug("task-failed", new Error(result.reason), {
          taskType: task.type,
          taskData: task.data,
        });
        this.queue.removeById(task.id);
        this.options.onTaskDropped?.(task, result.reason);
        break;
    }
  }

  /**
   * A result that could not be written to the stored queue. A deferred task
   * did nothing to the game, so a failed move to the back is let go. Anything
   * else may have acted on the game already, so the runner stops for good on
   * this page — not even its drain, which reloads the page, where the task
   * would run again. Nothing here writes to the queue's storage: that is
   * what failed (`reportBug` guards its own write). The result is kept in
   * `sessionStorage` for the next page instead (`unrecordedResultsKey`).
   */
  private haltOnUnrecordedResult(
    task: Task,
    result: TaskResult,
    error: unknown,
  ): void {
    writeToConsole("error", error);
    if (result.status === "defer" || result.status === "retry") return;
    this.halted = true;
    this.stop();
    this.keepResult(task, result);
    reportBug("manual", error, {
      where: "task result not recorded",
      taskType: task.type,
      taskData: task.data,
      result: result.status,
    });
    this.options.onResultNotRecorded?.(task, error);
  }

  /**
   * Apply the result an earlier page kept for this task, if there is one.
   * True when there was: the task is not run on this tick either way.
   */
  private applyKeptResult(task: Task): boolean {
    const kept = this.readKeptResults();
    const entry = kept[task.id];
    // The type too: a kept result is never applied to another task.
    if (!entry || entry.type !== task.type) return false;
    try {
      this.recordResult(task, entry.result);
    } catch (e) {
      // Still full: stopped again, and the result stays kept.
      this.haltOnUnrecordedResult(task, entry.result, e);
      return true;
    }
    // Forgotten once applied: a kept `progress` keeps the task's id, and
    // would otherwise be applied again over the rest of the order.
    delete kept[task.id];
    this.writeKeptResults(kept);
    logInfo(
      `Recorded what the last page could not: ${task.type} ${entry.result.status}`,
    );
    return true;
  }

  private keepResult(task: Task, result: TaskResult): void {
    const kept = this.readKeptResults();
    kept[task.id] = { type: task.type, result };
    this.writeKeptResults(kept);
  }

  private readKeptResults(): UnrecordedResults {
    const key = this.options.unrecordedResultsKey;
    if (!key) return {};
    try {
      const parsed: unknown = JSON.parse(sessionStorage.getItem(key) ?? "{}");
      return parsed && typeof parsed === "object"
        ? (parsed as UnrecordedResults)
        : {};
    } catch {
      return {};
    }
  }

  private writeKeptResults(kept: UnrecordedResults): void {
    const key = this.options.unrecordedResultsKey;
    if (!key) return;
    try {
      if (Object.keys(kept).length === 0) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, JSON.stringify(kept));
    } catch (e) {
      // Full too: nothing is kept, and the next page runs the task as before.
      writeToConsole("error", e);
    }
  }
}
