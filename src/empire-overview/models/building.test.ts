import { createRequire } from "node:module";
import {
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

const require_ = createRequire(import.meta.url);

let Building: any;
let events: any;
let Constant: any;
let database: any;

/** The account the board reads its name from when its modules load. */
const ACCOUNT = "Tester";

beforeAll(async () => {
  const mod = require_("jquery");
  (globalThis as any).jQuery =
    typeof mod.fn === "undefined" ? mod(window) : mod;
  (globalThis as any).unsafeWindow = window;
  document.body.innerHTML = `<div class="avatarName"><a class="noViewParameters" title="${ACCOUNT}">${ACCOUNT}</a></div>`;
  Building = (await import("./building")).Building;
  events = (await import("../events")).events;
  Constant = (await import("../constants")).Constant;
  database = (await import("../database")).database;
});

afterEach(() => {
  vi.useRealTimers();
});

/** The id of the stub city every test building belongs to. */
const CITY_ID = 297034;

/** A city stub good enough for an empty building slot. */
function makeBuilding(): any {
  // `getUpgradeCost` asks the city for the Carpenter's Workshop discount and
  // for each resource's current stock. Plenty of everything, no carpenter.
  // The constructor wraps the city in a closure itself, so pass the object.
  return new Building(
    {
      getId: CITY_ID,
      getResource: () => ({ getCurrent: 1e9 }),
      getBuildingFromName: () => null,
    },
    3,
  );
}

describe("Building.startUpgradeTimer", () => {
  it(
    "REGRESSION: the status poll does not throw (its IIFE was called bare, " +
      "so under strict mode `this` was undefined and every tick threw " +
      "`Cannot read properties of undefined (reading 'isUpgradable')`)",
    () => {
      vi.useFakeTimers();
      const building = makeBuilding();
      const errors: unknown[] = [];

      building.startUpgradeTimer();
      try {
        vi.advanceTimersByTime(10_000);
      } catch (e) {
        errors.push(e);
      }

      expect(errors).toEqual([]);
    },
  );

  it("polls the building itself, not the global object", () => {
    vi.useFakeTimers();
    const building = makeBuilding();
    const seen: any[] = [];
    const cityIds: unknown[] = [];
    events(Constant.Events.BUILDINGS_UPDATED).sub(
      (cityId: unknown, changes: any) => {
        cityIds.push(cityId);
        seen.push(changes);
      },
    );

    // Empty slot: not upgradable, not upgrading, so the poll should stay
    // silent. Before the fix it compared against `window.isUpgradable`
    // (undefined) and published one entry with `position: undefined`.
    building.startUpgradeTimer();
    vi.advanceTimersByTime(10_000);
    expect(seen).toEqual([]);

    // Now make it upgradable and confirm the change is reported with the
    // building's own position — proof the callback is bound correctly.
    building._name = "port";
    building._level = 1;
    vi.advanceTimersByTime(3_000);
    expect(seen).toHaveLength(1);
    expect(seen[0][0]).toMatchObject({ position: 3, name: "port" });
    // REGRESSION: the board's handler takes (cityId, changes). The poll used
    // to publish the changes alone, so the handler looked up a city by an
    // array, found none, and the cell never turned upgradable by itself.
    expect(cityIds).toEqual([CITY_ID]);

    events(Constant.Events.BUILDINGS_UPDATED).unsub();
  });

  it("REGRESSION: restarting cancels the previous poll instead of stacking", () => {
    vi.useFakeTimers();
    const building = makeBuilding();

    building.startUpgradeTimer();
    const afterFirst = vi.getTimerCount();
    building.startUpgradeTimer();
    building.startUpgradeTimer();

    // `city.init()` calls this once per building and `update()` calls it again
    // on every completion time, so a leaked interval per call adds up over a
    // session.
    expect(vi.getTimerCount()).toBe(afterFirst);
  });
});

describe("Building.getUpgradeCost time", () => {
  /** The port's level-2 upgrade: 258 s in the game's help table. */
  const PORT_SECONDS = 258;

  /** A town holding the given buildings, by name -> level. */
  function townWith(levels: Record<string, number>) {
    return {
      getResource: () => ({ getCurrent: 1e9 }),
      getBuildingFromName: (name: string) =>
        name in levels ? { getLevel: levels[name] } : null,
    };
  }

  function upgradeTime(
    name: string,
    level: number,
    town = townWith({}),
  ): number {
    const building = new Building(town, 3);
    building._name = name;
    building._level = level;
    return building.getUpgradeCost.time;
  }

  function setBuff(percent: unknown) {
    localStorage.setItem(
      "listAccount",
      JSON.stringify([
        { account: "Someone else", time: 0, buildTimeBuffPercent: 90 },
        { account: ACCOUNT, time: 0, buildTimeBuffPercent: percent },
      ]),
    );
  }

  beforeEach(() => {
    localStorage.clear();
    database._globalData = {
      getGovernmentType: "Anarchy",
      getResearchTopicLevel: () => 0,
    };
  });

  it("is the help table's seconds with nothing to take off", () => {
    expect(upgradeTime("port", 1)).toBe(PORT_SECONDS * 1000);
  });

  it("takes off this account's server buff, entered as a percentage", () => {
    setBuff(36);
    // 258 × 0.64 = 165.12 s, rounded to a whole second.
    expect(upgradeTime("port", 1)).toBe(165_000);
  });

  it("ignores a buff that is not a percentage below 100", () => {
    setBuff(150);
    expect(upgradeTime("port", 1)).toBe(PORT_SECONDS * 1000);
    setBuff("36");
    expect(upgradeTime("port", 1)).toBe(PORT_SECONDS * 1000);
  });

  it("leaves 0.8 per level of the town's Chronos' Forge (-36% at level 2)", () => {
    const town = townWith({ chronosForge: 2 });
    // 258 × 0.8² = 165.12 s.
    expect(upgradeTime("port", 1, town)).toBe(165_000);
  });

  it("does not speed up the Forge's own upgrade", () => {
    const forgeSeconds = Constant.BuildingData.chronosForge.time[2];
    const town = townWith({ chronosForge: 2 });
    expect(upgradeTime("chronosForge", 2, town)).toBe(forgeSeconds * 1000);
  });

  it("applies the buff, the Forge and the government one after another", () => {
    setBuff(36);
    database._globalData.getGovernmentType = "Aristocracy";
    const town = townWith({ chronosForge: 1 });
    // 258 × (1 − 0.36) × 0.8 × (1 − 0.2) = 105.68 s, rounded up to 106.
    expect(upgradeTime("port", 1, town)).toBe(106_000);
  });

  it("is a whole number of seconds, rounded to the nearest", () => {
    setBuff(10);
    // 258 × 0.9 = 232.2 s, rounded down.
    expect(upgradeTime("port", 1)).toBe(232_000);
    setBuff(30);
    // 258 × 0.7 = 180.6 s, rounded up.
    expect(upgradeTime("port", 1)).toBe(181_000);
  });
});

describe("Building.getUpgradeCost resources", () => {
  /** A town holding the given buildings, by name -> level. */
  function townWith(levels: Record<string, number>) {
    return {
      getResource: () => ({ getCurrent: 1e9 }),
      getBuildingFromName: (name: string) =>
        name in levels ? { getLevel: levels[name] } : null,
    };
  }

  function woodCost(levels: Record<string, number>): number {
    const building = new Building(townWith(levels), 3);
    building._name = "port";
    building._level = 1;
    return building.getUpgradeCost.wood;
  }

  /** The port's level-2 wood in the game's help table, before any discount. */
  let baseWood: number;

  beforeEach(() => {
    localStorage.clear();
    baseWood = Constant.BuildingData.port.wood[1];
    database._globalData = {
      getGovernmentType: "Anarchy",
      getResearchTopicLevel: () => 0,
    };
  });

  it("takes 1% per Carpenter level off the wood, up to 50%", () => {
    expect(woodCost({})).toBe(baseWood);
    expect(woodCost({ carpentering: 10 })).toBe(Math.round(baseWood * 0.9));
    expect(woodCost({ carpentering: 50 })).toBe(Math.round(baseWood * 0.5));
    expect(woodCost({ carpentering: 60 })).toBe(Math.round(baseWood * 0.5));
  });

  it(
    "adds the three researches' 14% to the Carpenter's capped 50%, taken " +
      "off once: 64% at most",
    () => {
      database._globalData.getResearchTopicLevel = () => 1;
      expect(woodCost({ carpentering: 60 })).toBe(Math.round(baseWood * 0.36));
    },
  );
});

describe("Building.isMaxLevel", () => {
  /** A building of the given kind and level in a town with plenty of everything. */
  function building(name: string, level: number): any {
    const result = makeBuilding();
    result._name = name;
    result._level = level;
    return result;
  }

  beforeEach(() => {
    database._globalData = {
      getGovernmentType: "Anarchy",
      getResearchTopicLevel: () => 0,
    };
  });

  it("is reached at the level where the help page says the effect stops", () => {
    expect(Constant.BuildingData.carpentering.maxLevel).toBe(50);
    expect(building("carpentering", 49).isMaxLevel).toBe(false);
    expect(building("carpentering", 50).isMaxLevel).toBe(true);
    expect(building("carpentering", 61).isMaxLevel).toBe(true);
  });

  it("is never reached by a building whose help page names no end", () => {
    expect(Constant.BuildingData.warehouse.maxLevel).toBe(0);
    expect(building("warehouse", 90).isMaxLevel).toBe(false);
  });

  it("greys the building out: not upgradable at its max, whatever is in store", () => {
    expect(building("carpentering", 49).isUpgradable).toBe(true);
    expect(building("carpentering", 50).isUpgradable).toBe(false);
  });
});

describe("the desktop notification when a building finishes", () => {
  const shown: { title: string; body?: string }[] = [];

  beforeEach(() => {
    shown.length = 0;
    localStorage.clear();
    localStorage.setItem(
      "ikaNotifications",
      JSON.stringify({ buildFinished: true }),
    );
    vi.stubGlobal(
      "Notification",
      class {
        static permission = "granted";
        constructor(title: string, options: { body?: string }) {
          shown.push({ title, body: options.body });
        }
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  beforeEach(() => {
    // Importing the model alone leaves the global data without its methods;
    // the notice only needs the building's display name.
    database.getGlobalData.getLocalisedString ??= (name: string) => name;
  });

  function upgradingAcademy(completionTime: number): any {
    const building = new Building(
      {
        getId: 297042,
        getName: "W-Athens",
        getResource: () => ({ getCurrent: 1e9, increment: () => {} }),
        getBuildingFromName: () => null,
      },
      5,
    );
    building._name = "academy";
    building._level = 15;
    building._completionTime = completionTime;
    return building;
  }

  it("names the town, the building and the level it reached", () => {
    upgradingAcademy(Date.now() + 3_000).completeUpgrade();
    expect(shown).toHaveLength(1);
    expect(shown[0].title).toBe(
      Constant.LanguageData.en.notice_buildFinished + "W-Athens",
    );
    expect(shown[0].body).toMatch(/ level 16$/);
  });

  it("stays quiet for an upgrade that ended while the game was closed", () => {
    upgradingAcademy(Date.now() - 3 * 3_600_000).completeUpgrade();
    expect(shown).toHaveLength(0);
  });
});

describe("an upgrade's completion", () => {
  beforeEach(() => {
    database._globalData = {
      addLocalisedString: () => undefined,
      getLocalisedString: (key: string) => key,
      getGovernmentType: "Anarchy",
      getResearchTopicLevel: () => 0,
    };
  });

  it(
    "REGRESSION: never hands the browser a delay past 2^31 - 1 ms - one " +
      "that long wraps round and fires at once, finishing an upgrade weeks " +
      "early",
    () => {
      vi.useFakeTimers({ now: new Date("2026-11-27T10:00:00Z") });
      const timeout = vi.spyOn(globalThis, "setTimeout");
      const building = makeBuilding();
      const thirtyDays = 30 * 24 * 3600;

      building.update({
        building: "academy",
        level: "40",
        name: "Academy",
        completed: String(Math.floor(Date.now() / 1000) + thirtyDays),
      });

      const delays = timeout.mock.calls.map((call) => Number(call[1] ?? 0));
      expect(Math.max(...delays)).toBeLessThanOrEqual(2147483647);
      expect(building.getLevel).toBe(40);
      expect(building.isUpgrading).toBe(true);
      timeout.mockRestore();
    },
  );

  it(
    "REGRESSION: a level seen in the last seconds of its upgrade ends up " +
      "one higher - the level was written after the timer had already " +
      "finished it, and put it back",
    () => {
      // Real time: the board's `$.now` is jQuery's, which keeps the real
      // `Date.now` it was loaded with.
      const building = makeBuilding();

      building.update({
        building: "academy",
        level: "40",
        name: "Academy",
        completed: String(Math.floor(Date.now() / 1000) + 2),
      });

      expect(building.getLevel).toBe(41);
      expect(building.isUpgrading).toBe(false);
    },
  );
});
