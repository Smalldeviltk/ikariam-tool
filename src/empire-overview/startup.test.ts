/**
 * @vitest-environment-options { "url": "https://s303-en.ikariam.gameforge.com/?view=city&cityId=297034", "settings": { "enableIframePageLoading": true } }
 *
 * The URL is load-bearing: `ikariam.Language()` slices it out of the host to
 * pick the translation table, so a default `localhost` URL would exercise a
 * language that does not exist rather than the boot path.
 *
 * These options replace the config's, so the iframe setting is repeated
 * here: jQuery 2.2.4, the board's version on the game, opens an
 * `about:blank` iframe to find an element's default display, and happy-dom
 * 21 refuses to load one unless told to.
 */
/**
 * Startup smoke test: does the script survive its own boot sequence?
 *
 * Every other test here exercises one function. This one answers the question
 * the user actually asks when the board does not appear — "did anything run at
 * all?" — by evaluating `main.ts` against a synthetic Ikariam page with a real
 * jQuery, jQuery UI stubbed out, and the Tampermonkey grants in place.
 */
import { createRequire } from "node:module";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** jQuery UI methods the renderer calls; absent from plain jQuery. */
const UI_METHODS = ["button", "tabs", "sortable", "draggable"] as const;

const require_ = createRequire(import.meta.url);

function installJQuery(): void {
  // A fresh copy per test on purpose. jQuery caches its DOM-ready deferred in
  // a closure, so a module-cached instance would arrive already resolved and
  // fire `$(fn)` handlers synchronously — defeating `setReadyState` below.
  delete require_.cache[require_.resolve("jquery")];
  const mod = require_("jquery");
  // jquery's entry auto-binds when a global `window` exists (it does, under
  // happy-dom); otherwise it exports a factory.
  const jq = typeof mod.fn === "undefined" ? mod(window) : mod;
  for (const name of UI_METHODS) {
    (jq.fn as any)[name] = function () {
      return this;
    };
  }
  (jq as any).ui = { version: "stub" };
  (globalThis as any).jQuery = jq;
  (globalThis as any).$ = jq;
  (window as any).jQuery = jq;
}

function installGrants(): void {
  const store = new Map<string, unknown>();
  Object.assign(globalThis as any, {
    unsafeWindow: window,
    GM_addStyle: (css: string) => {
      const el = document.createElement("style");
      el.textContent = css;
      document.head.appendChild(el);
      return el;
    },
    GM_getValue: (k: string, d?: unknown) => (store.has(k) ? store.get(k) : d),
    GM_setValue: (k: string, v: unknown) => void store.set(k, v),
    GM_deleteValue: (k: string) => void store.delete(k),
  });
}

/** The parts of the live page the boot sequence reads. */
function installPage(): void {
  document.body.id = "city";
  document.body.innerHTML = `
    <div class="avatarName"><a class="noViewParameters" title="Smalldevil"> Smalldevil</a></div>
    <div id="js_viewCityMenu">
      <ul class="menu_slots">
        <li class="expandable slot1"></li>
        <li class="expandable slot2"></li>
      </ul>
    </div>
    <div id="js_cityLink"><a href="?view=city&cityId=297034"></a></div>
    <div id="js_islandLink"><a></a></div>
    <div id="js_worldMapLink"><a></a></div>
    <div id="js_cityBread">W-Athens</div>
    <div id="container"></div>`;

  (window as any).ikariam = {
    backgroundView: { id: "city" },
    templateView: { id: "city" },
    model: {
      actionRequest: "x",
      relatedCityData: {
        selectedCity: "city_297034",
        city_297034: {
          id: 297034,
          name: "W-Athens",
          coords: "[10:20] ",
          relationship: "ownCity",
        },
      },
      currentResources: { 1: 100, 2: 100, 3: 100, 4: 100 },
      resourceProduction: 100,
      producedTradegood: 1,
    },
    controller: { executeAjaxRequest: () => undefined },
    getClass: (_c: unknown, r: unknown) => ({ responseArray: r }),
  };
  // Shape mirrors the live object: `getLocalizationStrings` flattens
  // `timeunits.short` into the top level and then drops the containers.
  (window as any).LocalizationStrings = {
    timeunits: { short: { d: "d", h: "h", m: "m", s: "s" } },
    warnings: {},
  };
  (window as any).ajaxHandlerCallFromForm = () => undefined;
  (window as any).dataSetForView = {};
}

/**
 * Pin `document.readyState` so jQuery queues `$(fn)` handlers instead of
 * running them.
 *
 * This is not cosmetic. In the browser the whole bundle is one synchronous
 * script, so every ready handler is registered before any of them runs — which
 * is what lets `resource-production.ts` assume `database.Init()` has already
 * happened. Vitest's module runner awaits each import, so without this the
 * ready timer fires part-way through the graph and the order silently differs
 * from production.
 */
function setReadyState(value: "loading" | "complete"): void {
  Object.defineProperty(document, "readyState", {
    configurable: true,
    get: () => value,
  });
}

/** Evaluate the entry point, then release the DOM-ready handlers. */
async function boot(): Promise<void> {
  await import("./main");
  setReadyState("complete");
  document.dispatchEvent(new Event("DOMContentLoaded"));
  await new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Every interval and timeout a test's board starts, stopped once the test is
 * over.
 *
 * `vi.resetModules()` gives each test a fresh board but leaves the previous
 * one's timers running: each town projects its population every second and
 * redraws its row of a board that is gone by then, and throws. A throw used
 * to kill that board's topic in silence; now that subscribers are isolated
 * it is reported, and a test that checks the bug reporter would read another
 * test's board. Timeouts too: a board's debounced save (`SaveSoon`) armed
 * late in one test wrote its storage into the next one, after that test had
 * cleared it.
 */
const realSetInterval = globalThis.setInterval;
const startedIntervals: ReturnType<typeof setInterval>[] = [];
const realSetTimeout = globalThis.setTimeout;
const startedTimeouts: ReturnType<typeof setTimeout>[] = [];

beforeEach(() => {
  globalThis.setInterval = ((...args: Parameters<typeof setInterval>) => {
    const id = realSetInterval(...args);
    startedIntervals.push(id);
    return id;
  }) as typeof setInterval;
  globalThis.setTimeout = ((...args: Parameters<typeof setTimeout>) => {
    const id = realSetTimeout(...args);
    startedTimeouts.push(id);
    return id;
  }) as typeof setTimeout;
});

afterEach(() => {
  globalThis.setInterval = realSetInterval;
  for (const id of startedIntervals.splice(0)) clearInterval(id);
  globalThis.setTimeout = realSetTimeout;
  for (const id of startedTimeouts.splice(0)) clearTimeout(id);
});

describe("Empire Overview startup", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    setReadyState("loading");
    installPage();
    installJQuery();
    installGrants();
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it(
    "REGRESSION: boots without throwing and injects the side-panel button " +
      "(the side-effect modules were missing from the import graph, so " +
      "`render.LoadCSS` did not exist and Init died before drawing anything)",
    async () => {
      await boot();
      expect(document.querySelectorAll("li.empire_Menu")).toHaveLength(1);
    },
  );

  it("installs the jQuery extensions the boot sequence calls", async () => {
    await boot();
    const $ = (globalThis as any).jQuery;
    expect(typeof $.mergeValues).toBe("function");
    expect(typeof $.exclusive).toBe("function");
    expect(typeof $.decodeUrlParam).toBe("function");
  });

  it("draws the board container", async () => {
    await boot();
    expect(document.querySelectorAll("#empireBoard").length).toBeGreaterThan(0);
  });

  it("renders the Resource tab", async () => {
    await boot();
    // `#ResTab` is the tab the board opens on, and the reason this script
    // exists: one row per town, wine stock and consumption among the columns.
    expect(document.querySelectorAll("#ResTab").length).toBe(1);
    expect(document.querySelectorAll("#ResTab tr").length).toBeGreaterThan(0);
  });

  it("stripes the bar of a store that has reached its cap, and only that one", async () => {
    await boot();
    const { events } = await import("./events");

    // Key 1 is wine (trade-good ordinal). No warehouse in this town, so the
    // cap is the town hall's alone; wine sits far above it, the rest below.
    events("ajaxResponse").pub([
      [
        "updateGlobalData",
        {
          backgroundData: { id: 297034 },
          headerData: {
            currentResources: {
              resource: 100,
              1: 1_000_000,
              2: 100,
              3: 100,
              4: 100,
            },
            resourceProduction: 0,
            producedTradegood: 1,
            wineSpendings: 0,
          },
        },
      ],
    ]);
    await new Promise((resolve) => setTimeout(resolve, 0));

    const bar = (resource: string) =>
      document.querySelector(
        `#ResTab tr[id^="resource_"] td.resource.${resource} div.progressbar div.ui-progressbar-value`,
      );
    expect(bar("wine")?.classList.contains("capped")).toBe(true);
    expect(bar("wood")?.classList.contains("capped")).toBe(false);
  });

  it(
    "REGRESSION: offers no update check — it read the ORIGINAL Empire " +
      "Overview's version on greasyfork and offered to install that over " +
      "this fork",
    async () => {
      await boot();
      // The Settings tab is drawn: its other buttons are there.
      expect(document.querySelector("#empire_Reset_Button")).not.toBeNull();
      expect(document.querySelector("#empire_Update_Button")).toBeNull();
      expect(document.querySelector("#empire_autoUpdates")).toBeNull();
    },
  );

  it(
    "takes its menu entry and its settings buttons' labels from the English " +
      "table in src/core/messages, not from text written into the code",
    async () => {
      // The instance `main.ts` is about to import: modules were reset for
      // this test, so a change here reaches the board and no other test.
      const { EMPIRE_OVERVIEW_EN } =
        await import("@core/messages/empire-overview");
      Object.assign(EMPIRE_OVERVIEW_EN, {
        board_name: "Tổng quan đế chế",
        reset_button: "Đặt lại",
        check_all: "Kiểm tất cả",
        check: "Kiểm",
      });

      await boot();

      expect(document.querySelector(".empire_Menu .namebox")?.textContent).toBe(
        "Tổng quan đế chế",
      );
      const button = (id: string) => document.querySelector(`#${id}`);
      expect(button("empire_Reset_Button")?.textContent).toBe("Đặt lại");
      expect(button("empire_CheckAll_Button")?.textContent).toBe("Kiểm tất cả");
      expect(
        button("empire_CheckAll_Button")?.getAttribute("data-tooltip"),
      ).toBe("Kiểm tất cả");
      expect(button("empire_Check_Button")?.textContent).toBe("Kiểm");
      expect(button("empire_Check_Button")?.getAttribute("data-tooltip")).toBe(
        "Kiểm",
      );
    },
  );

  it(
    "once its settings have loaded, puts the menu entry drawn before them in " +
      "the chosen language, and publishes its number separators for Send " +
      "Resources",
    async () => {
      // A language other than `en`, chosen before the board starts: its
      // menu entry is drawn (debug.ts) while the bundle loads, from `en`.
      const { Constant } = await import("./constants");
      const { EMPIRE_OVERVIEW_EN } =
        await import("@core/messages/empire-overview");
      expect(document.querySelector(".empire_Menu .namebox")?.textContent).toBe(
        "Empire Overview",
      );
      Constant.LanguageData.xx = {
        ...EMPIRE_OVERVIEW_EN,
        board_name: "Tổng quan đế chế",
        thousandSeperator: ".",
        decimalPoint: ",",
      };
      Constant.SettingData.languageChange.default = "xx";
      try {
        await boot();

        expect(
          document.querySelector(".empire_Menu .namebox")?.textContent,
        ).toBe("Tổng quan đế chế");
        expect((window as any).ikaBoardNumberFormat).toEqual({
          thousands: ".",
          decimal: ",",
        });
      } finally {
        delete (window as any).ikaBoardNumberFormat;
      }
    },
  );

  it("follows a change of language at once - choosing one reloads nothing", async () => {
    await boot();
    const { Constant } = await import("./constants");
    const { EMPIRE_OVERVIEW_EN } =
      await import("@core/messages/empire-overview");
    expect((window as any).ikaBoardNumberFormat).toEqual({
      thousands: ",",
      decimal: ".",
    });
    Constant.LanguageData.xx = {
      ...EMPIRE_OVERVIEW_EN,
      board_name: "Tổng quan đế chế",
      thousandSeperator: ".",
      decimalPoint: ",",
    };
    const select = document.querySelector<HTMLSelectElement>(
      "#empire_languageChange",
    )!;
    select.insertAdjacentHTML("beforeend", '<option value="xx">xx</option>');
    try {
      select.value = "xx";
      select.dispatchEvent(new Event("change", { bubbles: true }));

      expect(document.querySelector(".empire_Menu .namebox")?.textContent).toBe(
        "Tổng quan đế chế",
      );
      expect((window as any).ikaBoardNumberFormat).toEqual({
        thousands: ".",
        decimal: ",",
      });
    } finally {
      delete (window as any).ikaBoardNumberFormat;
    }
  });

  it("refuses to start, saying where to look, when jQuery is not there", async () => {
    const page = window as unknown as Record<string, unknown>;
    delete (globalThis as Record<string, unknown>).jQuery;
    delete page.jQuery;
    delete page.$;
    await expect(import("./jquery")).rejects.toThrow(
      "jQuery not found — check the @require lines in the userscript header",
    );
  });

  it(
    "REGRESSION: restores the open tab through the `active` option - the " +
      "game's jQuery UI 1.14 has no `select` method, the call threw in the " +
      "board's modelAvailable subscriber and the extension's board drew no figure",
    async () => {
      // jQuery UI 1.14's answer to a method it does not have.
      const calls: unknown[][] = [];
      (globalThis as any).jQuery.fn.tabs = function (...args: unknown[]) {
        calls.push(args);
        if (args[0] === "select")
          throw new Error("no such method 'select' for tabs widget instance");
        return this;
      };
      await boot();

      const { getBugs } = await import("@core/bug-report");
      expect(
        getBugs().filter((bug) => bug.message.includes("no such method")),
      ).toEqual([]);
      expect(
        calls.some(
          (args) =>
            args[0] === "option" && args[1] === "active" && args.length === 3,
        ),
      ).toBe(true);
    },
  );

  it("says a town's wineSpendings is net when it comes from headerData, and nothing for the page load's data", async () => {
    await boot();
    const { events } = await import("./events");
    const sources: unknown[] = [];
    const seen = (_id: unknown, _data: unknown, source: unknown) =>
      sources.push(source);
    events("updateCityData").sub(seen);
    events("ajaxResponse").pub([
      [
        "updateGlobalData",
        {
          backgroundData: { id: 297034 },
          headerData: { wineSpendings: 244, currentResources: {} },
        },
      ],
    ]);
    events("ajaxResponse").pub([["updateBackgroundData", { id: 297034 }]]);
    events("updateCityData").unsub(seen);

    expect(sources).toEqual([{ wineSpendingsNet: true }, undefined]);
  });

  it(
    "offers no Website or Report Bug button - both did nothing, Website " +
      "still pointing at the original's greasyfork page",
    async () => {
      await boot();
      expect(document.querySelector("#empire_Reset_Button")).not.toBeNull();
      expect(document.querySelector("#empire_Website_Button")).toBeNull();
      expect(document.querySelector("#empire_Bug_Button")).toBeNull();
    },
  );

  it(
    "saves a town the game has given no figures for as unmeasured, and the " +
      "town it has as measured - what Transport Settings reads for its dash",
    async () => {
      // A second own town, which no response below speaks for.
      (window as any).ikariam.model.relatedCityData.city_297035 = {
        id: 297035,
        name: "M-Corinth",
        coords: "[10:21] ",
        relationship: "ownCity",
      };
      await boot();
      const { events } = await import("./events");
      const { database } = await import("./database");
      events("ajaxResponse").pub([
        [
          "updateGlobalData",
          {
            backgroundData: { id: 297034 },
            headerData: {
              currentResources: {
                resource: 1834,
                1: 12000,
                2: 100,
                3: 100,
                4: 100,
              },
              resourceProduction: 0,
              producedTradegood: 1,
              wineSpendings: 0,
            },
          },
        ],
      ]);
      await new Promise((resolve) => setTimeout(resolve, 0));
      database.Save();

      const { readStoredStock } = await import("../send-resources/game-state");
      expect(readStoredStock("Smalldevil", "297034", "wood")).toBe(1834);
      expect(readStoredStock("Smalldevil", "297035", "wood")).toBeNull();
    },
  );

  it(
    "saves the fleets it sees at sea where Send Resources reads the wine " +
      "on its way to a town",
    async () => {
      await boot();
      const { database } = await import("./database");
      const { Movement } = await import("./models/movement");
      database.getGlobalData.addFleetMovement(
        new Movement({
          _id: 7001,
          _originCityId: 297034,
          _targetCityId: 297035,
          _arrivalTime: Date.now() + 3_600_000,
          _mission: "transport",
          _resources: {
            gold: 0,
            wood: 0,
            wine: 2500,
            marble: 0,
            glass: 0,
            sulfur: 0,
          },
        }),
      );
      database.Save();

      const { readBoardWineAtSea } =
        await import("../send-resources/game-state");
      expect(readBoardWineAtSea("Smalldevil", "297035")).toBe(2500);
      expect(readBoardWineAtSea("Smalldevil", "297034")).toBe(0);
    },
  );

  it(
    "marks a town it makes from nothing as unmeasured, until the game gives " +
      "a figure; a saved town keeps its figures",
    async () => {
      await boot();
      const { database } = await import("./database");

      const fresh = database.addCity(400001);
      const saved = JSON.parse(JSON.stringify(fresh));
      expect(saved._resources.wood._measured).toBe(false);
      expect(saved._resources.wine._measured).toBe(false);

      fresh._resources.wood.update(1834, 0.2, 0);
      expect(JSON.parse(JSON.stringify(fresh))._resources.wood._measured).toBe(
        true,
      );

      // Saved before the mark existed: no mark, so read as measured.
      const legacy = database.addCity(400002, {
        _id: 400002,
        _resources: { wood: { _current: 1834, _name: "wood" } },
      });
      expect(
        JSON.parse(JSON.stringify(legacy))._resources.wood,
      ).not.toHaveProperty("_measured");
      // ...and a saved unmeasured town stays unmeasured.
      const reloaded = database.addCity(400001, saved);
      expect(
        JSON.parse(JSON.stringify(reloaded))._resources.wine._measured,
      ).toBe(false);
    },
  );

  it(
    "REGRESSION: loads no script from ikalogs.ru, even with the IkaLogs " +
      "setting stored on, and offers no such setting",
    async () => {
      // Seeded before the entry point is evaluated: the board reads its
      // storage then. Spelled out here, as importing `./empire` on its own
      // runs into the import cycle the entry point orders.
      const { empireKeyPrefix } = await import("@core/storage");
      localStorage.setItem(
        empireKeyPrefix("Smalldevil") + "settings",
        JSON.stringify({
          version: 1.1831,
          onIkaLogs: { _name: "onIkaLogs", _value: true },
        }),
      );

      await boot();

      // The stored settings were read, the old switch with them.
      const { database } = await import("./database");
      expect(database.settings.onIkaLogs.value).toBe(true);
      const scripts = [...document.querySelectorAll("script")].map(
        (script) => script.src,
      );
      expect(scripts.filter((src) => src.includes("ikalogs"))).toEqual([]);
      // The Settings tab is drawn, without the IkaLogs checkbox.
      expect(document.querySelector("#empire_Reset_Button")).not.toBeNull();
      expect(document.querySelector("#empire_onIkaLogs")).toBeNull();
    },
  );

  it(
    "puts a sync mark in the Town header of all three town tables, and " +
      "spins it while Send Resources refreshes every town",
    async () => {
      await boot();
      const marks = document.querySelectorAll(
        "#ResTab th.city_name .empire_syncIndicator, " +
          "#BuildTab th.city_name .empire_syncIndicator, " +
          "#ArmyTab th.city_name .empire_syncIndicator",
      );
      expect(marks).toHaveLength(3);

      const board = document.querySelector("#empireBoard")!;
      document.dispatchEvent(new CustomEvent("ika:syncStarted"));
      expect(board.classList.contains("empire_syncing")).toBe(true);
      document.dispatchEvent(new CustomEvent("ika:syncFinished"));
      expect(board.classList.contains("empire_syncing")).toBe(false);
    },
  );

  it(
    "do not throw when the game's object is not there yet - a bug report " +
      "of 20/11 caught \"reading 'model'\" at load",
    async () => {
      await boot();
      const { ResourceProduction } = await import("./resource-production");
      const game = (window as any).ikariam;
      (window as any).ikariam = undefined;
      try {
        expect(() => ResourceProduction.updateProd()).not.toThrow();
      } finally {
        (window as any).ikariam = game;
      }
    },
  );

  it(
    "REGRESSION: wraps the game's updateGlobalData once the model comes, " +
      "when it was missing at DOM ready - it was never wrapped at all",
    async () => {
      await import("./main");
      const game = (window as any).ikariam;
      const model = game.model;
      game.model = undefined;
      setReadyState("complete");
      document.dispatchEvent(new Event("DOMContentLoaded"));
      await new Promise((resolve) => setTimeout(resolve, 0));

      const gameUpdate = vi.fn(() => "the game's answer");
      model.updateGlobalData = gameUpdate;
      game.model = model;
      const { events } = await import("./events");
      const { Constant } = await import("./constants");
      events(Constant.Events.MODEL_AVAILABLE).pub();

      expect(model.updateGlobalData).not.toBe(gameUpdate);
      expect(model.updateGlobalData({})).toBe("the game's answer");
      expect(gameUpdate).toHaveBeenCalledTimes(1);

      // Heard again: still one wrapper, which still reaches the game once.
      events(Constant.Events.MODEL_AVAILABLE).pub();
      model.updateGlobalData({});
      expect(gameUpdate).toHaveBeenCalledTimes(2);
      expect(model.ResourceProduction_updateGlobalData).toBe(gameUpdate);
    },
  );

  describe("the town tables' height", () => {
    const HEADER = 30;
    const ROW = 20;
    const FOOTER = 25;
    const TABLE_TOP = 100;

    /** happy-dom has no layout: give an element the box it would have. */
    function place(element: Element, top: number, height: number): void {
      element.getBoundingClientRect = () =>
        ({ top, bottom: top + height, height }) as DOMRect;
    }

    /**
     * A tab holding a town table laid out as the board draws it: header,
     * one row per town, then totals. Rows are placed one after another.
     */
    function townTab(towns: number, withTotals = true): HTMLElement {
      const panel = document.createElement("div");
      panel.innerHTML =
        `<table><thead><tr><th></th></tr></thead><tbody>` +
        `<tr><td></td></tr>`.repeat(towns) +
        `</tbody>${withTotals ? "<tfoot><tr><td></td></tr></tfoot>" : ""}</table>`;
      document.body.appendChild(panel);

      const table = panel.querySelector("table")!;
      const rowsEnd = TABLE_TOP + HEADER + towns * ROW;
      place(table, TABLE_TOP, rowsEnd + (withTotals ? FOOTER : 0) - TABLE_TOP);
      panel.querySelectorAll("tbody tr").forEach((row, index) => {
        place(row, TABLE_TOP + HEADER + index * ROW, ROW);
      });
      if (withTotals) place(table.querySelector("tfoot")!, rowsEnd, FOOTER);
      return panel;
    }

    it("shows the header, five towns and the totals, and scrolls the rest", async () => {
      await boot();
      const { fitTownRows } = await import("./render");
      const panel = townTab(8);

      fitTownRows(panel);

      expect(panel.style.maxHeight).toBe(`${HEADER + 5 * ROW + FOOTER}px`);
    });

    it("stops right after the fifth town on a tab without totals", async () => {
      await boot();
      const { fitTownRows } = await import("./render");
      const panel = townTab(8, false);

      fitTownRows(panel);

      expect(panel.style.maxHeight).toBe(`${HEADER + 5 * ROW}px`);
    });

    it("leaves a tab of five towns or fewer at its full height", async () => {
      await boot();
      const { fitTownRows } = await import("./render");
      const panel = townTab(5);
      panel.style.maxHeight = "90px";

      fitTownRows(panel);

      expect(panel.style.maxHeight).toBe("");
    });

    it("keeps the cap of a tab that is not on screen, which measures zero", async () => {
      await boot();
      const { fitTownRows } = await import("./render");
      const panel = townTab(8);
      panel.style.maxHeight = "155px";
      place(panel.querySelector("table")!, 0, 0);

      fitTownRows(panel);

      expect(panel.style.maxHeight).toBe("155px");
    });

    it("keeps the header and the totals in place while the towns scroll", async () => {
      await boot();
      const css = [...document.querySelectorAll("style")]
        .map((style) => style.textContent)
        .join("\n");
      expect(css).toContain("#empireBoard #ResTab > table > thead");
      expect(css).toContain("#empireBoard #ResTab > table > tfoot");
      expect(css).toMatch(/#empireBoard #ArmyTab \{\s*overflow-y: auto;/);
    });
  });

  describe("the wine warning", () => {
    /**
     * Boot, turn the warning on at 96 hours, feed the town one response with
     * this wine stock, production (per second) and consumption (per hour),
     * then redraw the Resource tab once.
     */
    async function renderWine(
      stock: number,
      productionPerSecond: number,
      consumptionPerHour: number,
    ) {
      await boot();
      const { events } = await import("./events");
      const { database } = await import("./database");
      const { render } = await import("./render");
      database.settings.wineWarningTime.value = 96;
      database.settings.wineWarning.value = false;
      // Cleared before the response, so every toast it and the redraw below
      // raise is counted — the board also redraws on its own as it records.
      document
        .querySelectorAll(".toastAlert")
        .forEach((toast) => toast.remove());

      events("ajaxResponse").pub([
        [
          "updateGlobalData",
          {
            backgroundData: { id: 297034 },
            headerData: {
              currentResources: {
                resource: 100,
                1: stock,
                2: 100,
                3: 100,
                4: 100,
              },
              resourceProduction: 0,
              producedTradegood: 1,
              tradegoodProduction: productionPerSecond,
              wineSpendings: consumptionPerHour,
            },
          },
        ],
      ]);
      await new Promise((resolve) => setTimeout(resolve, 0));
      render.updateResourceCounters(true);

      const cell = document.querySelector(
        `#ResTab tr[id^="resource_"] td.resource.wine span.emptytime`,
      );
      return {
        toasts: document.querySelectorAll(".toastAlert").length,
        text: cell?.textContent,
        red: cell?.classList.contains("Red"),
        /** Redraw again, as the 5 s refresh does; returns the toast count. */
        refresh: () => {
          render.updateResourceCounters(true);
          return document.querySelectorAll(".toastAlert").length;
        },
        database,
      };
    }

    it("warns about a town whose wine runs out within the threshold", async () => {
      const shown = await renderWine(50, 0, 100);
      expect(shown.toasts).toBe(1);
      expect(shown.red).toBe(true);
    });

    it(
      "REGRESSION: warns once per town, not on every 5 s refresh — and again " +
        "after the town has been back above the threshold",
      async () => {
        const shown = await renderWine(50, 0, 100);
        expect(shown.toasts).toBe(1);
        expect(shown.refresh()).toBe(1);
        expect(shown.refresh()).toBe(1);

        // Above the threshold (no threshold at all), then under it again.
        shown.database.settings.wineWarningTime.value = 0;
        expect(shown.refresh()).toBe(1);
        shown.database.settings.wineWarningTime.value = 96;
        expect(shown.refresh()).toBe(2);
      },
    );

    it(
      "REGRESSION: does not warn about a town whose wine is not going down " +
        "(no drain made the time to a full store 0, which is under any threshold)",
      async () => {
        const shown = await renderWine(500, 0, 0);
        expect(shown.toasts).toBe(0);
        expect(shown.text).toBe("");
        expect(shown.red).toBe(false);
      },
    );

    it(
      "REGRESSION: does not warn about a town that makes more wine than it " +
        "drinks (it used to warn on the time until the store is full)",
      async () => {
        const shown = await renderWine(500, 1, 0);
        expect(shown.toasts).toBe(0);
        expect(shown.text).toBe("");
        expect(shown.red).toBe(false);
      },
    );
  });

  it(
    "REGRESSION: still boots when the avatar block is missing (reading the " +
      "account name used to throw while the module graph was still " +
      "evaluating, i.e. before the diagnostics were installed)",
    async () => {
      document.querySelector(".avatarName")?.remove();
      await boot();
      expect(document.querySelectorAll("li.empire_Menu")).toHaveLength(1);
    },
  );

  it(
    "REGRESSION: one malformed ajax entry no longer takes down the whole " +
      "response — jQuery.Callbacks does not isolate subscribers, so a throw " +
      "here skipped every remaining entry plus parseViewData and " +
      "cityChanged, and the town that response described was never recorded",
    async () => {
      await boot();
      const { events } = await import("./events");

      const seen: unknown[] = [];
      events("updateCityData").sub((cityId: unknown) => seen.push(cityId));

      // Entries are processed from the END backwards, so the malformed one
      // goes last in the array to be hit FIRST — proving the good entry
      // after it still runs.
      expect(() =>
        events("ajaxResponse").pub([
          [
            "updateGlobalData",
            { backgroundData: { id: 297034 }, headerData: {} },
          ],
          ["updateBackgroundData"],
        ]),
      ).not.toThrow();

      expect(seen).toContain(297034);

      const reports = JSON.parse(localStorage.getItem("ikaBugReports") ?? "[]");
      expect(
        reports.some((r: any) =>
          String(r.message).includes("Malformed ajaxResponse entry"),
        ),
      ).toBe(true);
    },
  );

  it(
    "does not report `[name, null]` — the game sends `ingameCounterData` and " +
      "others that way after every town switch, and each one used to land " +
      "in the bug report as malformed",
    async () => {
      await boot();
      const { events } = await import("./events");

      const seen: unknown[] = [];
      events("updateCityData").sub((cityId: unknown) => seen.push(cityId));

      events("ajaxResponse").pub([
        [
          "updateGlobalData",
          { backgroundData: { id: 297034 }, headerData: {} },
        ],
        ["popupData", null],
        ["ingameCounterData", null],
      ]);

      expect(seen).toContain(297034);
      const reports = JSON.parse(localStorage.getItem("ikaBugReports") ?? "[]");
      expect(
        reports.filter((r: any) =>
          String(r.message).includes("Malformed ajaxResponse entry"),
        ),
      ).toEqual([]);
    },
  );
  it(
    "REGRESSION: opens a view the board asked for before the town switch " +
      "reloaded the page",
    async () => {
      sessionStorage.clear();
      sessionStorage.setItem(
        "ika_pendingBoardView",
        JSON.stringify({
          cityId: 297034,
          mainView: "city",
          params: { cityId: 297034, view: "townHall", position: 0 },
          savedAt: Date.now(),
        }),
      );
      const navigations: string[] = [];
      Object.defineProperty(document, "location", {
        configurable: true,
        get: () => window.location,
        set: (value: string) => void navigations.push(String(value)),
      });

      try {
        await boot();
      } finally {
        delete (document as any).location;
      }

      expect(navigations).toHaveLength(1);
      expect(navigations[0]).toContain("view=townHall");
      expect(navigations[0]).toContain("cityId=297034");
      expect(sessionStorage.getItem("ika_pendingBoardView")).toBeNull();
    },
  );

  it(
    "REGRESSION: empties the tooltip over a figure that has none - the " +
      "last hover's figures showed over it instead (an empty building " +
      "cell, the gold bar)",
    async () => {
      await boot();
      const { render } = await import("./render");
      const hover = (target: Element) =>
        render.toolTip.mouseOver({
          target,
          originalEvent: { shiftKey: false },
        });

      hover(document.querySelector("#ResTab td.resource.wine span.current")!);
      expect(render.toolTip.elem.html()).toContain("« In stock");

      hover(
        document.querySelector("#ResTab td.resource.gold div.progressbar")!,
      );
      expect(render.toolTip.elem.html()).toBe("");
    },
  );

  it(
    "REGRESSION: the research total's tooltip does not throw - it read " +
      "`maxSci` of a town where there is none (bug reports of 11/11 and " +
      "before: `maxSci` of null in getResearchTip)",
    async () => {
      await boot();
      const { render } = await import("./render");
      const total = document.querySelector("#t_research")!;

      expect(() => render.toolTip.dynamicTip(0, total)).not.toThrow();
    },
  );

  it(
    "REGRESSION: a full rebuild of the Build tab keeps the towns' names - " +
      "they were written into the old table, and the new one went in blank",
    async () => {
      await boot();
      const { render } = await import("./render");
      // The rows do not fit the columns: the table is rebuilt whole, as with
      // the alternative and compressed building lists both on.
      const row = vi
        .spyOn(render, "updateCityBuildingRow")
        .mockReturnValueOnce(false);
      try {
        render.updateCitiesBuildingData();
      } finally {
        row.mockRestore();
      }

      const name = document.querySelector(
        "#BuildTab #building_297034 td.city_name",
      );
      expect(name?.textContent).toContain("W-Athens");
    },
  );

  it(
    "REGRESSION: a population bar that went orange goes back - the class " +
      "names to remove were comma-separated, and jQuery removed none",
    async () => {
      await boot();
      const { render } = await import("./render");
      const { database } = await import("./database");
      const city = database.getCityFromId(297034);
      const bar = () =>
        render
          .getResourceRow(city)
          .find("td.population div.progressbarPop div.ui-progressbar-value");
      bar().addClass("warning");
      city._citizens = 1000;
      city._pop = { ...city._pop, currentPop: 500, maxPop: 1000 };

      render.setPopulationData(city);

      expect(bar().hasClass("warning")).toBe(false);
      expect(bar().hasClass("normal")).toBe(true);
    },
  );

  it(
    "REGRESSION: shows a town's research from a thousand an hour up - the " +
      "formatted figure was compared with 0, and the cell went blank",
    async () => {
      await boot();
      const { render } = await import("./render");
      const { database } = await import("./database");
      const city = database.getCityFromId(297034);
      Object.defineProperty(city.research, "getResearch", {
        configurable: true,
        get: () => 1234,
      });

      render.setResearchData(city);

      const cell = render.getResourceRow(city).find("td.research span").get(0);
      expect(cell.textContent).toContain("1,234");
    },
  );

  it(
    "REGRESSION: Shift+2 tells the board its tab changed, as a click on " +
      "the tab does - it switched the tab and nothing else",
    async () => {
      await boot();
      const { events } = await import("./events");
      const seen: unknown[] = [];
      events("tabChanged").sub((tab: unknown) => seen.push(tab));

      document.body.dispatchEvent(
        new KeyboardEvent("keydown", {
          keyCode: 50,
          which: 50,
          shiftKey: true,
          bubbles: true,
        } as KeyboardEventInit),
      );

      expect(seen).toEqual([1]);
    },
  );

  it(
    "REGRESSION: a town's name shows as text in its row's tooltips - " +
      "escaped once into the attribute, it came back out as markup when " +
      "the tooltip was shown",
    async () => {
      await boot();
      const { render } = await import("./render");
      const { database } = await import("./database");
      database.getCityFromId(297034)._name = '<img id="planted" src="x">';
      render.DrawTables();

      const carrying = Array.from(
        document.querySelectorAll("#empireBoard [data-tooltip]"),
      ).find((element) =>
        String(element.getAttribute("data-tooltip")).includes("planted"),
      )!;
      expect(carrying).toBeTruthy();
      render.toolTip.mouseOver({
        target: carrying,
        originalEvent: { shiftKey: false },
      });

      expect(render.toolTip.elem.find("#planted").length).toBe(0);
      expect(render.toolTip.elem.text()).toContain('<img id="planted"');
    },
  );

  it("summarises a resource on its stock figure, which showed no tooltip", async () => {
    await boot();
    const { render } = await import("./render");
    const { database } = await import("./database");
    const wine = database.getCityFromId(297034).getResource("wine");
    wine._current = 1200;
    wine._consumption = 100;

    const stock = document.querySelector(
      "#ResTab td.resource.wine span.current",
    )!;
    expect(stock.getAttribute("data-tooltip")).toBe("dynamic");

    const tip: string = render.toolTip.dynamicTip(297034, stock);
    expect(tip).toContain("icon_wine.png");
    expect(tip).toContain("« In stock");
    expect(tip).toContain("« Capacity");
    expect(tip).toContain("« Safe");
    expect(tip).toContain("« Consumption / 1h");
    expect(tip).toContain("« Empty in");

    // Gold has its own tooltips and no store.
    const gold = document.querySelector(
      "#ResTab td.resource.gold span.current",
    );
    expect(gold).toBeTruthy();
    expect(render.toolTip.dynamicTip(297034, gold)).toBe("");
  });

  describe("the quick upgrade button", () => {
    /**
     * W-Athens with an Academy at position 5, and a Build tab row holding
     * its cell. `upgradable` stands in for the board's own cost check,
     * which needs the full building tables and resources.
     */
    async function academyCell(state: { upgradable: boolean }) {
      const { render } = await import("./render");
      const { database } = await import("./database");
      const $ = (globalThis as any).jQuery;
      const city = database.getCityFromId(297034);
      const building = city.getBuildingFromPosition(5);
      building.update({ building: "academy", level: "5", name: "Academy" });
      Object.defineProperty(building, "isUpgradable", {
        get: () => state.upgradable,
      });
      const row = $(
        '<tr id="building_297034"><td class="building academy0"></td></tr>',
      ).appendTo($("#BuildTab table.buildings tbody"));
      const draw = () => render.updateCityBuildingPosition(city, 5, row);
      draw();
      return { city, row, draw };
    }

    const button = (row: any): HTMLButtonElement | undefined =>
      row.find("button.empire_quickUpgrade").get(0);

    it("shows only on a level the board shows as upgradable", async () => {
      await boot();
      const state = { upgradable: true };
      const { city, row, draw } = await academyCell(state);
      expect(button(row)).toBeTruthy();

      state.upgradable = false;
      draw();
      expect(button(row)).toBeUndefined();

      // Enough resources, but the town is building something else.
      state.upgradable = true;
      city.getBuildingFromPosition(6)._completionTime = Date.now() + 60_000;
      draw();
      expect(button(row)).toBeUndefined();
    });

    it(
      "upgrades that building in that town, locked until the game answers, " +
        "and says what came of it",
      async () => {
        let answer!: (outcome: unknown) => void;
        const upgradeBuildingNow = vi.fn(
          () => new Promise((resolve) => (answer = resolve)),
        );
        vi.doMock("@core/ikariam/http", async (importOriginal) => ({
          ...(await importOriginal<typeof import("@core/ikariam/http")>()),
          upgradeBuildingNow,
        }));
        try {
          await boot();
          const { row } = await academyCell({ upgradable: true });

          button(row)!.click();
          expect(upgradeBuildingNow).toHaveBeenCalledWith(297034, "academy", 5);
          expect(button(row)!.disabled).toBe(true);
          // A second click while waiting sends nothing.
          button(row)!.click();
          expect(upgradeBuildingNow).toHaveBeenCalledTimes(1);

          answer({ started: false, reason: "Not enough resources" });
          await vi.waitFor(() =>
            expect(document.body.textContent).toContain(
              "The game did not start the upgrade",
            ),
          );
          expect(document.body.textContent).toContain("Not enough resources");
          expect(button(row)!.disabled).toBe(false);
        } finally {
          vi.doUnmock("@core/ikariam/http");
        }
      },
    );

    it(
      "REGRESSION: stays locked when the cell is drawn again meanwhile - the " +
        "lock was on the button, and a redraw of the Build tab brought back a " +
        "live one that could send a second order",
      async () => {
        let answer!: (outcome: unknown) => void;
        const upgradeBuildingNow = vi.fn(
          () => new Promise((resolve) => (answer = resolve)),
        );
        vi.doMock("@core/ikariam/http", async (importOriginal) => ({
          ...(await importOriginal<typeof import("@core/ikariam/http")>()),
          upgradeBuildingNow,
        }));
        try {
          await boot();
          const { row, draw } = await academyCell({ upgradable: true });

          button(row)!.click();
          draw();
          expect(button(row)!.disabled).toBe(true);
          button(row)!.click();
          expect(upgradeBuildingNow).toHaveBeenCalledTimes(1);

          answer({ started: false, reason: "Not enough resources" });
          await vi.waitFor(() =>
            expect(document.body.textContent).toContain(
              "The game did not start the upgrade",
            ),
          );
          draw();
          expect(button(row)!.disabled).toBe(false);
        } finally {
          vi.doUnmock("@core/ikariam/http");
        }
      },
    );

    it(
      "REGRESSION: loads the town again once the upgrade has started, so the " +
        "cell shows it - the order's own response does not carry the town's " +
        "buildings, and the cell stayed idle and upgradable until a scan",
      async () => {
        let refreshed!: () => void;
        const upgradeBuildingNow = vi.fn(async () => ({
          started: true,
          reason: null,
        }));
        const fetchTown = vi.fn(
          () =>
            new Promise<unknown[]>(
              (resolve) => (refreshed = () => resolve([])),
            ),
        );
        vi.doMock("@core/ikariam/http", async (importOriginal) => ({
          ...(await importOriginal<typeof import("@core/ikariam/http")>()),
          upgradeBuildingNow,
          fetchTown,
        }));
        try {
          await boot();
          const { row } = await academyCell({ upgradable: true });

          button(row)!.click();
          await vi.waitFor(() =>
            expect(fetchTown).toHaveBeenCalledWith(297034),
          );
          expect(document.body.textContent).toContain("Upgrade started");
          // Still locked: until the refresh is in, the cell still reads as
          // upgradable, and a second click would send a second order.
          expect(button(row)!.disabled).toBe(true);

          refreshed();
          await vi.waitFor(() => expect(button(row)!.disabled).toBe(false));
        } finally {
          vi.doUnmock("@core/ikariam/http");
        }
      },
    );

    it("does not report a started upgrade as failed when the refresh fails", async () => {
      const upgradeBuildingNow = vi.fn(async () => ({
        started: true,
        reason: null,
      }));
      const fetchTown = vi.fn(async () => {
        throw new Error("HTTP 500");
      });
      vi.doMock("@core/ikariam/http", async (importOriginal) => ({
        ...(await importOriginal<typeof import("@core/ikariam/http")>()),
        upgradeBuildingNow,
        fetchTown,
      }));
      try {
        await boot();
        const { row } = await academyCell({ upgradable: true });

        button(row)!.click();
        await vi.waitFor(() => expect(button(row)!.disabled).toBe(false));
        expect(fetchTown).toHaveBeenCalledWith(297034);
        expect(document.body.textContent).toContain("Upgrade started");
        expect(document.body.textContent).not.toContain(
          "Upgrade request failed",
        );
      } finally {
        vi.doUnmock("@core/ikariam/http");
      }
    });
  });

  it(
    "REGRESSION: draws a town's name as text, never as markup - the name " +
      "comes from stored data, which an imported file fills",
    async () => {
      await boot();
      const { render } = await import("./render");
      const { database } = await import("./database");
      // The rows put the name inside `data-tooltip="…"`: a quote in it would
      // close the attribute and add any attribute after it.
      database.getCityFromId(297034)._name = 'x" data-planted="1';

      render.DrawTables();

      expect(document.querySelector("[data-planted]")).toBeNull();
    },
  );

  describe("a response or a subscriber that throws", () => {
    /** A town's global data, as a response carries it. */
    const townData = (id: number) => [
      "updateGlobalData",
      {
        backgroundData: { id, position: [] },
        headerData: {
          currentResources: { resource: 100, 1: 100, 2: 100, 3: 100, 4: 100 },
          resourceProduction: 0,
          producedTradegood: 1,
          wineSpendings: 0,
        },
      },
    ];

    /** What `core/ikariam/http.ts` announces for a response it fetched. */
    const announceFetched = (entries: unknown[]) =>
      document.dispatchEvent(
        new CustomEvent("ika:ajaxResponse", { detail: entries }),
      );

    const bugReports = (): string =>
      localStorage.getItem("ikaBugReports") ?? "[]";

    it(
      "REGRESSION: a subscriber that throws stops neither the others nor " +
        "any later publish - jQuery's Callbacks left `firing` set, and " +
        "queued every later publish on that topic for ever",
      async () => {
        await boot();
        const { events } = await import("./events");
        const seen: unknown[] = [];
        const recorder = (value: unknown) => seen.push(value);
        events("isolationProbe").sub(() => {
          throw new Error("subscriber failed");
        });
        events("isolationProbe").sub(recorder);

        events("isolationProbe").pub(1);
        events("isolationProbe").pub(2);
        expect(seen).toEqual([1, 2]);
        expect(bugReports()).toContain("subscriber failed");

        // `unsub` still finds a handler that was subscribed wrapped.
        events("isolationProbe").unsub(recorder);
        events("isolationProbe").pub(3);
        expect(seen).toEqual([1, 2]);
      },
    );

    it(
      "REGRESSION: subscribing something that is not a function is " +
        "skipped, as jQuery's Callbacks did - the isolating wrapper made " +
        "it throw on every publish",
      async () => {
        await boot();
        const { events } = await import("./events");
        const seen: unknown[] = [];
        events("nonFunctionProbe").sub(undefined);
        events("nonFunctionProbe").sub((value: unknown) => seen.push(value));

        events("nonFunctionProbe").pub(1);
        events("nonFunctionProbe").pub(2);

        expect(seen).toEqual([1, 2]);
        expect(bugReports()).not.toContain("event subscriber");
      },
    );

    it(
      "REGRESSION: a fetched Palace view - the quick upgrade on a Palace " +
        "cell - neither stops the board recording nor blanks the form of " +
        "government",
      async () => {
        await boot();
        const { events } = await import("./events");
        const { database } = await import("./database");
        const government = database.getGlobalData.getGovernmentType;
        const recorded: unknown[] = [];
        events("updateCityData").sub((id: unknown) => recorded.push(id));

        announceFetched([
          townData(297034),
          ["changeView", ["palace", "<div id='palace'></div>"]],
        ]);
        expect(database.getGlobalData.getGovernmentType).toBe(government);

        // The board still hears the next response.
        events("ajaxResponse").pub([townData(297034)]);
        expect(recorded).toEqual([297034, 297034]);
      },
    );

    it(
      "still reads a fetched Town Hall - a scan's request - from its " +
        "template data, without an 'Updated:' toast that has no town name",
      async () => {
        await boot();
        const { database } = await import("./database");

        announceFetched([
          townData(297034),
          ["changeView", ["townHall", ""]],
          [
            "updateTemplateData",
            {
              js_TownHallSatisfactionOverviewCultureBoniTreatyBonusValue: {
                text: "0",
              },
              js_TownHallPopulationGraphPriestCount: { text: "5" },
              js_TownHallPopulationGraphScientistCount: { text: "7" },
            },
          ],
        ]);

        expect(database.getCityFromId(297034)._priests).toBe(5);
        expect(document.body.textContent).not.toContain("Updated:");
      },
    );

    /**
     * The Troops in town view's two tables, laid out as the game draws them
     * (measured 04/12): cells 0 and 9 hold the player's name, the rest one
     * count per unit, in the positions `parseCityMilitary` reads.
     */
    const troopsView = (units: string[], ships: string[]) => {
      const table = (tab: string, counts: string[]) =>
        `<div id="${tab}"><div class="contentBox01h"><table><tr>` +
        counts.map((count) => `<td>${count}</td>`).join("") +
        `</tr></table></div></div>`;
      return table("tabUnits", units) + table("tabShips", ships);
    };
    const noUnits = () => Array.from({ length: 17 }, () => "0");
    const noShips = () => Array.from({ length: 13 }, () => "0");

    it(
      "reads a fetched Troops in town view - a scan's request - into the " +
        "town it was asked for, from the response's HTML and not the page",
      async () => {
        const page = (window as any).ikariam;
        page.model.relatedCityData.city_297035 = {
          id: 297035,
          name: "M-Corinth",
          coords: "[11:20] ",
          relationship: "ownCity",
        };
        // The page shows the player's own town's troops, other numbers.
        const onPage = noUnits();
        onPage[1] = "777";
        document.body.insertAdjacentHTML(
          "beforeend",
          troopsView(onPage, noShips()),
        );
        await boot();
        const { database } = await import("./database");
        // What the game's language sets; this page fixture leaves it out.
        database.getGlobalData.addLocalisedString("thousandSeperator", ",");
        const athensHoplites = database
          .getCityFromId(297034)
          .military.getUnits.getUnit("phalanx");

        const units = noUnits();
        units[0] = units[9] = "Player";
        units[1] = "1,250"; // Hoplite, with the thousands separator
        units[4] = "42"; // Swordsman
        const ships = noShips();
        ships[12] = "3"; // Tender
        announceFetched([
          townData(297035),
          ["changeView", ["cityMilitary", troopsView(units, ships)]],
        ]);

        const corinth = database.getCityFromId(297035).military.getUnits;
        expect(corinth.getUnit("phalanx")).toBe(1250);
        expect(corinth.getUnit("swordsman")).toBe(42);
        expect(corinth.getUnit("ship_tender")).toBe(3);
        expect(
          database.getCityFromId(297034).military.getUnits.getUnit("phalanx"),
        ).toBe(athensHoplites);
      },
    );

    it("still reads the Troops in town view the game draws from the page", async () => {
      const units = noUnits();
      units[1] = "64"; // Hoplite
      const ships = noShips();
      ships[1] = "5"; // Fire Ship
      document.body.insertAdjacentHTML("beforeend", troopsView(units, ships));
      await boot();
      const { database } = await import("./database");
      const { events } = await import("./events");

      events("ajaxResponse").pub([
        townData(297034),
        ["changeView", ["cityMilitary", ""]],
      ]);

      const athens = database.getCityFromId(297034).military.getUnits;
      expect(athens.getUnit("phalanx")).toBe(64);
      expect(athens.getUnit("ship_flamethrower")).toBe(5);
    });

    it(
      "reads a training batch past a thousand - the units' count went " +
        "through parseInt of a match array and read 1,234 as 1",
      async () => {
        await boot();
        const { database } = await import("./database");
        const { events } = await import("./events");
        document.body.insertAdjacentHTML(
          "beforeend",
          `<div id="unitConstructionList"><div class="army_wrapper">` +
            `<div class="army s301"></div><div class="unitcounttextlabel">1,234</div>` +
            `</div></div><div id="unitBuildCountDown">5m 10s</div>`,
        );

        events("ajaxResponse").pub([
          townData(297034),
          ["changeView", ["barracks", ""]],
          ["updateTemplateData", {}],
        ]);

        const training = database.getCityFromId(297034).military.armyTraining;
        expect(training.map((task: { units: unknown }) => task.units)).toEqual([
          { slinger: 1234 },
        ]);
      },
    );

    it(
      "reads a Town Hall's scientists past a thousand - a bare parseInt " +
        "stopped at the separator and read 1,234 as 1",
      async () => {
        await boot();
        const { database } = await import("./database");

        announceFetched([
          townData(297034),
          ["changeView", ["townHall", ""]],
          [
            "updateTemplateData",
            {
              js_TownHallSatisfactionOverviewCultureBoniTreatyBonusValue: {
                text: "0",
              },
              js_TownHallPopulationGraphPriestCount: { text: "5" },
              js_TownHallPopulationGraphScientistCount: { text: "1,234" },
            },
          ],
        ]);

        expect(database.getCityFromId(297034)._research._researchers).toBe(
          1234,
        );
      },
    );

    it("reads the units a barracks has past a thousand, separator dropped", async () => {
      await boot();
      const { database } = await import("./database");
      const { events } = await import("./events");

      events("ajaxResponse").pub([
        townData(297034),
        ["changeView", ["barracks", ""]],
        [
          "updateTemplateData",
          {
            js_barracksUnitClass0: { class: "unitinfo slinger" },
            js_barracksUnitUnitsAvailable0: { text: "1,234" },
          },
        ],
      ]);

      expect(
        database.getCityFromId(297034).military.getUnits.getUnit("slinger"),
      ).toBe(1234);
    });

    it("reads the units of an army on the move past a thousand, separator dropped", async () => {
      await boot();
      const { database } = await import("./database");
      const { events } = await import("./events");
      const row = "js_MilitaryMovementsEventRow7";

      events("ajaxResponse").pub([
        townData(297034),
        ["changeView", ["militaryAdvisor", ""]],
        [
          "updateTemplateData",
          {
            [row]: { class: "own" },
            [`${row}ArrivalTime`]: {
              countdown: { enddate: Math.floor(Date.now() / 1000) + 3600 },
            },
            [`${row}OriginLink`]: { href: "?view=island&cityId=297034" },
            [`${row}TargetLink`]: { href: "?view=island&cityId=297035" },
            [`${row}MissionIcon`]: { class: "mission deployarmy" },
            [`${row}Mission`]: { class: "arrow_right_green" },
            [`${row}UnitDetails`]: {
              appendElement: [{ class: "unit slinger", text: "1,234" }],
            },
          },
        ],
      ]);

      const movements = database.getGlobalData.fleetMovements;
      expect(movements).toHaveLength(1);
      expect(movements[0]._military.getUnit("slinger")).toBe(1234);
    });

    it(
      "REGRESSION: shows a town's action points alone when no maximum is " +
        'known - past Town Hall level 65 the cell read "N/undefined"',
      async () => {
        await boot();
        const { render } = await import("./render");
        const $ = (await import("./jquery")).default;
        const row = $('<tr><td><span class="ap"></span></td></tr>');

        render.setActionPoints(
          { getAvailableActions: 7, maxAP: undefined },
          row,
        );
        expect(row.find("span.ap").text()).toBe("7");

        render.setActionPoints({ getAvailableActions: 7, maxAP: 9 }, row);
        expect(row.find("span.ap").text()).toBe("7/9");
      },
    );

    it(
      "REGRESSION: a fetched town does not become the board's current " +
        "town - after a scan the board took the last town scanned for the " +
        "one on screen, after a quick upgrade the town upgraded",
      async () => {
        await boot();
        const { events } = await import("./events");
        const { ikariam } = await import("./game-api");
        const changes: unknown[] = [];
        events("cityChanged").sub((id: unknown) => changes.push(id));
        expect(ikariam.CurrentCityId).toBe(297034);

        announceFetched([townData(297035)]);
        expect(ikariam.CurrentCityId).toBe(297034);
        expect(changes).toEqual([]);

        // A response the game drew still moves it.
        events("ajaxResponse").pub([townData(297035)]);
        expect(ikariam.CurrentCityId).toBe(297035);
        expect(changes).toEqual([297035]);
      },
    );

    it(
      "REGRESSION: off the city view, a fetched town's data lands on that " +
        "town - on the island view it was credited to the selected town, " +
        "its island id overwritten with the other town's city id",
      async () => {
        const page = (window as any).ikariam;
        page.model.relatedCityData.city_297035 = {
          id: 297035,
          name: "M-Corinth",
          coords: "[11:20] ",
          relationship: "ownCity",
        };
        page.backgroundView = { id: "island" };
        await boot();
        const { database } = await import("./database");
        const athens = database.getCityFromId(297034);
        const corinth = database.getCityFromId(297035);
        const athensIsland = athens.getIslandID;

        announceFetched([
          [
            "updateGlobalData",
            {
              backgroundData: {
                id: 297035,
                name: "M-Corinth",
                islandId: "4412",
                islandXCoord: "42",
                islandYCoord: "97",
                position: [],
              },
              headerData: {
                currentResources: {
                  resource: 100,
                  1: 100,
                  2: 100,
                  3: 100,
                  4: 100,
                },
                resourceProduction: 0,
                producedTradegood: 1,
                wineSpendings: 0,
              },
            },
          ],
          ["changeView", ["townHall", ""]],
          [
            "updateTemplateData",
            {
              js_TownHallSatisfactionOverviewCultureBoniTreatyBonusValue: {
                text: "0",
              },
              js_TownHallPopulationGraphPriestCount: { text: "9" },
              js_TownHallPopulationGraphScientistCount: { text: "7" },
            },
          ],
        ]);

        expect(corinth._priests).toBe(9);
        expect(corinth.getIslandID).toBe(4412);
        expect(athens._priests).not.toBe(9);
        expect(athens.getIslandID).toBe(athensIsland);
        // Once read, the page is the island view of the selected town again.
        const { ikariam } = await import("./game-api");
        expect(ikariam.viewIsIsland).toBe(true);
        expect(ikariam.CurrentCityId).toBe(297034);
      },
    );

    it(
      "the game's upgrade button tolerates a provideFeedback entry with " +
        "nothing in it",
      async () => {
        await boot();
        const { events } = await import("./events");
        document.body.insertAdjacentHTML(
          "beforeend",
          '<a id="js_buildingUpgradeButton" ' +
            'href="?action=CityScreen&function=upgradeBuilding&cityId=297034&position=5">up</a>',
        );
        document.getElementById("js_buildingUpgradeButton")!.click();

        events("ajaxResponse").pub([["provideFeedback", null]]);

        const fromResponses = (
          JSON.parse(bugReports()) as { contexts?: { topic?: string }[] }[]
        ).filter((report) =>
          report.contexts?.some((context) => context.topic === "ajaxResponse"),
        );
        expect(fromResponses).toEqual([]);
      },
    );

    it(
      "REGRESSION: the game's real upgrade link does not make every later " +
        "response throw - it carries no `function` (measured 24/10), and the " +
        "click handler subscribed `undefined`",
      async () => {
        await boot();
        const { events } = await import("./events");
        document.body.insertAdjacentHTML(
          "beforeend",
          '<a id="js_buildingUpgradeButton" ' +
            'href="?action=UpgradeExistingBuilding&cityId=297034&position=5&level=9">up</a>',
        );
        document.getElementById("js_buildingUpgradeButton")!.click();

        events("ajaxResponse").pub([townData(297034)]);
        events("ajaxResponse").pub([townData(297034)]);

        expect(bugReports()).not.toContain("event subscriber");
      },
    );
  });

  it("records nothing in the bug reporter", async () => {
    await boot();
    const raw = localStorage.getItem("ikaBugReports");
    const reports = raw ? JSON.parse(raw) : [];
    expect(reports).toEqual([]);
  });
});

describe("readGameCount", () => {
  // Its own fresh board, as the other groups have: without it these tests
  // read the previous test's modules and storage, and passed or failed by
  // the order the file ran in.
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    setReadyState("loading");
    installPage();
    installJQuery();
    installGrants();
  });

  it("reads a count as the game writes it", async () => {
    await boot();
    const { readGameCount } = await import("./utils");

    expect(readGameCount("12")).toBe(12);
    expect(readGameCount("1,234")).toBe(1234);
    expect(readGameCount("  1,234\n")).toBe(1234);
    // Text before the number, as the training list's cells may carry.
    expect(readGameCount("x 1,234")).toBe(1234);
    // The menu bar abbreviates: the dot is a decimal point there.
    expect(readGameCount("1.2k")).toBe(1200);
    expect(readGameCount("12.3K")).toBe(12300);
  });

  it("gives NaN for no number, as parseInt did, so a caller's || 0 holds", async () => {
    await boot();
    const { readGameCount } = await import("./utils");

    expect(readGameCount("")).toBeNaN();
    expect(readGameCount("—")).toBeNaN();
    expect(readGameCount(undefined)).toBeNaN();
  });

  it("takes the game's own thousands separator when it is known", async () => {
    await boot();
    const { readGameCount } = await import("./utils");
    const { database } = await import("./database");

    database.getGlobalData.addLocalisedString("thousandSeperator", ".");

    expect(readGameCount("1.234")).toBe(1234);
    // There the comma is the decimal mark.
    expect(readGameCount("1,2k")).toBe(1200);
  });
});

describe("the day shown for a time", () => {
  const realTimeZone = process.env.TZ;

  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    setReadyState("loading");
    installPage();
    installJQuery();
    installGrants();
    process.env.TZ = "Asia/Ho_Chi_Minh";
  });

  afterEach(() => {
    if (realTimeZone === undefined) delete process.env.TZ;
    else process.env.TZ = realTimeZone;
  });

  /** The day word for `time`, with the clock at `now`. */
  async function dayOf(now: string, time: string): Promise<string> {
    await boot();
    const { Utils } = await import("./utils");
    const jq = (globalThis as any).jQuery;
    const realNow = jq.now;
    jq.now = () => Date.parse(now);
    try {
      return Utils.FormatFullTimeToDateString(Date.parse(time)).split(",")[0];
    } finally {
      jq.now = realNow;
    }
  }

  it(
    "REGRESSION: counts days from local midnight — in UTC+7, one in the " +
      "early hours of tomorrow read as today",
    async () => {
      const { Constant } = await import("./constants");
      const words = Constant.LanguageData.en;

      expect(
        await dayOf("2026-11-27T10:00:00+07:00", "2026-11-28T01:00:00+07:00"),
      ).toBe(words.tomorrow);
    },
  );

  it(
    "REGRESSION: counts days from local midnight — in UTC+7, one this " +
      "morning, seen before 07:00, read as tomorrow",
    async () => {
      const { Constant } = await import("./constants");
      const words = Constant.LanguageData.en;

      expect(
        await dayOf("2026-11-27T05:00:00+07:00", "2026-11-27T08:00:00+07:00"),
      ).toBe(words.today);
    },
  );
});

describe("responses to the game's own requests", () => {
  /**
   * The game's `executeAjaxRequest`, de-minified from the live page's source.
   *
   * With no callback it keeps ONE responder: the first response creates it and
   * every later one goes to its `parseResponse`. That singleton is what the
   * old hook broke by installing a fresh responder on every response.
   */
  function installGameController(jq: any) {
    const parsed: string[] = [];
    const responder = {
      parseResponse: (body: string) => void parsed.push(body),
    };
    const controller: any = {
      ajaxResponder: null,
      executeAjaxRequest(
        url: string,
        callback?: any,
        data?: unknown,
        async?: boolean,
      ) {
        const self = this;
        jq.ajax({
          async: async ?? true,
          type: "POST",
          url,
          data: data ?? null,
          success(body: string) {
            if (callback === undefined || callback === null) {
              if (self.ajaxResponder === null) {
                self.ajaxResponder = responder;
                parsed.push(body);
              } else {
                self.ajaxResponder.parseResponse(body);
              }
            } else {
              new callback(body);
            }
          },
        });
      },
    };
    (window as any).ikariam.controller = controller;
    return { controller, responder, parsed };
  }

  /** Answer every jQuery request with `body`, without touching the network. */
  function answerAllRequestsWith(jq: any, body: string): void {
    jq.ajaxTransport("+*", () => ({
      send: (_headers: unknown, complete: any) =>
        complete(200, "OK", { text: body }),
      abort: () => undefined,
    }));
  }

  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    setReadyState("loading");
    installPage();
    installJQuery();
    installGrants();
  });

  it(
    "REGRESSION: leave the game's own responder in charge — the hook used to " +
      "swap in a fresh responder on every response, so the game's singleton " +
      "never parsed another one and the header kept the old resource and " +
      "idle-ship counts after a manual shipment",
    async () => {
      const jq = (globalThis as any).jQuery;
      const game = installGameController(jq);
      await boot();

      const body = JSON.stringify([
        [
          "updateGlobalData",
          { headerData: {}, backgroundData: { id: 297034 } },
        ],
      ]);
      answerAllRequestsWith(jq, body);

      // What a submitted form does: `ajaxHandlerCallFromForm` passes `null`.
      (window as any).ikariam.controller.executeAjaxRequest(
        "index.php",
        null,
        "a=1&ajax=1",
        true,
      );
      (window as any).ikariam.controller.executeAjaxRequest(
        "index.php",
        null,
        "a=2&ajax=1",
        true,
      );
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect(game.controller.ajaxResponder).toBe(game.responder);
      expect(game.parsed).toEqual([body, body]);
    },
  );

  it("still hand every response array to the board", async () => {
    const jq = (globalThis as any).jQuery;
    installGameController(jq);
    await boot();
    const { events } = await import("./events");

    const seen: unknown[] = [];
    events("updateCityData").sub((cityId: unknown) => seen.push(cityId));

    answerAllRequestsWith(
      jq,
      JSON.stringify([
        [
          "updateGlobalData",
          { headerData: {}, backgroundData: { id: 297034 } },
        ],
      ]),
    );
    (window as any).ikariam.controller.executeAjaxRequest(
      "index.php?view=city&ajax=1",
    );
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(seen).toContain(297034);
  });

  it("ignores a response that is not a game response array", async () => {
    const jq = (globalThis as any).jQuery;
    installGameController(jq);
    await boot();
    const { events } = await import("./events");

    const published: unknown[] = [];
    events("ajaxResponse").sub((entries: unknown) => published.push(entries));

    answerAllRequestsWith(jq, "<html>login</html>");
    (window as any).ikariam.controller.executeAjaxRequest("index.php");
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(published).toEqual([]);
  });
});

describe("the wrapper around the game's updateGlobalData", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    setReadyState("loading");
    installPage();
    installJQuery();
    installGrants();
  });

  it(
    "REGRESSION: hands the game every argument and its return value — the " +
      "wrapper forwarded only the first and returned nothing, and the header " +
      "stopped refreshing after a manual shipment",
    async () => {
      const gameUpdate = vi.fn(() => "game result");
      (window as any).ikariam.model.updateGlobalData = gameUpdate;
      await boot();

      const dataSet = { producedTradegood: 1 };
      const result = (window as any).ikariam.model.updateGlobalData(
        dataSet,
        "second",
        "third",
      );

      expect(gameUpdate).toHaveBeenCalledWith(dataSet, "second", "third");
      expect(result).toBe("game result");
    },
  );

  it("still runs the game's update when there is no data set", async () => {
    const gameUpdate = vi.fn();
    (window as any).ikariam.model.updateGlobalData = gameUpdate;
    await boot();

    expect(() =>
      (window as any).ikariam.model.updateGlobalData(undefined),
    ).not.toThrow();
    expect(gameUpdate).toHaveBeenCalledTimes(1);
  });

  it(
    "REGRESSION: starts while the game's object is not there yet — " +
      "wrapping its update threw in the ready handler, and the handlers " +
      "after it did not run",
    async () => {
      delete (window as any).ikariam.model;
      await import("./main");
      let laterHandlerRan = false;
      (globalThis as any).jQuery(() => {
        laterHandlerRan = true;
      });
      const errors: unknown[] = [];
      const onError = (event: ErrorEvent) => errors.push(event.error);
      window.addEventListener("error", onError);

      let thrown: unknown = null;
      try {
        await boot();
      } catch (e) {
        thrown = e;
      }
      window.removeEventListener("error", onError);

      expect(thrown).toBeNull();
      expect(errors).toEqual([]);
      expect(laterHandlerRan).toBe(true);
    },
  );

  it(
    "REGRESSION: starts while the game's own object is not there at all — " +
      "checking whether its ajax could be hooked threw, and the startup " +
      "stopped trying",
    async () => {
      const game = (window as any).ikariam;
      delete (window as any).ikariam;
      const { events } = await import("./events");
      const { Constant } = await import("./constants");
      const announced = vi.fn();
      events(Constant.Events.MODEL_AVAILABLE).sub(announced);

      let thrown: unknown = null;
      try {
        await boot();
      } catch (e) {
        thrown = e;
      }
      expect(thrown).toBeNull();
      // Still trying: the board starts once the object is there.
      (window as any).ikariam = game;
      await new Promise((resolve) => realSetTimeout(resolve, 1100));

      expect(announced).toHaveBeenCalledTimes(1);
    },
  );

  it(
    "REGRESSION: draws the board when the towns appear a moment after the " +
      "game's object — the model counted as announced once seen, and the " +
      "board was never drawn",
    async () => {
      const model = (window as any).ikariam.model;
      const towns = model.relatedCityData;
      delete model.relatedCityData;
      const { events } = await import("./events");
      const { Constant } = await import("./constants");
      const announced = vi.fn();
      events(Constant.Events.MODEL_AVAILABLE).sub(announced);

      await boot();
      expect(announced).not.toHaveBeenCalled();
      model.relatedCityData = towns;
      await new Promise((resolve) => realSetTimeout(resolve, 1100));

      expect(announced).toHaveBeenCalledTimes(1);
    },
  );

  it("calls the game's update on the model", async () => {
    let receiver: unknown;
    (window as any).ikariam.model.updateGlobalData = function (this: unknown) {
      receiver = this;
    };
    await boot();

    const detached = (window as any).ikariam.model.updateGlobalData;
    detached({ producedTradegood: 1 });

    expect(receiver).toBe((window as any).ikariam.model);
  });
});

describe("responses fetched over http", () => {
  beforeEach(() => {
    vi.resetModules();
    localStorage.clear();
    setReadyState("loading");
    installPage();
    installJQuery();
    installGrants();
  });

  it(
    "reach the board recorder even though the fetch happens in the other " +
      "script's bundle - the board records from the ajaxResponse event, which " +
      "the game's own ajax hook publishes, and a plain fetch does not go " +
      "through that hook",
    async () => {
      await boot();

      const { events } = await import("./events");

      // Send Resources is a SEPARATE BUNDLE with its own copy of the http
      // module, and it is the only thing that calls `fetchTown`. Resetting the
      // registry here reproduces that: without it this test shared one module
      // instance between subscriber and caller, passed, and said nothing about
      // the shipped code — where the two copies never met and a scan updated
      // nothing.
      vi.resetModules();
      const { fetchTown, resetHttpState } = await import("@core/ikariam/http");
      resetHttpState();

      const seen: unknown[] = [];
      events("updateCityData").sub((cityId: unknown) => seen.push(cityId));

      // Shaped like the response the live probe returned.
      (globalThis as any).fetch = vi.fn(async () => ({
        ok: true,
        status: 200,
        headers: { get: () => "text/html; charset=UTF-8" },
        text: async () =>
          JSON.stringify([
            [
              "updateGlobalData",
              {
                actionRequest: "x",
                headerData: {},
                backgroundData: { id: 297034, position: [] },
              },
            ],
          ]),
      }));

      await fetchTown(297034);

      expect(seen).toContain(297034);
    },
  );

  it(
    "REGRESSION: a scan's response arriving after a shipment is sent does " +
      "not stand in for the shipment's answer — the board stopped waiting " +
      "for it, and the shipment was never recorded",
    async () => {
      await boot();
      const { events } = await import("./events");
      const { ikariam, FETCHED_RESPONSE } = await import("./game-api");
      const recorded = vi.fn(() => "form contents");
      ikariam.transportFormSubmitted = recorded;
      const form = document.createElement("form");
      form.id = "transportForm";

      events("formSubmit").pub(form);
      events("ajaxResponse").pub(
        [["provideFeedback", [{ type: 1 }]]],
        FETCHED_RESPONSE,
      );
      events("ajaxResponse").pub([["provideFeedback", [{ type: 10 }]]]);

      expect(recorded).toHaveBeenLastCalledWith("form contents");
    },
  );
});
