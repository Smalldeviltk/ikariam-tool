/**
 * @vitest-environment-options { "url": "https://s303-en.ikariam.gameforge.com/?view=city" }
 */
import { createRequire } from "node:module";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const require_ = createRequire(import.meta.url);

/** Every notice the board asks for, in order. */
const notices = vi.hoisted(() => ({ calls: [] as Record<string, unknown>[] }));
vi.mock("@core/notifications", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@core/notifications")>()),
  notify: (notice: Record<string, unknown>) => {
    notices.calls.push(notice);
  },
}));

let database: any;
let Movement: any;

/** The empire's own town every test may send to. */
const OWN_TOWN_ID = 297034;
/** A town of the empire the movement may come from. */
const OTHER_OWN_TOWN_ID = 297035;

beforeAll(async () => {
  localStorage.clear();
  document.body.innerHTML = `<div class="avatarName"><a class="noViewParameters" title="tester"></a></div>
    <span id="js_GlobalMenu_maxActionPoints">5</span>`;
  const mod = require_("jquery");
  (globalThis as any).jQuery =
    typeof mod.fn === "undefined" ? mod(window) : mod;
  (globalThis as any).unsafeWindow = window;
  (window as any).ikariam = { model: {}, backgroundView: { id: "city" } };

  await import("../jquery-ext");
  database = (await import("../database")).database;
  Movement = (await import("./movement")).Movement;
  database.Init();
});

beforeEach(() => {
  notices.calls = [];
  database.cities = {};
  database.getGlobalData.fleetMovements = [];
});

/** A town of the empire, named. */
function ownTown(id: number, name: string): any {
  const city = database.addCity(id);
  city.updateName(name);
  database.cities[id] = city;
  return city;
}

/** A transport, as the board keeps it. */
function transport(fields: Record<string, unknown>): any {
  return new Movement({
    _id: 42,
    _originCityId: OTHER_OWN_TOWN_ID,
    _targetCityId: OWN_TOWN_ID,
    _mission: "transport",
    _arrivalTime: Date.now() - 1000,
    _resources: { wood: 500, wine: 0, marble: 0, glass: 0, sulfur: 0, gold: 0 },
    ...fields,
  });
}

describe("the arrival notice", () => {
  it("announces a movement that has arrived in a town of the empire, naming both towns", () => {
    ownTown(OWN_TOWN_ID, "W-Athens");
    ownTown(OTHER_OWN_TOWN_ID, "M-Corinth");
    const movement = transport({});

    expect(movement.updateTransportComplete()).toBe(true);

    expect(notices.calls).toEqual([
      {
        kind: "arrival",
        key: `arrival:42:${movement._arrivalTime}`,
        title: "Arrived in W-Athens",
        body: "From M-Corinth",
        happenedAt: movement._arrivalTime,
      },
    ]);
  });

  it("announces it once, however often the board looks at it again", () => {
    ownTown(OWN_TOWN_ID, "W-Athens");
    const movement = transport({});

    movement.updateTransportComplete();
    movement.updateTransportComplete();
    movement.startUpdateTimer();

    expect(notices.calls).toHaveLength(1);
  });

  it("names another player's town as such, at either end", () => {
    const movement = transport({ _originCityId: 1, _targetCityId: 2 });

    movement.updateTransportComplete();

    expect(notices.calls).toHaveLength(1);
    expect(notices.calls[0]).toMatchObject({
      title: "Arrived in another player's town",
      body: "From another player's town",
    });
  });

  it("says nothing while the movement is still under way", () => {
    ownTown(OWN_TOWN_ID, "W-Athens");
    const movement = transport({ _arrivalTime: Date.now() + 60_000 });

    expect(movement.updateTransportComplete()).toBe(false);

    expect(notices.calls).toEqual([]);
  });
});
