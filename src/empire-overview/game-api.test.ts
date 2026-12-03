/**
 * @vitest-environment-options { "url": "https://s303-en.ikariam.gameforge.com/?view=city" }
 *
 * `constants.ts` derives the default language from the host, so the URL has
 * to look like a real world.
 */
import { createRequire } from "node:module";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const require_ = createRequire(import.meta.url);

let ikariam: any;

/** Ajax navigations, captured from `document.location = "javascript:..."`. */
let ajaxCalls: string[];
/** Full page loads, captured from `window.location.assign`. */
let pageLoads: string[];
/** City ids submitted through the game's change-city form. */
let formSwitches: string[];

/** The game's town dropdown, as the live page renders it. */
function townDropdown(): string {
  return (
    `<div id="dropDown_js_citySelectContainer"><div class="bg"><ul>` +
    `<li selectvalue="297034" class="ownCity"><a title="W-Athens"> W-Athens</a></li>` +
    `<li selectvalue="297035" class="ownCity"><a title="M-Corinth"> M-Corinth</a></li>` +
    `</ul></div></div>`
  );
}

function setBreadcrumb(name: string): void {
  document.querySelector("#js_cityBread")!.innerHTML = name;
}

beforeEach(async () => {
  vi.useFakeTimers();
  localStorage.clear();
  document.body.innerHTML =
    `<div class="avatarName"><a class="noViewParameters" title="tester"></a></div>` +
    `<div id="js_cityBread">W-Athens</div>` +
    townDropdown() +
    // The form the dropdown submits to change town.
    `<form id="changeCityForm"><input id="js_cityIdOnChange" name="cityId" value="297034"/></form>`;

  const mod = require_("jquery");
  const jq = typeof mod.fn === "undefined" ? mod(window) : mod;
  (globalThis as any).jQuery = jq;
  (globalThis as any).unsafeWindow = window;
  (window as any).ikariam = {
    backgroundView: { id: "city" },
    model: {
      actionRequest: "token",
      relatedCityData: {
        selectedCity: "city_297034",
        city_297034: { id: 297034, name: "W-Athens" },
        city_297035: { id: 297035, name: "M-Corinth" },
      },
    },
  };

  ajaxCalls = [];
  pageLoads = [];
  formSwitches = [];
  (window as any).ajaxHandlerCallFromForm = (form: HTMLFormElement) => {
    if (form.id === "changeCityForm") {
      formSwitches.push(
        (form.querySelector("#js_cityIdOnChange") as HTMLInputElement).value,
      );
    }
    return false;
  };
  Object.defineProperty(document, "location", {
    configurable: true,
    get: () => window.location,
    set: (value: string) => void ajaxCalls.push(String(value)),
  });
  vi.spyOn(window.location, "assign").mockImplementation((url) => {
    pageLoads.push(String(url));
  });

  // `constants` and `game-api` import each other; entering through
  // `constants` is the order `main.ts` relies on.
  await import("./jquery-ext");
  await import("./constants");
  ikariam = (await import("./game-api")).ikariam;
  ikariam._currentCity = null;
});

afterEach(() => {
  // Tests fake an in-flight request by raising the counter; never leak it.
  (window as any).jQuery.active = 0;
  vi.useRealTimers();
  vi.restoreAllMocks();
  delete (document as any).location;
});

describe("loadUrl to another town from the city view", () => {
  const sawMill = {
    cityId: 297035,
    view: "resource",
    type: "resource",
    islandId: 55,
  };

  it(
    "REGRESSION: switches town through the game's change-city form before " +
      "opening the view — changeCurrentCity over ajax moved the dropdown but " +
      "left the old town's buildings on screen",
    async () => {
      ikariam.loadUrl(true, "city", sawMill);

      expect(formSwitches).toEqual(["297035"]);
      // Nothing is opened until the town has actually switched.
      expect(ajaxCalls).toEqual([]);

      setBreadcrumb("M-Corinth");
      await vi.advanceTimersByTimeAsync(100);
      expect(ajaxCalls).toEqual([]);

      // ...and had time to draw.
      await vi.advanceTimersByTimeAsync(1200);
      expect(ajaxCalls).toHaveLength(1);
      expect(ajaxCalls[0]).toContain("view=resource");
      expect(ajaxCalls[0]).toContain("cityId=297035");
      expect(ajaxCalls[0]).not.toContain("changeCurrentCity");
      expect(pageLoads).toEqual([]);
    },
  );

  it(
    "REGRESSION: sees the switch land when the dropdown shows coordinates — " +
      "the target was read from the dropdown's title, which the breadcrumb " +
      "never matches, so every switch timed out into a full page load",
    async () => {
      // Live markup with the game's "show coordinates" option on (26/09).
      document.querySelector("#dropDown_js_citySelectContainer ul")!.innerHTML =
        `<li selectvalue="297034" class="ownCity coords"><a title="[41:98]  W-Athens"> [41:98]  W-Athens</a></li>` +
        `<li selectvalue="297035" class="ownCity coords"><a title="[42:96]  M-Corinth"> [42:96]  M-Corinth</a></li>`;

      ikariam.loadUrl(true, "city", sawMill);
      expect(formSwitches).toEqual(["297035"]);

      setBreadcrumb("M-Corinth");
      await vi.advanceTimersByTimeAsync(1300);
      expect(ajaxCalls).toHaveLength(1);
      expect(ajaxCalls[0]).toContain("view=resource");
      expect(pageLoads).toEqual([]);
    },
  );

  it(
    "REGRESSION: waits for the game to finish loading before opening the " +
      "view — opening it on a flat delay let the rest of the switch arrive " +
      "afterwards and close the dialog that had just opened",
    async () => {
      const pageJQuery = (window as any).jQuery;
      ikariam.loadUrl(true, "city", sawMill);

      setBreadcrumb("M-Corinth");
      pageJQuery.active = 1;
      await vi.advanceTimersByTimeAsync(3_000);
      expect(ajaxCalls).toEqual([]);

      pageJQuery.active = 0;
      await vi.advanceTimersByTimeAsync(1_100);
      expect(ajaxCalls).toEqual([]);
      await vi.advanceTimersByTimeAsync(200);
      expect(ajaxCalls).toHaveLength(1);
      expect(ajaxCalls[0]).toContain("view=resource");
    },
  );

  it("treats a visible loading indicator as still loading", async () => {
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="loadingPreview" style="display: block"></div>`,
    );
    ikariam.loadUrl(true, "city", sawMill);

    setBreadcrumb("M-Corinth");
    await vi.advanceTimersByTimeAsync(3_000);
    expect(ajaxCalls).toEqual([]);

    document.getElementById("loadingPreview")!.style.display = "none";
    await vi.advanceTimersByTimeAsync(1_300);
    expect(ajaxCalls).toHaveLength(1);
  });

  it(
    "opens the view without reloading when the town switched but the game " +
      "never went quiet before the timeout",
    async () => {
      const pageJQuery = (window as any).jQuery;
      ikariam.loadUrl(true, "city", sawMill);

      setBreadcrumb("M-Corinth");
      pageJQuery.active = 1;
      await vi.advanceTimersByTimeAsync(15_200);

      expect(pageLoads).toEqual([]);
      expect(ajaxCalls).toHaveLength(1);
      expect(ajaxCalls[0]).not.toContain("changeCurrentCity");
      pageJQuery.active = 0;
    },
  );

  it("falls back to a full page load when the switch never lands", async () => {
    ikariam.loadUrl(true, "city", sawMill);

    await vi.advanceTimersByTimeAsync(15_200);

    expect(ajaxCalls).toEqual([]);
    expect(pageLoads).toHaveLength(1);
    expect(pageLoads[0]).toContain("changeCurrentCity");
    expect(pageLoads[0]).toContain("cityId=297035");
  });

  it(
    "REGRESSION: does not click the dropdown entry — a click on its link " +
      "does not switch town, so every board button waited out the timeout",
    async () => {
      const clicked = vi.fn();
      document
        .querySelector('li[selectvalue="297035"] > a')!
        .addEventListener("click", clicked);

      ikariam.loadUrl(true, "city", sawMill);

      expect(clicked).not.toHaveBeenCalled();
      expect(formSwitches).toEqual(["297035"]);
    },
  );

  it("keeps the original path when the page has no change-city form", async () => {
    document.querySelector("#changeCityForm")!.remove();

    ikariam.loadUrl(true, "city", sawMill);

    expect(formSwitches).toEqual([]);
    expect(ajaxCalls).toHaveLength(1);
    expect(ajaxCalls[0]).toContain("changeCurrentCity");
  });

  it("keeps the original path for a town the dropdown does not list", async () => {
    ikariam.loadUrl(true, "city", { ...sawMill, cityId: 999999 });

    expect(ajaxCalls).toHaveLength(1);
    expect(ajaxCalls[0]).toContain("changeCurrentCity");
  });
});

describe("a view asked for across a switch that reloads the page", () => {
  const sawMill = {
    cityId: 297035,
    view: "resource",
    type: "resource",
    islandId: 55,
  };

  /** What the reload leaves: the same tab storage, the new town selected. */
  async function reloadInto(cityId: number, townName: string): Promise<any> {
    (window as any).ikariam.model.relatedCityData.selectedCity =
      `city_${cityId}`;
    setBreadcrumb(townName);
    ajaxCalls.length = 0;
    vi.resetModules();
    await import("./jquery-ext");
    await import("./constants");
    const fresh = (await import("./game-api")).ikariam;
    fresh._currentCity = null;
    return fresh;
  }

  beforeEach(() => sessionStorage.clear());

  it(
    "REGRESSION: opens the view once the new page is up — the switch reloads " +
      "the whole page on the live game, the wait for it died with the old " +
      "page, and the board landed in the right town with no dialog",
    async () => {
      ikariam.loadUrl(true, "city", sawMill);
      expect(formSwitches).toEqual(["297035"]);

      const fresh = await reloadInto(297035, "M-Corinth");
      fresh.openPendingView();

      expect(ajaxCalls).toHaveLength(1);
      expect(ajaxCalls[0]).toContain("view=resource");
      expect(ajaxCalls[0]).toContain("cityId=297035");
      expect(ajaxCalls[0]).not.toContain("changeCurrentCity");
    },
  );

  it("does not open it a second time when the switch landed without a reload", async () => {
    ikariam.loadUrl(true, "city", sawMill);
    setBreadcrumb("M-Corinth");
    await vi.advanceTimersByTimeAsync(1300);
    expect(ajaxCalls).toHaveLength(1);

    ikariam.openPendingView();
    expect(ajaxCalls).toHaveLength(1);
  });

  it("drops a view meant for another town", async () => {
    ikariam.loadUrl(true, "city", sawMill);

    const fresh = await reloadInto(297034, "W-Athens");
    fresh.openPendingView();

    expect(ajaxCalls).toEqual([]);
    expect(sessionStorage.length).toBe(0);
  });

  it("drops one left over from long ago", async () => {
    ikariam.loadUrl(true, "city", sawMill);
    await vi.advanceTimersByTimeAsync(60_000);

    const fresh = await reloadInto(297035, "M-Corinth");
    fresh.openPendingView();

    expect(ajaxCalls).toEqual([]);
  });
});

describe("loadUrl that only changes town", () => {
  it(
    "keeps the original single request for a town name, which has always " +
      "redrawn the new town — Send Resources switches town through it",
    async () => {
      ikariam.loadUrl(true, "city", { cityId: 297035 });

      expect(formSwitches).toEqual([]);
      expect(ajaxCalls).toHaveLength(1);
      expect(ajaxCalls[0]).toContain("changeCurrentCity");
      expect(ajaxCalls[0]).toContain("cityId=297035");
    },
  );
});

describe("loadUrl without a town switch", () => {
  it("opens a view of the current town straight away", async () => {
    const clicked = vi.fn();
    document
      .querySelector('li[selectvalue="297034"] > a')!
      .addEventListener("click", clicked);

    ikariam.loadUrl(true, "city", {
      cityId: 297034,
      view: "townHall",
      position: 0,
    });

    expect(clicked).not.toHaveBeenCalled();
    expect(ajaxCalls).toHaveLength(1);
    expect(ajaxCalls[0]).toContain("view=townHall");
    expect(ajaxCalls[0]).not.toContain("changeCurrentCity");
  });

  it("leaves a jump to another view type to the original full page load", async () => {
    ikariam.loadUrl(true, "island", { cityId: 297035, view: "island" });

    expect(ajaxCalls).toEqual([]);
    expect(pageLoads).toHaveLength(1);
    expect(pageLoads[0]).toContain("backgroundView=island");
  });
});

describe("the Finances view", () => {
  it(
    "REGRESSION: tells the board its totals changed — they were published " +
      "under a name nothing listened to, so they were neither redrawn nor " +
      "saved",
    async () => {
      const { events } = await import("./events");
      const { Constant } = await import("./constants");
      const { database } = await import("./database");
      database.cities = {};
      document.body.insertAdjacentHTML(
        "beforeend",
        `<div id="finances"><table><tbody>` +
          `<tr class="bottomLine"><td></td><td>100</td></tr>`.repeat(4) +
          `</tbody></table></div>`,
      );
      const told = vi.fn();
      events(Constant.Events.GLOBAL_UPDATED).sub(told);

      ikariam.parseFinances([]);

      expect(told).toHaveBeenCalledWith({ finances: true });
    },
  );
});

describe("the Finances view: each row to its town", () => {
  it("goes by the town named in the row's first cell, not by the row's place", async () => {
    const { database } = await import("./database");
    const town = (id: number, name: string) => ({
      getId: id,
      getName: name,
      updateIncome: vi.fn(() => false),
      updateExpenses: vi.fn(() => false),
    });
    const athens = town(101, "A-Town");
    const corinth = town(102, "B-Town");
    database.cities = { 101: athens, 102: corinth } as never;
    document.body.insertAdjacentHTML(
      "beforeend",
      `<div id="finances"><table class="table01"><tbody>` +
        `<tr><th></th><th>Income</th><th>Scientists</th><th>Result</th></tr>` +
        // Listed the other way round from the board.
        `<tr><td>B-Town</td><td>820</td><td>-310</td><td>510</td></tr>` +
        `<tr><td> A-Town </td><td>1500</td><td>-420</td><td>1080</td></tr>` +
        `<tr><td>Increased Gold Receipts</td><td>0</td><td></td><td></td></tr>` +
        `<tr><td></td><td>2320</td><td>-730</td><td>1590</td></tr>` +
        `</tbody></table>` +
        `<table><tbody>` +
        `<tr class="bottomLine"><td></td><td>100</td></tr>`.repeat(4) +
        `</tbody></table></div>`,
    );

    ikariam.parseFinances(
      document.querySelectorAll("#finances table.table01 tr"),
    );

    expect(athens.updateIncome).toHaveBeenCalledWith(1500);
    expect(athens.updateExpenses).toHaveBeenCalledWith(-420);
    expect(corinth.updateIncome).toHaveBeenCalledWith(820);
    expect(corinth.updateExpenses).toHaveBeenCalledWith(-310);
    expect(athens.updateIncome).toHaveBeenCalledTimes(1);
    expect(corinth.updateIncome).toHaveBeenCalledTimes(1);
  });
});

describe("the cultural goods view", () => {
  it(
    "REGRESSION: passes over a town the board does not have — it threw, " +
      "and the towns already updated were not redrawn",
    async () => {
      const { events } = await import("./events");
      const { Constant } = await import("./constants");
      const { database } = await import("./database");
      database.cities = {
        297034: { _culturalGoods: 0 },
        297035: { _culturalGoods: 0 },
      };
      const told: unknown[] = [];
      events(Constant.Events.CITY_UPDATED).sub((cityId: unknown) =>
        told.push(cityId),
      );

      ikariam.parseCulturalPossessions(
        "goodscity_297034 iniValue : 3 goodscity_999999 iniValue : 5 " +
          "goodscity_297035 iniValue : 4",
      );

      expect(database.cities[297035]._culturalGoods).toBe(4);
      expect(told).toEqual(["297034", "297035"]);
    },
  );
});
