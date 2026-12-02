import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  TabLock,
  TaskQueue,
  TaskRunner,
  type NewTask,
  type Task,
  type TaskResult,
} from "./task-queue";
import type { Store } from "./storage";

// Silence the logger, but keep its other exports (its storage key is read by
// the data export).
vi.mock("./logger", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./logger")>()),
  logInfo: () => {},
  clearLog: () => {},
  initLogger: () => {},
}));

/** In-memory `Store`, so the queue can be tested without a DOM. */
function memoryStore(): Store {
  const data = new Map<string, string>();
  function get(key: string): string | null;
  function get(key: string, fallback: string): string;
  function get(key: string, fallback?: string): string | null {
    const raw = data.get(key);
    if (raw === undefined) return fallback ?? null;
    return raw;
  }
  return {
    get,
    set: (k, v) => void data.set(k, v),
    remove: (k) => void data.delete(k),
    getJSON: <T>(k: string, fallback: T): T => {
      const raw = data.get(k);
      return raw === undefined ? fallback : (JSON.parse(raw) as T);
    },
    setJSON: (k, v) => void data.set(k, JSON.stringify(v)),
  };
}

const ship = (destination: string, amount = 100, label?: string): NewTask => ({
  type: "sendResource",
  data: { origin: "0", destination, resource: "wood", amount, label },
});

/** The shipment amount of a task, or `undefined` for any other kind. */
function amountOf(task: Task | undefined): number | undefined {
  return task?.type === "sendResource" ? task.data.amount : undefined;
}

/** A copy of a shipment with a different amount. */
function withAmount(task: Task, amount: number): Task {
  if (task.type !== "sendResource") throw new Error("not a shipment");
  return { ...task, data: { ...task.data, amount } };
}

const build = (townName: string): NewTask => ({
  type: "upgradeBuilding",
  data: { townName, positionId: "p1", buildingName: "Warehouse 2" },
});

/**
 * A Web Locks manager shared by every "tab" given it, as the browser's is
 * shared by every page of one origin: one holder per name, the others queued
 * in order, and an abort taking a waiter out of the queue.
 */
function fakeLockManager(): LockManager {
  const held = new Set<string>();
  const waiting = new Map<string, Array<() => void>>();

  function request(
    name: string,
    optionsOrCallback: LockOptions | LockGrantedCallback<unknown>,
    maybeCallback?: LockGrantedCallback<unknown>,
  ): Promise<unknown> {
    const options =
      typeof optionsOrCallback === "function" ? {} : optionsOrCallback;
    const callback =
      typeof optionsOrCallback === "function"
        ? optionsOrCallback
        : maybeCallback!;
    return new Promise((resolve, reject) => {
      const grant = () => {
        held.add(name);
        Promise.resolve()
          .then(() => callback({ name, mode: "exclusive" } as Lock))
          .then(resolve, reject)
          .finally(() => {
            held.delete(name);
            waiting.get(name)?.shift()?.();
          });
      };
      if (!held.has(name)) {
        grant();
        return;
      }
      const queue = waiting.get(name) ?? [];
      waiting.set(name, queue);
      queue.push(grant);
      options.signal?.addEventListener("abort", () => {
        const index = queue.indexOf(grant);
        if (index < 0) return;
        queue.splice(index, 1);
        reject(new DOMException("Aborted", "AbortError"));
      });
    });
  }

  return {
    request,
    query: async () => ({ held: [], pending: [] }),
  } as unknown as LockManager;
}

/** Let the lock manager's promise chains settle. */
async function settle(): Promise<void> {
  for (let i = 0; i < 10; i++) await Promise.resolve();
}

describe("TabLock", () => {
  it("grants the lock to one tab at a time, then to the one waiting", async () => {
    const locks = fakeLockManager();
    const first = new TabLock("ika-task-runner:tester", locks);
    const second = new TabLock("ika-task-runner:tester", locks);

    first.acquire();
    second.acquire();
    await settle();
    expect(first.isHeld).toBe(true);
    expect(second.isHeld).toBe(false);

    first.release();
    await settle();
    expect(first.isHeld).toBe(false);
    expect(second.isHeld).toBe(true);
  });

  it("a tab that stops waiting is never granted the lock", async () => {
    const locks = fakeLockManager();
    const first = new TabLock("ika-task-runner:tester", locks);
    const second = new TabLock("ika-task-runner:tester", locks);
    const third = new TabLock("ika-task-runner:tester", locks);

    first.acquire();
    second.acquire();
    third.acquire();
    await settle();
    second.release();
    first.release();
    await settle();

    expect(second.isHeld).toBe(false);
    expect(third.isHeld).toBe(true);
  });

  it("does not stand in the way of another account", async () => {
    const locks = fakeLockManager();
    const one = new TabLock("ika-task-runner:tester", locks);
    const other = new TabLock("ika-task-runner:SClone1", locks);

    one.acquire();
    other.acquire();
    await settle();

    expect(one.isHeld).toBe(true);
    expect(other.isHeld).toBe(true);
  });

  it("reports each grant and each release", async () => {
    const onChange = vi.fn();
    const lock = new TabLock(
      "ika-task-runner:tester",
      fakeLockManager(),
      onChange,
    );

    lock.acquire();
    await settle();
    lock.release();

    expect(onChange.mock.calls).toEqual([[true], [false]]);
  });

  it("grants at once where the browser has no Web Locks", () => {
    const lock = new TabLock("ika-task-runner:tester", null);
    lock.acquire();
    expect(lock.isHeld).toBe(true);
  });

  it(
    "REGRESSION: grants the lock as if there were no Web Locks when the " +
      "browser refuses the request - the refusal was swallowed with the " +
      "aborts, and the runner waited for ever",
    async () => {
      const refusing = {
        request: () =>
          Promise.reject(new DOMException("refused", "SecurityError")),
        query: async () => ({ held: [], pending: [] }),
      } as unknown as LockManager;
      const onChange = vi.fn();
      const lock = new TabLock("ika-task-runner:tester", refusing, onChange);

      lock.acquire();
      await settle();

      expect(lock.isHeld).toBe(true);
      expect(onChange).toHaveBeenCalledWith(true);
    },
  );

  it("a refusal that comes after the tab stopped waiting grants nothing", async () => {
    let refuse: (error: unknown) => void = () => {};
    const refusing = {
      request: () =>
        new Promise((_resolve, reject) => {
          refuse = reject;
        }),
      query: async () => ({ held: [], pending: [] }),
    } as unknown as LockManager;
    const lock = new TabLock("ika-task-runner:tester", refusing);

    lock.acquire();
    lock.release();
    refuse(new DOMException("refused", "SecurityError"));
    await settle();

    expect(lock.isHeld).toBe(false);
  });
});

describe("TaskQueue", () => {
  let queue: TaskQueue;
  beforeEach(() => {
    queue = new TaskQueue(memoryStore(), "q");
  });

  it("assigns unique ids and preserves insertion order", () => {
    const a = queue.push(ship("1"));
    const b = queue.push(ship("2"));
    expect(a.id).not.toBe(b.id);
    expect(queue.list().map((t) => t.id)).toEqual([a.id, b.id]);
    expect(queue.head()?.id).toBe(a.id);
  });

  it("persists through a fresh instance over the same store", () => {
    const store = memoryStore();
    new TaskQueue(store, "q").push(ship("1"));
    expect(new TaskQueue(store, "q").length).toBe(1);
  });

  it("removes by id, not by position", () => {
    const a = queue.push(ship("1"));
    const b = queue.push(ship("2"));
    queue.removeById(a.id);
    expect(queue.list().map((t) => t.id)).toEqual([b.id]);
  });

  it("replaceById leaves the task in place", () => {
    const a = queue.push(ship("1", 100));
    const b = queue.push(ship("2", 100));
    queue.replaceById(a.id, withAmount(a, 40));
    const list = queue.list();
    expect(list[0].id).toBe(a.id);
    expect(amountOf(list[0])).toBe(40);
    expect(list[1].id).toBe(b.id);
  });

  it("moveToBack rotates one task without disturbing the rest", () => {
    const a = queue.push(ship("1"));
    const b = queue.push(ship("2"));
    const c = queue.push(ship("3"));
    queue.moveToBack(a.id);
    expect(queue.list().map((t) => t.id)).toEqual([b.id, c.id, a.id]);
  });

  it("moveOneStep swaps a task with its neighbour, one place only", () => {
    const a = queue.push(ship("1"));
    const b = queue.push(ship("2"));
    const c = queue.push(ship("3"));

    queue.moveOneStep(a.id, "down");
    expect(queue.list().map((t) => t.id)).toEqual([b.id, a.id, c.id]);

    queue.moveOneStep(c.id, "up");
    expect(queue.list().map((t) => t.id)).toEqual([b.id, c.id, a.id]);
  });

  it("moveOneStep leaves the first task first and the last task last", () => {
    const a = queue.push(ship("1"));
    const b = queue.push(ship("2"));

    queue.moveOneStep(a.id, "up");
    queue.moveOneStep(b.id, "down");
    queue.moveOneStep("nope", "down");

    expect(queue.list().map((t) => t.id)).toEqual([a.id, b.id]);
  });

  it("moveOneStep within a type steps over other types, which stay put", () => {
    const a = queue.push(ship("1"));
    const upgrade = queue.push(build("Athens"));
    const b = queue.push(ship("2"));

    queue.moveOneStep(a.id, "down", "sendResource");
    expect(queue.list().map((t) => t.id)).toEqual([b.id, upgrade.id, a.id]);

    // No shipment above b: nothing moves, the upgrade included.
    queue.moveOneStep(b.id, "up", "sendResource");
    expect(queue.list().map((t) => t.id)).toEqual([b.id, upgrade.id, a.id]);
  });

  it("removeByLabel only drops labelled shipments", () => {
    queue.push(ship("1", 10, "Auto Wine"));
    const manual = queue.push(ship("2", 10));
    queue.push(ship("3", 10, "Auto Wine"));
    queue.removeByLabel("Auto Wine");
    expect(queue.list().map((t) => t.id)).toEqual([manual.id]);
  });

  it("removeByLabel never touches upgrade tasks", () => {
    const upgrade = queue.push(build("Athens"));
    queue.push(ship("1", 10, "Auto Wine"));
    queue.removeByLabel("Auto Wine");
    expect(queue.list().map((t) => t.id)).toEqual([upgrade.id]);
  });

  it("listOfType filters by discriminant", () => {
    queue.push(ship("1"));
    queue.push(build("Athens"));
    expect(queue.listOfType("sendResource")).toHaveLength(1);
    expect(queue.listOfType("upgradeBuilding")).toHaveLength(1);
  });

  it("ignores removal and replacement of unknown ids", () => {
    queue.push(ship("1"));
    queue.removeById("nope");
    queue.moveToBack("nope");
    expect(queue.length).toBe(1);
  });
});

describe("TaskRunner", () => {
  let queue: TaskQueue;
  beforeEach(() => {
    vi.useFakeTimers();
    queue = new TaskQueue(memoryStore(), "q");
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  /** Advance the interval and let the handler's promise settle. */
  async function tick(times = 1) {
    for (let i = 0; i < times; i++) {
      await vi.advanceTimersByTimeAsync(1000);
      await Promise.resolve();
    }
  }

  function runnerWith(
    result: TaskResult | ((t: Task) => TaskResult),
    options = {},
  ) {
    const calls: Task[] = [];
    const runner = new TaskRunner(queue, { intervalMs: 1000, ...options })
      .register("sendResource", async (t) => {
        calls.push(t);
        return typeof result === "function" ? result(t) : result;
      })
      .register("upgradeBuilding", async (t) => {
        calls.push(t);
        return typeof result === "function" ? result(t) : result;
      });
    return { runner, calls };
  }

  it("`done` removes the task", async () => {
    queue.push(ship("1"));
    const { runner } = runnerWith({ status: "done" });
    runner.start();
    await tick();
    expect(queue.length).toBe(0);
  });

  it("`retry` keeps the task at the head and reruns it", async () => {
    queue.push(ship("1"));
    queue.push(ship("2"));
    const { runner, calls } = runnerWith({ status: "retry" });
    runner.start();
    await tick(2);
    expect(queue.length).toBe(2);
    // Same task both times — a global blocker must not rotate the queue.
    expect(calls[0].id).toBe(calls[1].id);
  });

  describe("`allowsType` — a type switched off is passed over", () => {
    const upgradesOnly = {
      allowsType: (type: string) => type !== "sendResource",
    };

    it("runs the allowed type and leaves the other in its place", async () => {
      const shipment = queue.push(ship("1"));
      queue.push(build("W-1"));
      queue.push(build("M-1"));
      const { runner, calls } = runnerWith({ status: "done" }, upgradesOnly);
      runner.start();

      await tick(3);

      expect(calls.map((task) => task.type)).toEqual([
        "upgradeBuilding",
        "upgradeBuilding",
      ]);
      expect(queue.list().map((task) => task.id)).toEqual([shipment.id]);
    });

    it("counts a queue of passed-over tasks as drained", async () => {
      queue.push(ship("1"));
      const onDrain = vi.fn();
      const { runner, calls } = runnerWith(
        { status: "done" },
        { ...upgradesOnly, onDrain },
      );
      runner.start();

      await tick();

      expect(calls).toEqual([]);
      expect(onDrain).toHaveBeenCalledTimes(1);
      expect(queue.length).toBe(1);
    });

    it("pauses after every allowed task deferred, whatever else is queued", async () => {
      queue.push(ship("1"));
      queue.push(build("W-1"));
      queue.push(build("M-1"));
      const { runner, calls } = runnerWith(
        { status: "defer" },
        { ...upgradesOnly, deferCooldownMs: 60_000 },
      );
      runner.start();

      await tick(5);

      // Two upgrades deferred: a full lap of what may run, so it rests.
      expect(calls).toHaveLength(2);
    });
  });

  describe("a `retry` blocks its own type only", () => {
    /** Shipments wait for the fleet; upgrades need no ships. */
    function fleetAtSea(ship: () => TaskResult = () => ({ status: "retry" })) {
      return runnerWith((task) =>
        task.type === "sendResource" ? ship() : { status: "done" },
      );
    }

    it(
      "REGRESSION: upgrades queued behind a shipment waiting for ships still " +
        "run — the shipment held the head and every upgrade waited with it",
      async () => {
        const first = queue.push(ship("1"));
        const second = queue.push(ship("2"));
        queue.push(build("W-1"));
        queue.push(build("M-1"));
        const { runner, calls } = fleetAtSea();
        runner.start();

        await tick(3);

        expect(calls.map((task) => task.type)).toEqual([
          "sendResource",
          "upgradeBuilding",
          "upgradeBuilding",
        ]);
        // The shipments keep their place and their order.
        expect(queue.list().map((task) => task.id)).toEqual([
          first.id,
          second.id,
        ]);
      },
    );

    it("goes back to the waiting shipment every tick once nothing else can run", async () => {
      const first = queue.push(ship("1"));
      queue.push(ship("2"));
      queue.push(build("W-1"));
      const { runner, calls } = fleetAtSea();
      runner.start();

      await tick(4);

      expect(calls.map((task) => task.id)).toEqual([
        first.id,
        calls[1].id,
        first.id,
        first.id,
      ]);
      expect(calls[1].type).toBe("upgradeBuilding");
    });

    it("sends the shipment as soon as the fleet is back", async () => {
      queue.push(ship("1"));
      queue.push(build("W-1"));
      let fleetHome = false;
      const { runner } = fleetAtSea(() =>
        fleetHome ? { status: "done" } : { status: "retry" },
      );
      runner.start();

      await tick(2);
      expect(queue.list().map((task) => task.type)).toEqual(["sendResource"]);

      fleetHome = true;
      await tick();
      expect(queue.length).toBe(0);
    });

    it("takes turns when every type is waiting, and drops nothing", async () => {
      queue.push(ship("1"));
      queue.push(build("W-1"));
      const { runner, calls } = runnerWith({ status: "retry" });
      runner.start();

      await tick(4);

      expect(calls.map((task) => task.type)).toEqual([
        "sendResource",
        "upgradeBuilding",
        "sendResource",
        "upgradeBuilding",
      ]);
      expect(queue.length).toBe(2);
    });
  });

  it("`defer` rotates so a different task runs next", async () => {
    const a = queue.push(ship("1"));
    const b = queue.push(ship("2"));
    const { runner, calls } = runnerWith({ status: "defer" });
    runner.start();
    await tick(2);
    expect(queue.length).toBe(2);
    expect(calls[0].id).toBe(a.id);
    // This is the head-of-line fix: a blocked town must not stall the others.
    expect(calls[1].id).toBe(b.id);
  });

  it("pauses once every task in the queue has deferred", async () => {
    queue.push(ship("1"));
    queue.push(ship("2"));
    const { runner, calls } = runnerWith(
      { status: "defer" },
      { deferCooldownMs: 60_000 },
    );
    runner.start();
    await tick(2); // both tasks deferred -> a full lap
    const afterLap = calls.length;
    await tick(3); // still inside the cooldown
    expect(calls.length).toBe(afterLap);

    await vi.advanceTimersByTimeAsync(60_000);
    await tick();
    expect(calls.length).toBeGreaterThan(afterLap);
  });

  it("REGRESSION: a stop then a start runs at once instead of finishing the old rest", async () => {
    queue.push(ship("1"));
    queue.push(ship("2"));
    const { runner, calls } = runnerWith(
      { status: "defer" },
      { deferCooldownMs: 60_000 },
    );
    runner.start();
    await tick(2); // both tasks deferred -> a full lap, resting 60 s
    const afterLap = calls.length;

    runner.stop();
    runner.start();
    await tick();

    expect(calls.length).toBeGreaterThan(afterLap);
  });

  it("`progress` writes the remainder back in place", async () => {
    queue.push(ship("1", 500));
    const { runner } = runnerWith((t) => ({
      status: "progress",
      task: withAmount(t, 200),
    }));
    runner.start();
    await tick();
    expect(queue.length).toBe(1);
    expect(amountOf(queue.head())).toBe(200);
  });

  it("`failed` drops the task", async () => {
    queue.push(ship("1"));
    const { runner } = runnerWith({ status: "failed", reason: "boom" });
    runner.start();
    await tick();
    expect(queue.length).toBe(0);
  });

  it("a thrown handler keeps the task (the DOM may just not be ready)", async () => {
    queue.push(ship("1"));
    const runner = new TaskRunner(queue, { intervalMs: 1000 }).register(
      "sendResource",
      async () => {
        throw new Error("DOM not ready");
      },
    );
    runner.start();
    await tick();
    expect(queue.length).toBe(1);
  });

  it(
    "REGRESSION: gives up on a task that keeps throwing — a stale port " +
      "selector had the shipment handler reopen the game's transport panel " +
      "every second forever, and file a bug record each lap",
    async () => {
      queue.push(ship("1"));
      let attempts = 0;
      const runner = new TaskRunner(queue, {
        intervalMs: 1000,
        maxConsecutiveErrors: 3,
      }).register("sendResource", async () => {
        attempts++;
        throw new Error("selector gone");
      });

      runner.start();
      await tick(2);
      // Still trying: two throws is not yet evidence of a broken task.
      expect(queue.length).toBe(1);

      await tick();
      expect(queue.length).toBe(0);

      // And it really stops — no further laps against an empty queue.
      await tick(3);
      expect(attempts).toBe(3);
    },
  );

  it(
    "REGRESSION: still gives up when the page's console.error is not a " +
      "function — on the game's page it is not, and the runner's own " +
      "console.error(e) threw before the streak was counted, so a failing " +
      "town switch was retried every second for ever",
    async () => {
      const original = console.error;
      (console as unknown as { error: unknown }).error = undefined;
      try {
        queue.push(ship("1"));
        let attempts = 0;
        const runner = new TaskRunner(queue, {
          intervalMs: 1000,
          maxConsecutiveErrors: 3,
        }).register("sendResource", async () => {
          attempts++;
          throw new Error("switch did not land");
        });

        runner.start();
        await tick(5);

        expect(queue.length).toBe(0);
        expect(attempts).toBe(3);
      } finally {
        console.error = original;
      }
    },
  );

  it("says when it drops a task, and why — for the desktop notification", async () => {
    const dropped: [string, string][] = [];
    const onTaskDropped = (task: Task, reason: string) =>
      dropped.push([task.id, reason]);

    queue.push(ship("1"));
    const failedId = queue.head()!.id;
    const { runner } = runnerWith(
      { status: "failed", reason: "boom" },
      { onTaskDropped },
    );
    runner.start();
    await tick();
    runner.stop();
    expect(dropped).toEqual([[failedId, "boom"]]);

    queue.push(ship("2"));
    const throwingId = queue.head()!.id;
    const throwing = new TaskRunner(queue, {
      intervalMs: 1000,
      maxConsecutiveErrors: 2,
      onTaskDropped,
    }).register("sendResource", async () => {
      throw new Error("selector gone");
    });
    throwing.start();
    await tick();
    // One throw is not a drop.
    expect(dropped).toHaveLength(1);
    await tick();
    expect(dropped).toEqual([
      [failedId, "boom"],
      [throwingId, "selector gone"],
    ]);
  });

  it("does not report a task that was done as dropped", async () => {
    const onTaskDropped = vi.fn();
    queue.push(ship("1"));
    const { runner } = runnerWith({ status: "done" }, { onTaskDropped });
    runner.start();
    await tick();
    expect(queue.length).toBe(0);
    expect(onTaskDropped).not.toHaveBeenCalled();
  });

  it("a throw followed by a normal result clears the error streak", async () => {
    queue.push(ship("1"));
    let attempts = 0;
    const runner = new TaskRunner(queue, {
      intervalMs: 1000,
      maxConsecutiveErrors: 3,
    }).register("sendResource", async () => {
      attempts++;
      // Throw, recover, throw, recover: never three in a row, so the task
      // must survive indefinitely rather than being counted out.
      if (attempts % 2 === 1) throw new Error("DOM not ready");
      return { status: "retry" };
    });

    runner.start();
    await tick(6);
    expect(queue.length).toBe(1);
  });

  it("runs one task at a time even when a handler is slow", async () => {
    queue.push(ship("1"));
    queue.push(ship("2"));
    let active = 0;
    let maxActive = 0;
    const runner = new TaskRunner(queue, { intervalMs: 1000 }).register(
      "sendResource",
      async () => {
        active++;
        maxActive = Math.max(maxActive, active);
        await new Promise((r) => setTimeout(r, 5000));
        active--;
        return { status: "done" } as TaskResult;
      },
    );
    runner.start();
    await vi.advanceTimersByTimeAsync(12_000);
    // The whole point of the unified queue.
    expect(maxActive).toBe(1);
  });

  it("skips the tick while the UI is busy, without consuming the task", async () => {
    queue.push(ship("1"));
    let ready = false;
    const { runner, calls } = runnerWith(
      { status: "done" },
      { isUiReady: () => ready },
    );
    runner.start();
    await tick(2);
    expect(calls).toHaveLength(0);
    expect(queue.length).toBe(1);

    ready = true;
    await tick();
    expect(calls).toHaveLength(1);
  });

  it("fires onDrain once when the queue empties, not on every tick", async () => {
    queue.push(ship("1"));
    const onDrain = vi.fn();
    const { runner } = runnerWith({ status: "done" }, { onDrain });
    runner.start();
    await tick(4);
    expect(onDrain).toHaveBeenCalledTimes(1);
  });

  it("drops a task with no registered handler instead of looping", async () => {
    queue.push(build("Athens"));
    const runner = new TaskRunner(queue, { intervalMs: 1000 }).register(
      "sendResource",
      async () => ({ status: "done" }) as TaskResult,
    );
    runner.start();
    await tick();
    expect(queue.length).toBe(0);
  });

  it(
    "does nothing while `canRun` says no — not even the drain, which would " +
      "reload a waiting tab for a run it took no part in",
    async () => {
      const onDrain = vi.fn();
      let allowed = false;
      const { runner, calls } = runnerWith(
        { status: "done" },
        { onDrain, canRun: () => allowed },
      );
      runner.start();
      await tick(3);
      expect(onDrain).not.toHaveBeenCalled();

      queue.push(ship("1"));
      await tick(2);
      expect(calls).toHaveLength(0);

      allowed = true;
      await tick();
      expect(calls).toHaveLength(1);
    },
  );

  it(
    "REGRESSION: two tabs of one account no longer run the same task — the " +
      "queue is shared through localStorage and nothing kept a second tab " +
      "from driving it too",
    async () => {
      const store = memoryStore();
      const locks = fakeLockManager();
      queue = new TaskQueue(store, "q");
      queue.push(ship("1"));

      const runs: string[] = [];
      function tab(name: string): TaskRunner {
        const lock = new TabLock("ika-task-runner:tester", locks);
        lock.acquire();
        return new TaskRunner(new TaskQueue(store, "q"), {
          intervalMs: 1000,
          canRun: () => lock.isHeld,
        }).register("sendResource", async () => {
          runs.push(name);
          // Slow enough that the other tab's tick lands while it runs.
          await new Promise((resolve) => setTimeout(resolve, 2500));
          return { status: "done" } as TaskResult;
        });
      }

      tab("first").start();
      tab("second").start();
      await vi.advanceTimersByTimeAsync(6000);

      expect(runs).toEqual(["first"]);
    },
  );

  it("stop() halts processing and isBusy is false when idle", async () => {
    queue.push(ship("1"));
    const { runner, calls } = runnerWith({ status: "done" });
    runner.start();
    expect(runner.isRunning).toBe(true);
    runner.stop();
    expect(runner.isRunning).toBe(false);
    await tick(3);
    expect(calls).toHaveLength(0);
    expect(runner.isBusy).toBe(false);
  });
});

describe("a result the stored queue could not take", () => {
  /** A store whose writes fail once `fill` is called, like a full storage. */
  function fillableStore(): { store: Store; fill: () => void } {
    const store = memoryStore();
    let full = false;
    return {
      store: {
        ...store,
        setJSON: (key, value) => {
          if (full) throw new DOMException("full", "QuotaExceededError");
          store.setJSON(key, value);
        },
      },
      fill: () => {
        full = true;
      },
    };
  }

  /** A queue holding one shipment whose handler fills the storage, then answers `status`. */
  function shipmentThatFills(status: "done" | "defer" | "failed") {
    const { store, fill } = fillableStore();
    const queue = new TaskQueue(store, "q");
    queue.push(ship("1"));
    const handler = vi.fn(async (): Promise<TaskResult> => {
      fill();
      return status === "failed"
        ? { status, reason: "refused" }
        : ({ status } as TaskResult);
    });
    const notRecorded = vi.fn();
    const onDrain = vi.fn();
    const runner = new TaskRunner(queue, {
      intervalMs: 1000,
      onResultNotRecorded: notRecorded,
      onDrain,
    }).register("sendResource", handler);
    return { queue, handler, notRecorded, onDrain, runner };
  }

  it(
    "REGRESSION: a shipment that sailed is not sent again when its done " +
      "could not be written - the failed write was taken for a throw by " +
      "the handler and the task ran again, up to the throw limit",
    async () => {
      const { handler, notRecorded, runner } = shipmentThatFills("done");

      await runner.runOnce();
      await runner.runOnce();
      await runner.runOnce();

      expect(handler).toHaveBeenCalledTimes(1);
      expect(notRecorded).toHaveBeenCalledTimes(1);
      expect(runner.isHalted).toBe(true);
    },
  );

  it("stops for good on this page: no drain, and Start does nothing", async () => {
    const { onDrain, runner } = shipmentThatFills("done");
    runner.start();

    await runner.runOnce();
    expect(runner.isRunning).toBe(false);
    runner.start();
    expect(runner.isRunning).toBe(false);
    await runner.runOnce();

    // The drain reloads the page, where the stored task would run again.
    expect(onDrain).not.toHaveBeenCalled();
  });

  it("treats a dropped task the same way", async () => {
    const { handler, notRecorded, runner } = shipmentThatFills("failed");

    await runner.runOnce();
    await runner.runOnce();

    expect(handler).toHaveBeenCalledTimes(1);
    expect(notRecorded).toHaveBeenCalledTimes(1);
  });

  it("lets a deferred task's failed move go: it did nothing to the game", async () => {
    const { handler, notRecorded, runner } = shipmentThatFills("defer");

    await runner.runOnce();
    await runner.runOnce();

    expect(runner.isHalted).toBe(false);
    expect(notRecorded).not.toHaveBeenCalled();
    expect(handler).toHaveBeenCalledTimes(2);
  });

  describe("on the page after the stop", () => {
    const KEPT_KEY = "testerikaUnrecordedTaskResults";

    /** One stored queue every "page" below reads, with a switch for full. */
    function sharedStore() {
      const inner = memoryStore();
      let full = false;
      const store: Store = {
        ...inner,
        setJSON: (key, value) => {
          if (full) throw new DOMException("full", "QuotaExceededError");
          inner.setJSON(key, value);
        },
      };
      return { store, setFull: (value: boolean) => void (full = value) };
    }

    /** A page's runner over the shared store, as `start()` builds it. */
    function page(
      store: Store,
      handler: (task: Task) => Promise<TaskResult>,
      extra: Partial<ConstructorParameters<typeof TaskRunner>[1]> = {},
    ) {
      const notRecorded = vi.fn();
      const dropped = vi.fn();
      const spy = vi.fn(handler);
      const runner = new TaskRunner(new TaskQueue(store, "q"), {
        intervalMs: 1000,
        onResultNotRecorded: notRecorded,
        onTaskDropped: dropped,
        unrecordedResultsKey: KEPT_KEY,
        ...extra,
      }).register("sendResource", spy);
      return { runner, handler: spy, notRecorded, dropped };
    }

    /** First page: the shipment sails, the storage is full, its result kept. */
    async function sailThenFill(result: (task: Task) => TaskResult) {
      const shared = sharedStore();
      new TaskQueue(shared.store, "q").push(ship("1", 100));
      const first = page(shared.store, async (task) => {
        shared.setFull(true);
        return result(task);
      });
      await first.runner.runOnce();
      expect(first.runner.isHalted).toBe(true);
      return shared;
    }

    beforeEach(() => sessionStorage.clear());
    afterEach(() => {
      vi.restoreAllMocks();
      sessionStorage.clear();
    });

    it(
      "REGRESSION: applies the kept result instead of sending the shipment " +
        "again - the stop was in memory, so the page the click reloaded ran " +
        "the stored task again",
      async () => {
        const shared = await sailThenFill(() => ({ status: "done" }));
        shared.setFull(false);

        const next = page(shared.store, async () => ({ status: "done" }));
        await next.runner.runOnce();
        await next.runner.runOnce();

        expect(next.handler).not.toHaveBeenCalled();
        expect(new TaskQueue(shared.store, "q").length).toBe(0);
        expect(sessionStorage.getItem(KEPT_KEY)).toBeNull();
      },
    );

    it("stops again, without running it, while the storage is still full", async () => {
      const stillFull = await sailThenFill(() => ({ status: "done" }));
      const next = page(stillFull.store, async () => ({ status: "done" }));
      await next.runner.runOnce();
      await next.runner.runOnce();

      expect(next.handler).not.toHaveBeenCalled();
      expect(next.runner.isHalted).toBe(true);
      expect(next.notRecorded).toHaveBeenCalledTimes(1);
      expect(sessionStorage.getItem(KEPT_KEY)).not.toBeNull();
    });

    it("never applies a kept result to a task of another type", async () => {
      const shared = sharedStore();
      const task = new TaskQueue(shared.store, "q").push(ship("1"));
      sessionStorage.setItem(
        KEPT_KEY,
        JSON.stringify({
          [task.id]: { type: "upgradeBuilding", result: { status: "done" } },
        }),
      );

      const next = page(shared.store, async () => ({ status: "done" }));
      await next.runner.runOnce();

      expect(next.handler).toHaveBeenCalledTimes(1);
    });

    it("applies a kept part-shipment once, then ships the rest", async () => {
      const shared = await sailThenFill((task) => ({
        status: "progress",
        task: withAmount(task, 40),
      }));
      shared.setFull(false);

      const next = page(shared.store, async () => ({ status: "done" }));
      await next.runner.runOnce();
      expect(next.handler).not.toHaveBeenCalled();
      expect(amountOf(new TaskQueue(shared.store, "q").head())).toBe(40);

      await next.runner.runOnce();
      expect(next.handler).toHaveBeenCalledTimes(1);
      expect(amountOf(next.handler.mock.calls[0][0])).toBe(40);
      expect(new TaskQueue(shared.store, "q").length).toBe(0);
    });

    it("still stops, and nothing escapes, when the session cannot keep it either", async () => {
      // Restored by hand: `vi.restoreAllMocks` left this spy on happy-dom's
      // `sessionStorage`, and it broke the tests after this one.
      const sessionWrite = vi
        .spyOn(sessionStorage, "setItem")
        .mockImplementation(() => {
          throw new DOMException("full", "QuotaExceededError");
        });
      try {
        const shared = sharedStore();
        new TaskQueue(shared.store, "q").push(ship("1"));
        const first = page(shared.store, async () => {
          shared.setFull(true);
          return { status: "done" };
        });

        await expect(first.runner.runOnce()).resolves.toBeUndefined();
        expect(first.runner.isHalted).toBe(true);
        expect(first.notRecorded).toHaveBeenCalledTimes(1);
      } finally {
        sessionWrite.mockRestore();
      }
    });

    it(
      "REGRESSION: stops when the task given up on cannot be removed - the " +
        "throw reset its count, so it ran five more times, for ever",
      async () => {
        const shared = sharedStore();
        new TaskQueue(shared.store, "q").push(ship("1"));
        shared.setFull(true);
        const first = page(
          shared.store,
          async () => {
            throw new Error("no destination list");
          },
          { maxConsecutiveErrors: 2 },
        );

        for (let lap = 0; lap < 5; lap++) await first.runner.runOnce();

        expect(first.handler).toHaveBeenCalledTimes(2);
        expect(first.runner.isHalted).toBe(true);

        // The next page drops it, as this one meant to.
        shared.setFull(false);
        const next = page(shared.store, async () => ({ status: "done" }));
        await next.runner.runOnce();
        expect(next.handler).not.toHaveBeenCalled();
        expect(next.dropped).toHaveBeenCalledTimes(1);
        expect(new TaskQueue(shared.store, "q").length).toBe(0);
      },
    );

    it(
      "REGRESSION: stops when a task with no handler cannot be removed - " +
        "the throw escaped the tick",
      async () => {
        const shared = sharedStore();
        new TaskQueue(shared.store, "q").push(build("Athens"));
        shared.setFull(true);
        const first = page(shared.store, async () => ({ status: "done" }));

        await expect(first.runner.runOnce()).resolves.toBeUndefined();
        await expect(first.runner.runOnce()).resolves.toBeUndefined();
        expect(first.runner.isHalted).toBe(true);
        expect(first.notRecorded).toHaveBeenCalledTimes(1);
      },
    );
  });

  describe("with the whole storage full", () => {
    // Restored by hand: `vi.restoreAllMocks` leaves a spy on happy-dom's
    // storage objects in place.
    let storageWrite: { mockRestore(): void } | undefined;
    afterEach(() => {
      storageWrite?.mockRestore();
      storageWrite = undefined;
      document.body.innerHTML = "";
    });

    it(
      "REGRESSION: a shipment that sailed is not sent again when its log " +
        "line cannot be stored - the line threw after the submit click, the " +
        "runner took the shipment for not sent and sent it every second",
      async () => {
        // The real logger: it stores a line only while its box is on the page.
        const { logInfo: realLogInfo } =
          await vi.importActual<typeof import("./logger")>("./logger");
        document.body.innerHTML = '<textarea id="txtLogger"></textarea>';
        const { store, fill } = fillableStore();
        const queue = new TaskQueue(store, "q");
        queue.push(ship("1"));
        const submit = vi.fn(() => {
          // The click is what fills the storage, so the shipment does sail.
          fill();
          storageWrite = vi
            .spyOn(localStorage, "setItem")
            .mockImplementation(() => {
              throw new DOMException("full", "QuotaExceededError");
            });
        });
        const runner = new TaskRunner(queue, {
          intervalMs: 1000,
          onResultNotRecorded: () => {},
        }).register("sendResource", async (): Promise<TaskResult> => {
          submit();
          realLogInfo("Sent 100 wood [Freighter]");
          return { status: "done" };
        });

        await runner.runOnce();
        await runner.runOnce();
        await runner.runOnce();

        expect(submit).toHaveBeenCalledTimes(1);
        expect(runner.isHalted).toBe(true);
        // Not stored, but still shown.
        expect(document.querySelector("#txtLogger")?.textContent).toContain(
          "Sent 100 wood [Freighter]",
        );
      },
    );
  });
});

describe("TaskRunner.currentTaskId", () => {
  let queue: TaskQueue;
  beforeEach(() => {
    vi.useFakeTimers();
    queue = new TaskQueue(memoryStore(), "q");
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  async function tick() {
    await vi.advanceTimersByTimeAsync(1000);
    await Promise.resolve();
  }

  it("is null while the runner is stopped", () => {
    queue.push(ship("1"));
    const runner = new TaskRunner(queue, { intervalMs: 1000 });
    expect(runner.currentTaskId).toBeNull();
  });

  it("names the task whose handler is running", async () => {
    queue.push(ship("1"));
    let finish = () => {};
    const runner = new TaskRunner(queue, { intervalMs: 1000 }).register(
      "sendResource",
      () =>
        new Promise((resolve) => {
          finish = () => resolve({ status: "done" });
        }),
    );
    const [shipment] = queue.list();

    runner.start();
    await tick();
    expect(runner.currentTaskId).toBe(shipment.id);

    finish();
    await Promise.resolve();
    expect(runner.currentTaskId).toBeNull();
  });

  it(
    "REGRESSION: points past a shipment waiting for ships to the upgrade " +
      "that will run — the queue view marked the head, the shipment, while " +
      "the upgrades behind it were the ones running",
    async () => {
      queue.push(ship("1"));
      queue.push(build("W-Athens"));
      const [, upgrade] = queue.list();
      const runner = new TaskRunner(queue, { intervalMs: 1000 })
        .register("sendResource", async () => ({ status: "retry" }))
        .register("upgradeBuilding", () => new Promise(() => {}));

      runner.start();
      await tick(); // the shipment: no ships, retry
      expect(runner.currentTaskId).toBe(upgrade.id);
    },
  );

  it("leaves out a type the runner may not run", () => {
    queue.push(ship("1"));
    queue.push(build("W-Athens"));
    const [, upgrade] = queue.list();
    const runner = new TaskRunner(queue, {
      intervalMs: 1000,
      allowsType: (type) => type === "upgradeBuilding",
    });

    runner.start();
    expect(runner.currentTaskId).toBe(upgrade.id);
    runner.stop();
  });
});
