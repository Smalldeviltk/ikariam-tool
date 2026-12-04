import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// Every request a probe sends; answered per test. The rest of the module is real.
const { ikariamRequest } = vi.hoisted(() => ({ ikariamRequest: vi.fn() }));
vi.mock("@core/ikariam/http", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@core/ikariam/http")>()),
  ikariamRequest,
}));

import { DIALOG_ID } from "@core/ikariam/selectors";
import {
  PAGE_LIFECYCLE_KEY,
  POPUP_WIDTHS_KEY,
  PROBES,
  recordPageLoad,
  recordPopupWidths,
  runDebugProbes,
  type ProbeContext,
} from "./debug-crawl";

const HOLD_LINE_ID = "ikaPirateHold";

function context(overrides: Partial<ProbeContext> = {}): ProbeContext {
  return {
    requestsRefused: null,
    tokens: new Set<string>(),
    queueHeldLineId: HOLD_LINE_ID,
    accountName: "tester",
    ...overrides,
  };
}

/** The game's model, as the page carries it. */
function setModel(model: Record<string, unknown> | null): void {
  Object.assign(window, { ikariam: model === null ? undefined : { model } });
}

/** A synthetic city view: a Wine Press at level 12 and a Forester's House. */
const CITY_VIEW =
  `<div id="position3" class="building vineyard level12">` +
  `<a class="hoverable" title="Wine Press (12)"></a></div>` +
  `<div id="position7" class="building forester level20">` +
  `<a class="hoverable" title="Forester\`s House (20)"></a></div>`;

beforeEach(() => {
  document.body.innerHTML = "";
  sessionStorage.clear();
  localStorage.clear();
  ikariamRequest.mockReset();
  ikariamRequest.mockResolvedValue([]);
  setModel(null);
});

afterEach(() => {
  delete (window as { ikariam?: unknown }).ikariam;
  delete (window as { ikaBoardNumberFormat?: unknown }).ikaBoardNumberFormat;
  delete (window as { dataSetForView?: unknown }).dataSetForView;
});

describe("Crawl → Debug", () => {
  it("records every probe, keyed by its id and the handover row it settles", async () => {
    const { probes } = await runDebugProbes(context());
    expect(Object.keys(probes)).toEqual(PROBES.map((probe) => probe.id));
    for (const probe of PROBES) {
      expect(probes[probe.id].handover).toBe(probe.handover);
      expect(probes[probe.id].question).toBe(probe.question);
    }
  });

  it("says what to open for each probe the page open now cannot answer", async () => {
    const { probes, counts } = await runDebugProbes(context());
    const elsewhere = Object.entries(probes)
      .filter(([, record]) => record.result.status === "notOnThisPage")
      .map(([id]) => id);
    expect(elsewhere).toEqual([
      "townList",
      "modelWineSpendings",
      "townHallWineSpendings",
      "popupWidths",
      "trainingCounts",
      "sharedWindow",
      "queueHeldLine",
      "buildingTitles",
      "cityMilitary",
    ]);
    expect(probes.trainingCounts.result).toEqual({
      status: "notOnThisPage",
      open: "a barracks or shipyard with units in training",
    });
    expect(counts.notOnThisPage).toBe(9);
  });

  it("asks the game nothing while the queue is busy, and says why", async () => {
    setModel({
      wineSpendings: 300,
      relatedCityData: { selectedCity: "city_77" },
    });
    document.body.innerHTML = CITY_VIEW;
    const { probes, counts } = await runDebugProbes(
      context({ requestsRefused: "queue busy" }),
    );
    expect(ikariamRequest).not.toHaveBeenCalled();
    for (const id of [
      "townHallWineSpendings",
      "financesTable",
      "cityMilitary",
      "notepadResponse",
    ])
      expect(probes[id].result).toEqual({
        status: "refused",
        reason: "queue busy",
      });
    expect(counts.refused).toBe(4);
    // What needs no request is still read.
    expect(probes.modelWineSpendings.result.status).toBe("measured");
  });

  it("reads the model's wineSpendings, the Wine Press level and the Town Hall's figure of the same town", async () => {
    setModel({
      wineSpendings: 300,
      relatedCityData: { selectedCity: "city_77" },
    });
    // What the page set for the board on its load.
    Object.assign(window, { dataSetForView: { wineSpendings: 180 } });
    document.body.innerHTML = CITY_VIEW;
    ikariamRequest.mockImplementation(async (request: { view: string }) =>
      request.view === "townHall"
        ? [["updateGlobalData", { headerData: { wineSpendings: 240 } }]]
        : [],
    );
    const { probes } = await runDebugProbes(context());

    expect(probes.modelWineSpendings.result).toEqual({
      status: "measured",
      value: {
        cityId: 77,
        modelWineSpendings: 300,
        dataSetForViewWineSpendings: 180,
        winePressLevel: 12,
        // 300 against the page load's 180: rewritten by an answer, net.
        modelReadAs: "net",
      },
    });
    expect(ikariamRequest).toHaveBeenCalledWith(
      expect.objectContaining({ view: "townHall", cityId: 77 }),
    );
    expect(probes.townHallWineSpendings.result).toEqual({
      status: "measured",
      value: { cityId: 77, headerWineSpendings: 240 },
    });
  });

  it("lists each building slot's class and title on the city view", async () => {
    document.body.innerHTML = CITY_VIEW;
    const { probes } = await runDebugProbes(context());
    expect(probes.buildingTitles.result).toEqual({
      status: "measured",
      value: [
        {
          position: "position3",
          className: "building vineyard level12",
          title: "Wine Press (12)",
        },
        {
          position: "position7",
          className: "building forester level20",
          title: "Forester`s House (20)",
        },
      ],
    });
  });

  it("saves the Finances table cell by cell", async () => {
    ikariamRequest.mockImplementation(async (request: { view: string }) =>
      request.view === "finances"
        ? [
            [
              "changeView",
              [
                "finances",
                `<div id="finances"><table><tr><th>Town</th><th>Upkeep</th></tr>` +
                  `<tr><td> W-Athens </td><td>-1,250</td></tr></table></div>`,
              ],
            ],
          ]
        : [],
    );
    const { probes } = await runDebugProbes(context());
    expect(probes.financesTable.result).toEqual({
      status: "measured",
      value: {
        tables: [
          [
            ["Town", "Upkeep"],
            ["W-Athens", "-1,250"],
          ],
        ],
      },
    });
  });

  it("asks for the Troops in town of the town on screen and another, and keeps the tables the board reads", async () => {
    setModel({
      relatedCityData: {
        selectedCity: "city_101",
        city_101: { id: 101, name: "A-Town", relationship: "ownCity" },
        city_102: { id: 102, name: "B-Town", relationship: "ownCity" },
      },
    });
    const troops = (count: number) =>
      // A cell outside the box the board reads: the probe must not take it.
      `<div id="tabUnits"><div class="buildingDescription"><table><tr><td>noise</td></tr></table></div>` +
      `<div class="contentBox01h"><table>` +
      `<tr><th><img title="Hoplite"></th><th>Swordsman</th></tr>` +
      `<tr><td> ${count} </td><td>1,250</td></tr></table></div></div>` +
      `<div id="tabShips"><div class="contentBox01h"><table><tr><td>3</td></tr></table></div></div>`;
    ikariamRequest.mockImplementation(
      async (request: { view: string; cityId: number }) =>
        request.view === "cityMilitary"
          ? [
              ["updateGlobalData", { backgroundData: { id: request.cityId } }],
              ["changeView", ["cityMilitary", troops(request.cityId)]],
            ]
          : [],
    );
    const { probes } = await runDebugProbes(context());

    const asked = ikariamRequest.mock.calls
      .map(([request]) => request as Record<string, unknown>)
      .filter((request) => request.view === "cityMilitary");
    expect(
      asked.map((request) => [request.cityId, request.currentCityId]),
    ).toEqual([
      // The other town first, as itself; the town on screen last.
      [102, 102],
      [101, 101],
    ]);
    const value = (probes.cityMilitary.result as { value: any }).value;
    expect(value.modelTownAfter).toBe(101);
    expect(value.answers[0]).toEqual(
      expect.objectContaining({
        askedFor: 102,
        backgroundCityId: 102,
        units: { headers: ["Hoplite", "Swordsman"], cells: ["102", "1,250"] },
        ships: { headers: [], cells: ["3"] },
      }),
    );
  });

  it("saves what the notepad answer holds around its box", async () => {
    ikariamRequest.mockImplementation(async (request: { view: string }) =>
      request.view === "avatarNotes"
        ? [
            ["updateGlobalData", {}],
            [
              "changeView",
              [
                "avatarNotes",
                `<div class="notes"><textarea id="js_notesMessages">Q1a100000|</textarea></div>`,
              ],
            ],
          ]
        : [],
    );
    const { probes } = await runDebugProbes(context());
    const value = (
      probes.notepadResponse.result as { value: Record<string, unknown> }
    ).value;
    expect(value.entries).toEqual(["updateGlobalData", "changeView"]);
    expect(value.notesTextLength).toBe("Q1a100000|".length);
    expect(String(value.boxHtml)).toContain(
      '<textarea id="js_notesMessages">[text left out]</textarea>',
    );
    // The player's notepad stays out of the file; its length is above.
    expect(String(value.boxHtml)).not.toContain("Q1a100000|");
  });

  it("notes the session token an answer carries, for the file's redaction", async () => {
    ikariamRequest.mockResolvedValue([
      [
        "updateGlobalData",
        { actionRequest: "0123456789abcdef0123456789abcdef" },
      ],
    ]);
    const tokens = new Set<string>();
    await runDebugProbes(context({ tokens }));
    expect([...tokens]).toEqual(["0123456789abcdef0123456789abcdef"]);
  });

  it("reads the counts beside units in training as the game writes them", async () => {
    document.body.innerHTML =
      `<ul id="unitConstructionList"><li><div class="army s301"></div><span> 1,200 </span></li>` +
      `<li><div class="army s302"></div><span>12k</span></li></ul>`;
    const { probes } = await runDebugProbes(context());
    expect(probes.trainingCounts.result).toEqual({
      status: "measured",
      value: ["1,200", "12k"],
    });
  });

  it("tells whether the board's publication reaches this script's window", async () => {
    document.body.innerHTML = `<div id="empireBoard"></div>`;
    let { probes } = await runDebugProbes(context());
    expect(probes.sharedWindow.result).toEqual({
      status: "measured",
      value: { boardOnPage: true, boardPublished: false, shared: false },
    });

    Object.assign(window, {
      ikaBoardNumberFormat: { thousands: ",", decimal: "." },
    });
    ({ probes } = await runDebugProbes(context()));
    expect(probes.sharedWindow.result).toEqual({
      status: "measured",
      value: { boardOnPage: true, boardPublished: true, shared: true },
    });
  });

  it("reads the hidden Queue held line's computed display, which a page rule can override", async () => {
    // A rule as the game's CSS might carry one: it beats `hidden`.
    document.body.innerHTML =
      `<style>.ika-pirate-hold { display: flex; }</style>` +
      `<div id="${HOLD_LINE_ID}" class="ika-pirate-hold" hidden>Queue held</div>`;
    const { probes } = await runDebugProbes(context());
    expect(probes.queueHeldLine.result).toEqual({
      status: "measured",
      value: { hidden: true, computedDisplay: "flex" },
    });
  });

  it("says which build runs", async () => {
    const { probes } = await runDebugProbes(context());
    const value = (
      probes.packaging.result as { value: Record<string, unknown> }
    ).value;
    // No GM_info check: under `@grant none` it read false on Tampermonkey.
    expect(Object.keys(value)).toEqual(["build", "pageJQuery", "userAgent"]);
  });

  it("reports what the board drew, stored and last failed on, for the extension's empty board", async () => {
    document.body.innerHTML =
      `<div id="empireBoard"><div id="empire_Tabs"></div>` +
      `<div id="ResTab"><table><tbody><tr><td><span class="current">12,345</span></td></tr>` +
      `<tr><td><span class="current"></span></td></tr></tbody></table></div></div>` +
      `<li class="empire_Menu"><span class="namebox">Empire Overview</span></li>`;
    localStorage.setItem(
      "***tester***cities",
      JSON.stringify({
        // Told about by the game, and still at its "unmeasured" start.
        101: {
          _resources: { wood: { _current: 500 }, wine: { _measured: false } },
        },
        102: { _resources: { wood: { _measured: false } } },
      }),
    );
    const at = Date.parse("2026-12-03T14:00:00Z");
    const bug = (script: string, message: string, lastAt: number) => ({
      fingerprint: message,
      kind: "manual",
      message,
      count: 2,
      firstAt: lastAt,
      lastAt,
      contexts: [{ at: lastAt, where: "render", build: { script } }],
    });
    localStorage.setItem(
      "ikaBugReports",
      JSON.stringify([
        bug("empire-overview", "older board error", at),
        bug("send-resources", "not the board's", at + 2),
        bug("empire-overview", "newer board error", at + 1),
      ]),
    );
    Object.assign(window, { jQuery: { ui: { version: "1.14.2" } } });
    try {
      const { probes } = await runDebugProbes(context());
      const value = (probes.board.result as { value: Record<string, any> })
        .value;
      expect(value.drawn).toEqual({
        board: 1,
        tabs: 1,
        resTabTownRows: 2,
        stockCellsWithFigures: 1,
        buildTab: 0,
        menuEntry: "Empire Overview",
      });
      expect(value.pageJQueryUi).toBe("1.14.2");
      expect(value.stored).toEqual({
        towns: 2,
        townsWithFigures: 1,
        ids: ["101", "102"],
      });
      expect(value.bugs.map((b: { message: string }) => b.message)).toEqual([
        "newer board error",
        "older board error",
      ]);
      expect(value.bugs[0].where).toBe("render");
    } finally {
      delete (window as { jQuery?: unknown }).jQuery;
    }
  });

  it("lists this account's towns, id to name, from the game's model", async () => {
    setModel({
      relatedCityData: {
        selectedCity: "city_101",
        city_101: { id: 101, name: "A-Town", relationship: "ownCity" },
        city_102: { id: "102", name: "B-Town", relationship: "ownCity" },
        // Another player's town on the same island: not this account's.
        city_900: { id: 900, name: "Elsewhere", relationship: "foreignCity" },
      },
    });
    const { probes } = await runDebugProbes(context());
    expect(probes.townList.result).toEqual({
      status: "measured",
      value: [
        ["101", "A-Town"],
        ["102", "B-Town"],
      ],
    });
  });

  it("records a probe that throws as failed, and goes on with the rest", async () => {
    ikariamRequest.mockImplementation(async (request: { view: string }) => {
      if (request.view === "finances") throw new Error("HTTP 500");
      return [];
    });
    const { probes, counts } = await runDebugProbes(context());
    expect(probes.financesTable.result).toEqual({
      status: "failed",
      error: "HTTP 500",
    });
    expect(counts.failed).toBe(1);
    expect(probes.notepadResponse.result.status).toBe("measured");
  });
});

describe("the recorders Debug reads", () => {
  it("counts the switch reloads that came after a pagehide", async () => {
    recordPageLoad(false);
    window.dispatchEvent(new Event("pagehide"));
    // The next page, after a town switch.
    recordPageLoad(true);
    // A switch reload with no pagehide before it.
    recordPageLoad(true);

    const { probes } = await runDebugProbes(context());
    const value = (
      probes.pageLifecycle.result as { value: Record<string, unknown> }
    ).value;
    expect(value.switchReloads).toBe(2);
    expect(value.switchReloadsAfterPagehide).toBe(1);
    const events = JSON.parse(sessionStorage.getItem(PAGE_LIFECYCLE_KEY)!);
    expect(events.map((event: { type: string }) => event.type)).toEqual([
      "load",
      "pagehide",
      "load",
      "load",
    ]);
  });

  it("counts the loads into another town, whoever switched, and those after a pagehide", async () => {
    const page = (cityId: number) =>
      `https://s1.example/?view=city&cityId=${cityId}`;
    // As the recorder writes them: a player's switch with a pagehide (the
    // 03/12 measurement), one without, and a reload of the same town.
    sessionStorage.setItem(
      PAGE_LIFECYCLE_KEY,
      JSON.stringify([
        { type: "load", at: 1, url: page(101), afterSwitch: false },
        { type: "pagehide", at: 2, url: page(101) },
        { type: "load", at: 3, url: page(102), afterSwitch: false },
        { type: "load", at: 4, url: page(101), afterSwitch: false },
        { type: "pagehide", at: 5, url: page(101) },
        { type: "load", at: 6, url: page(101), afterSwitch: false },
      ]),
    );
    const { probes } = await runDebugProbes(context());
    const value = (
      probes.pageLifecycle.result as { value: Record<string, unknown> }
    ).value;
    expect(value.switchReloads).toBe(0);
    expect(value.townChangeReloads).toBe(2);
    expect(value.townChangeReloadsAfterPagehide).toBe(1);
  });

  it("keeps each settings popup's size under its kind, and reports the three B4 asks about", async () => {
    document.body.innerHTML =
      `<div id="${DIALOG_ID}"><div class="popupHeader"></div>` +
      `<div class="popupContent"></div></div>`;
    recordPopupWidths("transportSettings", "Mass transport resources");
    recordPopupWidths("pirateSettings", "Pirate Fortress");

    const stored = JSON.parse(sessionStorage.getItem(POPUP_WIDTHS_KEY)!);
    expect(Object.keys(stored)).toEqual([
      "transportSettings",
      "pirateSettings",
    ]);
    expect(stored.transportSettings.title).toBe("Mass transport resources");
    expect(
      stored.transportSettings.parts.map(
        (part: { className: string }) => part.className,
      ),
    ).toEqual(["popupHeader", "popupContent"]);

    const { probes } = await runDebugProbes(context());
    expect(probes.popupWidths.result).toEqual({
      status: "measured",
      value: {
        transportSettings: stored.transportSettings,
        autoBuildSettings: "not opened in this tab",
        pirateSettings: stored.pirateSettings,
      },
    });
  });

  it("says what to open when none of those three has opened in this tab", async () => {
    document.body.innerHTML = `<div id="${DIALOG_ID}"></div>`;
    // Some other kind: Debug reports only the three settings dialogs.
    recordPopupWidths("other", "Crawl");
    const { probes } = await runDebugProbes(context());
    expect(probes.popupWidths.result.status).toBe("notOnThisPage");
  });

  it("records how the frame and its header are laid out, for why a width rule takes or not", () => {
    document.body.innerHTML =
      `<div id="${DIALOG_ID}" class="popupMessage"><div class="hd header draggable" style="width: 480px"></div>` +
      `<div class="bd popupContent"></div></div>`;
    recordPopupWidths("transportSettings", "Mass transport resources");
    const stored = JSON.parse(sessionStorage.getItem(POPUP_WIDTHS_KEY)!);
    expect(stored.transportSettings.dialogClass).toBe("popupMessage");
    expect(stored.transportSettings.header).toEqual(
      expect.objectContaining({ inlineStyle: "width: 480px" }),
    );
    expect(Object.keys(stored.transportSettings.header)).toEqual([
      "position",
      "float",
      "display",
      "width",
      "inlineStyle",
    ]);
  });

  it("notes the town the game's model says is open at each load", () => {
    setModel({ relatedCityData: { selectedCity: "city_297035" } });
    recordPageLoad(false);
    const events = JSON.parse(sessionStorage.getItem(PAGE_LIFECYCLE_KEY)!);
    expect(events[0].cityId).toBe("297035");
  });

  it("counts a change of town from the model's town when the address has none", async () => {
    const page = "https://s1.example/?view=city&oldBackgroundView=city";
    sessionStorage.setItem(
      PAGE_LIFECYCLE_KEY,
      JSON.stringify([
        { type: "load", at: 1, url: page, cityId: "101", afterSwitch: false },
        { type: "pagehide", at: 2, url: page },
        { type: "load", at: 3, url: page, cityId: "102", afterSwitch: false },
      ]),
    );
    const { probes } = await runDebugProbes(context());
    const value = (
      probes.pageLifecycle.result as { value: Record<string, unknown> }
    ).value;
    expect(value.townChangeReloads).toBe(1);
    expect(value.townChangeReloadsAfterPagehide).toBe(1);
  });

  it("records nothing when no popup is open", () => {
    recordPopupWidths("transportSettings", "Mass transport resources");
    expect(sessionStorage.getItem(POPUP_WIDTHS_KEY)).toBeNull();
  });
});
