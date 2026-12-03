import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { tokenTag, townSwitchTraces } from "@core/ikariam/http";
import {
  backToCity,
  closeGamePopup,
  getTownCount,
  getTownList,
  getTownNameFromList,
  getTownNumberByName,
  gotoTown,
  isPageLeaving,
  isTownSwitchInFlight,
  openShipmentForm,
  PAGE_LEAVING_HOLD_MS,
  resetPageLeavingForTests,
  townHasPort,
  watchTownSwitchResponses,
} from "./navigation";

/**
 * Town dropdown markup, copied from a live page (tools/output/output1.json):
 *
 *   <li selectvalue="78038" class="ownCity first-child">
 *     <a title="W-Athens"> W-Athens</a>
 *   </li>
 *
 * Two details that matter and are reproduced here:
 *  - the anchor's text has a LEADING SPACE, while `title` is clean;
 *  - there is NO whitespace between the `<li>`s. `getTownList` walks
 *    `childNodes` (as the original did), which counts text nodes too, so
 *    indentation between items would shift every town index.
 */
function townDropdown(names: string[]): string {
  const items = names
    .map(
      (n, i) =>
        `<li selectvalue="${78038 + i}" class="ownCity"><a title="${n}"> ${n}</a></li>`,
    )
    .join("");
  return `<div id="dropDown_js_citySelectContainer"><div class="bg"><ul>${items}</ul></div></div>`;
}

const TOWNS = ["3-Athens", "1-Sparta", "2-Corinth"];

beforeEach(() => {
  document.body.innerHTML = townDropdown(TOWNS);
  sessionStorage.clear();
});

describe("town list", () => {
  it("counts towns", () => {
    expect(getTownCount()).toBe(3);
  });

  it("maps a dropdown index to a name", () => {
    expect(getTownNameFromList(0)).toBe("3-Athens");
    expect(getTownNameFromList("2")).toBe("2-Corinth");
  });

  it("strips the leading space the game puts inside the anchor", () => {
    // Live markup is `<a title="W-Athens"> W-Athens</a>`. `getTownList` used to
    // keep that raw innerHTML while `getTownNameFromList` trimmed it, so the
    // same town had two spellings depending on which function you asked.
    expect(getTownNameFromList(0)).toBe("3-Athens");
    expect(getTownList().map((t) => t.townName)).not.toContain(" 3-Athens");
    expect(getTownList().every((t) => t.townName === t.townName.trim())).toBe(
      true,
    );
  });

  it("returns an empty string for an out-of-range index", () => {
    expect(getTownNameFromList(99)).toBe("");
  });

  it("sorts by the ordinal prefix but keeps the original dropdown index", () => {
    // Sorting is display-only: `townNumber` must stay the navigation index.
    expect(getTownList().map((t) => t.townName)).toEqual([
      "1-Sparta",
      "2-Corinth",
      "3-Athens",
    ]);
    expect(getTownList().map((t) => t.townNumber)).toEqual([1, 2, 0]);
  });

  it("looks a town number up by name", () => {
    expect(getTownNumberByName("2-Corinth")).toBe(2);
    expect(getTownNumberByName("nope")).toBeNull();
  });

  it("reports no towns when the dropdown is absent", () => {
    document.body.innerHTML = "";
    expect(getTownCount()).toBe(0);
    expect(getTownList()).toEqual([]);
  });

  it(
    "REGRESSION: sorts letter-prefixed towns alphabetically instead of " +
      "silently not sorting at all",
    () => {
      // Real town names from a live account (tools/output/output1.json). The
      // prefix is a letter for the traded resource, not a number — so the
      // original's `Number(prefix)` was NaN for every town and its comparator
      // returned 0 for every pair, making the sort a no-op.
      const real = [
        "W-Athens",
        "M-Corinth",
        "M-Aegina",
        "M-Rhodes",
        "C-Thebes",
        "S-Sparta",
        "M-Syracuse",
        "M-Argos",
        "M-Eretria",
      ];
      document.body.innerHTML = townDropdown(real);

      expect(getTownList().map((t) => t.townName)).toEqual([
        "C-Thebes",
        "M-Aegina",
        "M-Argos",
        "M-Corinth",
        "M-Eretria",
        "M-Rhodes",
        "M-Syracuse",
        "S-Sparta",
        "W-Athens",
      ]);
    },
  );

  it("keeps townNumber as the dropdown position after any sort", () => {
    const real = ["W-Athens", "C-Thebes"];
    document.body.innerHTML = townDropdown(real);
    const sorted = getTownList();
    // Display order flipped, but navigation indices must not move.
    expect(sorted[0].townName).toBe("C-Thebes");
    expect(sorted[0].townNumber).toBe(1);
    expect(getTownNameFromList(sorted[0].townNumber)).toBe("C-Thebes");
  });

  it("puts numbered towns before unnumbered ones when both are present", () => {
    document.body.innerHTML = townDropdown(["W-Athens", "2-Delos", "1-Naxos"]);
    expect(getTownList().map((t) => t.townName)).toEqual([
      "1-Naxos",
      "2-Delos",
      "W-Athens",
    ]);
  });
});

describe("townHasPort", () => {
  const slots = (c1: string, c2: string) =>
    `<div id="position1" class="${c1}"></div><a id="js_CityPosition1Link"></a>
     <div id="position2" class="${c2}"></div><a id="js_CityPosition2Link"></a>`;

  it("finds a port in either sea slot, without clicking it", () => {
    let clicked = false;
    for (const [c1, c2] of [
      ["building port", "building x"],
      ["building barracks", "building port"],
    ]) {
      document.body.innerHTML = slots(c1, c2);
      for (const link of document.querySelectorAll("a")) {
        (link as HTMLElement).onclick = () => void (clicked = true);
      }
      expect(townHasPort()).toBe(true);
    }
    expect(clicked).toBe(false);
  });

  it("accepts a port under construction, as the original did", () => {
    document.body.innerHTML = slots("building constructionSite", "building x");
    expect(townHasPort()).toBe(true);
  });

  it("is false when the town has no port at all", () => {
    document.body.innerHTML = slots("building barracks", "building academy");
    expect(townHasPort()).toBe(false);
  });
});

describe("openShipmentForm", () => {
  /**
   * The game's `ajaxHandlerCall`: records the URL, and draws the shipment
   * form for `formFor` — the town the URL asks for, unless told otherwise.
   */
  function installAjax(formFor?: (requested: string) => string) {
    const calls: string[] = [];
    Object.assign(window, {
      ajaxHandlerCall: (url: string) => {
        calls.push(url);
        const requested =
          new URLSearchParams(url.split("?")[1]).get("destinationCityId") ?? "";
        const shown = formFor ? formFor(requested) : requested;
        document.body.insertAdjacentHTML(
          "beforeend",
          `<form id="transportForm"><input type="hidden" name="destinationCityId" value="${shown}"></form>`,
        );
      },
    });
    return calls;
  }

  afterEach(() => {
    delete (window as { ajaxHandlerCall?: unknown }).ajaxHandlerCall;
    vi.useRealTimers();
  });

  it(
    "asks the game for the transport view of the destination's city id — " +
      'the call behind the transport panel\'s "Transport goods" link',
    async () => {
      const calls = installAjax();

      await openShipmentForm(2);

      expect(calls).toEqual(["?view=transport&destinationCityId=78040"]);
    },
  );

  it("does not settle for a form opened for another town", async () => {
    vi.useFakeTimers();
    installAjax(() => "78038");

    const opening = openShipmentForm(2);
    const failed = expect(opening).rejects.toThrow(/timed out/);
    await vi.advanceTimersByTimeAsync(16_000);
    await failed;
  });

  it("throws, sending nothing, when the page has no ajaxHandlerCall", async () => {
    await expect(openShipmentForm(2)).rejects.toThrow(
      "The game's ajaxHandlerCall is not on this page",
    );
  });

  it("throws when the dropdown entry has no city id", async () => {
    const calls = installAjax();
    document.querySelectorAll("li")[2].removeAttribute("selectvalue");

    await expect(openShipmentForm(2)).rejects.toThrow(/No city id/);
    expect(calls).toEqual([]);
  });
});

describe("what the log says about a town switch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    delete (window as { jQuery?: unknown }).jQuery;
  });

  /** Every line `logInfo` wrote, read from its console copy. */
  const loggedLines = (log: { mock: { calls: unknown[][] } }) =>
    log.mock.calls.map((call) => String(call[0]));

  it("names the route a switch was sent through", async () => {
    document.body.innerHTML =
      townDropdown(["W-Athens", "C-Thebes"]) +
      `<div id="js_cityBread">W-Athens</div>`;
    document
      .querySelectorAll("#dropDown_js_citySelectContainer a")
      .forEach((a) =>
        a.addEventListener("click", () => {
          document.getElementById("js_cityBread")!.textContent =
            a.getAttribute("title") ?? "";
        }),
      );
    const log = vi.spyOn(console, "log").mockImplementation(() => {});

    await gotoTown(1);

    expect(loggedLines(log)).toContainEqual(
      expect.stringContaining('Switch to "C-Thebes" sent through the dropdown'),
    );
  });

  it(
    "logs the server's answer to a town switch, tokens out, and nothing for " +
      "other requests - switches that did not land left no trace of it",
    () => {
      let handler: ((...args: unknown[]) => void) | undefined;
      const on = vi.fn((_event: string, h: (...args: unknown[]) => void) => {
        handler = h;
      });
      (window as { jQuery?: unknown }).jQuery = vi.fn(() => ({ on }));
      const log = vi.spyOn(console, "log").mockImplementation(() => {});

      watchTownSwitchResponses();
      expect(on).toHaveBeenCalledWith("ajaxComplete", expect.any(Function));

      handler!(
        {},
        { responseText: '[["updateGlobalData",{"actionRequest":"secret1"}]]' },
        { url: "/index.php", data: "action=transportOperations&cityId=5" },
      );
      expect(loggedLines(log)).toEqual([]);

      handler!(
        {},
        {
          responseText: JSON.stringify([
            [
              "custom",
              [
                "reload",
                { link: "?view=city&cityId=78039&currentCityId=78039" },
              ],
            ],
            ["popupData", null],
          ]),
        },
        {
          url: "/index.php",
          data:
            "action=header&function=changeCurrentCity&actionRequest=secret2" +
            "&oldView=city&cityId=78039",
        },
      );
      handler!(
        {},
        { responseText: "<html>login</html>" },
        { url: "/index.php?action=header&function=changeCurrentCity&cityId=7" },
      );
      // JSON, but not the response array.
      handler!(
        {},
        { responseText: '{"error":1}' },
        { url: "/index.php?action=header&function=changeCurrentCity&cityId=8" },
      );

      const lines = loggedLines(log);
      expect(lines).toHaveLength(3);
      expect(lines[0]).toContain(
        "Town switch answered: city id 78039 -> [custom, popupData] custom: " +
          '["reload",{"link":"?view=city&cityId=78039&currentCityId=78039"}]',
      );
      expect(lines[1]).toContain(
        "Town switch answered: city id 7 -> not a response array: <html>login</html>",
      );
      expect(lines[2]).toContain(
        'Town switch answered: city id 8 -> not a response array: {"error":1}',
      );
      expect(lines.join("\n")).not.toContain("secret");
    },
  );
});

describe("what is kept of a town switch that did not land", () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    delete (window as { jQuery?: unknown }).jQuery;
    Reflect.deleteProperty(window, "ajaxHandlerCallFromForm");
  });

  /**
   * The watcher's `ajaxComplete` handler, with the page's jQuery faked. A
   * fresh copy of the module: the watcher installs once per page, and an
   * earlier test already did.
   */
  async function installWatcher(): Promise<(...args: unknown[]) => void> {
    let handler: ((...args: unknown[]) => void) | undefined;
    const on = vi.fn((_event: string, h: (...args: unknown[]) => void) => {
      handler = h;
    });
    (window as { jQuery?: unknown }).jQuery = vi.fn(() => ({ on }));
    vi.resetModules();
    const fresh = await import("./navigation");
    fresh.watchTownSwitchResponses();
    return (...args: unknown[]) => handler!(...args);
  }

  const switchRequest = (cityId: number, token: string) => ({
    url: "/index.php",
    data:
      `action=header&function=changeCurrentCity&actionRequest=${token}` +
      `&oldView=city&cityId=${cityId}`,
  });

  it(
    "logs the game's feedback and the token tags, and keeps an answer " +
      "without a reload apart from the log, tokens out - the 02/11 report " +
      "had only the entry names, not what the game said",
    async () => {
      document.body.innerHTML = `<div id="js_cityBread">C-Thebes</div>`;
      const log = vi.spyOn(console, "log").mockImplementation(() => {});
      const answer = await installWatcher();

      answer(
        {},
        {
          responseText: JSON.stringify([
            ["updateGlobalData", { actionRequest: "fresh9" }],
            ["provideFeedback", [{ type: 11, text: "<b>Not</b> allowed" }]],
          ]),
        },
        switchRequest(297034, "stale8"),
      );

      const line = log.mock.calls.map((call) => String(call[0])).join("\n");
      expect(line).toContain('feedback: type 11 "Not allowed"');
      expect(line).toContain(`(sent ${tokenTag("stale8")}, tool's newest`);
      expect(line).not.toContain("stale8");
      expect(line).not.toContain("fresh9");

      const traces = townSwitchTraces();
      expect(traces).toHaveLength(1);
      expect(traces[0]).toMatchObject({
        kind: "answered without a reload",
        target: "city id 297034",
        pageTown: "C-Thebes",
      });
      expect(traces[0].answer).toContain('feedback: type 11 "Not allowed"');
      expect(traces[0].tokens).toContain(`sent ${tokenTag("stale8")}`);
      expect(JSON.stringify(traces[0])).not.toMatch(/stale8|fresh9/);
    },
  );

  it("keeps nothing for a switch that landed in place - answered without a reload, the page already in the town asked for", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    const answer = await installWatcher();
    document.body.innerHTML = `<div id="js_cityBread">C-Thebes</div>`;
    Object.assign(window, {
      ikariam: {
        model: {
          relatedCityData: { city_78039: { id: 78039, name: "C-Thebes" } },
        },
      },
    });
    try {
      answer(
        {},
        {
          responseText: JSON.stringify([
            ["updateGlobalData", {}],
            ["changeView", ["city", ""]],
          ]),
        },
        switchRequest(78039, "token1"),
      );
      expect(townSwitchTraces()).toEqual([]);

      // Still kept when the page stayed in another town.
      document.getElementById("js_cityBread")!.textContent = "W-Athens";
      answer(
        {},
        { responseText: JSON.stringify([["updateGlobalData", {}]]) },
        switchRequest(78039, "token2"),
      );
      expect(townSwitchTraces()).toHaveLength(1);
    } finally {
      delete (window as { ikariam?: unknown }).ikariam;
    }
  });

  it("keeps nothing for a switch answered with a reload", async () => {
    vi.spyOn(console, "log").mockImplementation(() => {});
    const answer = await installWatcher();

    answer(
      {},
      {
        responseText: JSON.stringify([
          ["custom", ["reload", { link: "?view=city&cityId=297034" }]],
        ]),
      },
      switchRequest(297034, "token1"),
    );

    expect(townSwitchTraces()).toEqual([]);
  });

  /** The page with the game's form; the switch lands on submit `landsOn`. */
  function installForm(landsOn: number): string[] {
    document.body.innerHTML =
      townDropdown(["W-Athens", "C-Thebes"]) +
      `<div id="js_cityBread">W-Athens</div>` +
      `<form id="changeCityForm"><input id="js_cityIdOnChange" name="cityId"></form>`;
    const submitted: string[] = [];
    Object.assign(window, {
      ajaxHandlerCallFromForm: (form: HTMLFormElement) => {
        submitted.push(
          form.querySelector<HTMLInputElement>("#js_cityIdOnChange")!.value,
        );
        if (submitted.length === landsOn) {
          document.getElementById("js_cityBread")!.textContent = "C-Thebes";
        }
      },
    });
    return submitted;
  }

  const refusal = {
    responseText: JSON.stringify([
      ["updateGlobalData", { actionRequest: "fresh9" }],
      ["provideFeedback", [{ type: 11, text: "The last action was invalid" }]],
    ]),
  };

  it(
    "sends the tool's switch again, once, when the server refuses it as an " +
      "invalid action - measured 03/11, the refusal brings the new token and " +
      "the same switch sent again lands",
    async () => {
      vi.useFakeTimers();
      vi.spyOn(console, "log").mockImplementation(() => {});
      const answer = await installWatcher();
      const submitted = installForm(2);

      const fresh = await import("./navigation");
      const going = fresh.gotoTown(1);
      expect(submitted).toEqual(["78039"]);

      answer({}, refusal, switchRequest(78039, "stale8"));
      await vi.advanceTimersByTimeAsync(300);
      expect(submitted).toEqual(["78039", "78039"]);
      await expect(going).resolves.toBeUndefined();
      // The record says who sent it and what became of it.
      expect(
        townSwitchTraces().map(({ kind, sentByTool, resend }) => ({
          kind,
          sentByTool,
          resend,
        })),
      ).toEqual([
        {
          kind: "answered without a reload",
          sentByTool: true,
          resend: "resend in 0.3s",
        },
        {
          kind: "resent after an invalid-action refusal",
          sentByTool: true,
          resend: undefined,
        },
      ]);
    },
  );

  it("does not send a refused switch a second time", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "log").mockImplementation(() => {});
    const answer = await installWatcher();
    const submitted = installForm(0);
    sessionStorage.setItem(
      "ika_pendingTownSwitch",
      JSON.stringify({
        target: "C-Thebes",
        cityId: "78039",
        sentAt: Date.now(),
      }),
    );

    answer({}, refusal, switchRequest(78039, "stale8"));
    await vi.advanceTimersByTimeAsync(300);
    answer({}, refusal, switchRequest(78039, "stale9"));
    await vi.advanceTimersByTimeAsync(300);
    expect(submitted).toEqual(["78039"]);
    const traces = townSwitchTraces();
    expect(traces[traces.length - 1].resend).toBe(
      "not resent: already resent once",
    );
  });

  it("leaves alone a refused switch the tool did not send", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "log").mockImplementation(() => {});
    const answer = await installWatcher();
    const submitted = installForm(0);

    answer({}, refusal, switchRequest(78039, "stale8"));
    await vi.advanceTimersByTimeAsync(300);
    expect(submitted).toEqual([]);
    expect(townSwitchTraces()).toEqual([
      expect.objectContaining({
        sentByTool: false,
        resend: "not resent: not sent by this tab's tool",
      }),
    ]);
  });

  it("does not send again a switch refused for another reason", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "log").mockImplementation(() => {});
    const answer = await installWatcher();
    const submitted = installForm(0);
    sessionStorage.setItem(
      "ika_pendingTownSwitch",
      JSON.stringify({
        target: "C-Thebes",
        cityId: "78039",
        sentAt: Date.now(),
      }),
    );

    answer(
      {},
      {
        responseText: JSON.stringify([
          ["provideFeedback", [{ type: 12, text: "Something else" }]],
        ]),
      },
      switchRequest(78039, "token1"),
    );
    await vi.advanceTimersByTimeAsync(300);
    expect(submitted).toEqual([]);
  });

  it("keeps a switch that left the page in the old town for 15 s", async () => {
    vi.useFakeTimers();
    vi.spyOn(console, "log").mockImplementation(() => {});
    // A dropdown whose click does nothing: the page never moves.
    document.body.innerHTML =
      townDropdown(["W-Athens", "C-Thebes"]) +
      `<div id="js_cityBread">W-Athens</div>`;

    const going = gotoTown(1);
    const failed = expect(going).rejects.toThrow(/timed out/);
    await vi.advanceTimersByTimeAsync(16_000);
    await failed;

    expect(townSwitchTraces()).toMatchObject([
      {
        kind: "not in the town 15s after the switch",
        target: "C-Thebes",
        pageTown: "W-Athens",
      },
    ]);
  });
});

describe("isTownSwitchInFlight", () => {
  function pendSwitch(target: string, sentAt: number): void {
    sessionStorage.setItem(
      "ika_pendingTownSwitch",
      JSON.stringify({ target, cityId: "78039", sentAt }),
    );
  }

  beforeEach(() => {
    vi.useFakeTimers({ now: new Date("2026-11-05T11:00:00Z") });
    document.body.innerHTML =
      townDropdown(["W-Athens", "C-Thebes"]) +
      `<div id="js_cityBread">W-Athens</div>`;
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("is true while a switch sent within 30s has not landed", () => {
    pendSwitch("C-Thebes", Date.now() - 29_000);
    expect(isTownSwitchInFlight()).toBe(true);
  });

  it("is false once the page is in the town", () => {
    pendSwitch("C-Thebes", Date.now());
    document.getElementById("js_cityBread")!.textContent = "C-Thebes";
    expect(isTownSwitchInFlight()).toBe(false);
  });

  it("is false 30s after the switch was sent", () => {
    pendSwitch("C-Thebes", Date.now() - 30_000);
    expect(isTownSwitchInFlight()).toBe(false);
  });

  it("is false with no switch sent", () => {
    expect(isTownSwitchInFlight()).toBe(false);
  });
});

describe("gotoTown town switching", () => {
  it("says so when the page offers no way to switch to the town", async () => {
    // The name from the game's model; a dropdown entry with nothing to
    // click, no change-city form, no Empire Overview board.
    document.body.innerHTML =
      `<div id="dropDown_js_citySelectContainer"><div class="bg"><ul>` +
      `<li selectvalue="297034">W-Athens</li><li selectvalue="297035">C-Thebes</li>` +
      `</ul></div></div><div id="js_cityBread">W-Athens</div>`;
    Object.assign(window, {
      ikariam: {
        model: { relatedCityData: { city_297035: { name: "C-Thebes" } } },
      },
    });
    try {
      await expect(gotoTown(1)).rejects.toThrow(
        'No way to switch to "C-Thebes" on this page',
      );
    } finally {
      delete (window as { ikariam?: unknown }).ikariam;
    }
  });

  it(
    "REGRESSION: falls back to the game's own dropdown when the Empire " +
      "Overview board is absent",
    async () => {
      // `#BuildTab` belongs to the Empire Overview userscript, not the game. A
      // live capture with only the game running matched it zero times, so
      // without this fallback Send Resources could never change town on its own.
      document.body.innerHTML =
        townDropdown(["W-Athens", "C-Thebes"]) +
        `<div id="js_cityBread">W-Athens</div>`;

      let clickedTitle = "";
      document
        .querySelectorAll("#dropDown_js_citySelectContainer a")
        .forEach((a) =>
          a.addEventListener("click", () => {
            clickedTitle = a.getAttribute("title") ?? "";
            // Simulate the game swapping the breadcrumb.
            document.getElementById("js_cityBread")!.textContent = clickedTitle;
          }),
        );

      await gotoTown(1);
      expect(clickedTitle).toBe("C-Thebes");
    },
  );

  it("uses the Empire Overview board when the game's form is not there", async () => {
    document.body.innerHTML =
      townDropdown(["W-Athens", "C-Thebes"]) +
      `<div id="js_cityBread">W-Athens</div>` +
      `<div id="BuildTab"><div class="city_name">` +
      `<span class="clickable">C-Thebes</span></div></div>`;

    let via = "";
    document
      .querySelector("#BuildTab span.clickable")!
      .addEventListener("click", () => {
        via = "board";
        document.getElementById("js_cityBread")!.textContent = "C-Thebes";
      });
    document
      .querySelectorAll("#dropDown_js_citySelectContainer a")
      .forEach((a) =>
        a.addEventListener("click", () => void (via = "dropdown")),
      );

    await gotoTown(1);
    expect(via).toBe("board");
  });

  it(
    "REGRESSION: finds a town whose name has an ampersand on the board - " +
      "the name was read as HTML, `A &amp; B`, and never matched",
    async () => {
      // As the page carries it: the markup escapes the ampersand.
      document.body.innerHTML =
        townDropdown(["W-Athens", "A &amp; B"]) +
        `<div id="js_cityBread">W-Athens</div>` +
        `<div id="BuildTab"><div class="city_name">` +
        `<span class="clickable">A &amp; B</span></div></div>`;

      let via = "";
      document
        .querySelector("#BuildTab span.clickable")!
        .addEventListener("click", () => {
          via = "board";
          document.getElementById("js_cityBread")!.textContent = "A & B";
        });
      document
        .querySelectorAll("#dropDown_js_citySelectContainer a")
        .forEach((a) =>
          a.addEventListener("click", () => void (via = "dropdown")),
        );

      await gotoTown(1);
      expect(via).toBe("board");
    },
  );

  it("returns immediately when already in the target town", async () => {
    document.body.innerHTML =
      townDropdown(["W-Athens"]) + `<div id="js_cityBread">W-Athens</div>`;
    await expect(gotoTown(0)).resolves.toBeUndefined();
  });

  it("throws for an index with no town", async () => {
    document.body.innerHTML = townDropdown(["W-Athens"]);
    await expect(gotoTown(9)).rejects.toThrow(/No town at dropdown index/);
  });
});

describe("a dropdown that shows coordinates", () => {
  /**
   * Live markup from an account with the game's "show coordinates" option on
   * (pasted from the console, 26/09). The `title` carries the coordinates and
   * two spaces; the breadcrumb, and the name Auto Build stores, do not.
   */
  const COORDS_DROPDOWN =
    `<div id="dropDown_js_citySelectContainer"><div class="bg"><ul>` +
    `<li selectvalue="297124" class="ownCity coords first-child"><a title="[41:98]  W-Clone1"> [41:98]  W-Clone1</a></li>` +
    `<li selectvalue="297155" class="ownCity coords"><a title="[42:96]  M-Clone1"> [42:96]  M-Clone1</a></li>` +
    `<li selectvalue="297348" class="ownCity coords last-child"><a title="[42:97]  S-Clone1"> [42:97]  S-Clone1</a></li>` +
    `</ul></div></div>`;

  const MODEL_TOWNS: Record<string, string> = {
    "297124": "W-Clone1",
    "297155": "M-Clone1",
    "297348": "S-Clone1",
  };

  function installModel(selectedId: string) {
    const related: Record<string, unknown> = {
      selectedCity: `city_${selectedId}`,
    };
    for (const [id, name] of Object.entries(MODEL_TOWNS)) {
      related[`city_${id}`] = {
        id,
        name,
        coords: "[42:97]",
        relationship: "ownCity",
      };
    }
    Object.assign(window, { ikariam: { model: { relatedCityData: related } } });
  }

  afterEach(() => {
    Reflect.deleteProperty(window, "ikariam");
    Reflect.deleteProperty(window, "ajaxHandlerCallFromForm");
  });

  it(
    "REGRESSION: finds a town by the name the breadcrumb shows, not the " +
      "dropdown's title",
    () => {
      // Every Auto Build task on this account failed with `Town "S-Clone1"
      // not found`: the name came from the breadcrumb, the lookup compared it
      // with `"[42:97]  S-Clone1"`.
      document.body.innerHTML = COORDS_DROPDOWN;
      installModel("297124");

      expect(getTownNameFromList(2)).toBe("S-Clone1");
      expect(getTownNumberByName("S-Clone1")).toBe(2);
    },
  );

  it("REGRESSION: switches town through the game's own form and sees it land", async () => {
    // Clicking a dropdown `<a>` does not change town (measured, 25/09), and
    // the breadcrumb never shows the coordinates the old target carried.
    document.body.innerHTML =
      COORDS_DROPDOWN +
      `<span id="js_cityBread">W-Clone1</span>` +
      `<form id="changeCityForm"><input id="js_cityIdOnChange" name="cityId"></form>`;
    installModel("297124");

    const submitted: string[] = [];
    Object.assign(window, {
      ajaxHandlerCallFromForm: (form: HTMLFormElement) => {
        const cityId =
          form.querySelector<HTMLInputElement>("#js_cityIdOnChange")!.value;
        submitted.push(cityId);
        // What the game does with the response.
        document.getElementById("js_cityBread")!.textContent =
          MODEL_TOWNS[cityId];
      },
    });

    await gotoTown(2);
    expect(submitted).toEqual(["297348"]);
  });

  /** The page with the form and the board, the form landing in the target. */
  function installFormAndBoard(): {
    submitted: string[];
    boardClicks: () => number;
  } {
    document.body.innerHTML =
      COORDS_DROPDOWN +
      `<span id="js_cityBread">W-Clone1</span>` +
      `<form id="changeCityForm"><input id="js_cityIdOnChange" name="cityId"></form>` +
      `<div id="BuildTab"><div class="city_name">` +
      `<span class="clickable">S-Clone1</span></div></div>`;
    installModel("297124");

    const submitted: string[] = [];
    Object.assign(window, {
      ajaxHandlerCallFromForm: (form: HTMLFormElement) => {
        const cityId =
          form.querySelector<HTMLInputElement>("#js_cityIdOnChange")!.value;
        submitted.push(cityId);
        document.getElementById("js_cityBread")!.textContent =
          MODEL_TOWNS[cityId];
      },
    });
    let clicks = 0;
    document
      .querySelector("#BuildTab span.clickable")!
      .addEventListener("click", () => void clicks++);
    return { submitted, boardClicks: () => clicks };
  }

  /** What the page before the reload left behind: a switch sent `ago` ms back. */
  function switchSentBeforeTheReload(target: string, ago: number): void {
    sessionStorage.setItem(
      "ika_pendingTownSwitch",
      JSON.stringify({ target, sentAt: Date.now() - ago }),
    );
  }

  it(
    "switches through the game's own form before the board — measured 02/10, " +
      "the form lands; the reload loop it was blamed for was the coordinates",
    async () => {
      const page = installFormAndBoard();

      await gotoTown(2);

      expect(page.submitted).toEqual(["297348"]);
      expect(page.boardClicks()).toBe(0);
      expect(sessionStorage.getItem("ika_pendingTownSwitch")).toBeNull();
    },
  );

  it(
    "REGRESSION: does not send a switch again when the reload it caused " +
      "landed in another town — every load would send it, and reload, again",
    async () => {
      const page = installFormAndBoard();
      switchSentBeforeTheReload("S-Clone1", 1_000);

      await expect(gotoTown(2)).rejects.toThrow(/did not land/);
      expect(page.submitted).toEqual([]);
    },
  );

  it(
    "REGRESSION: says the same thing however long ago the switch was sent — " +
      "the seconds were in the message, so the bug reporter, which groups " +
      "repeats by message, filed a new record every second",
    async () => {
      installFormAndBoard();
      const messageAfter = async (ago: number) => {
        switchSentBeforeTheReload("S-Clone1", ago);
        return gotoTown(2).then(
          () => "",
          (e: Error) => e.message,
        );
      };

      const early = await messageAfter(2_000);
      const later = await messageAfter(17_000);

      expect(early).toMatch(/did not land/);
      expect(later).toBe(early);
    },
  );

  it(
    "keeps one trace of a reload that landed in another town, however " +
      "many queued tasks come by in the window",
    async () => {
      localStorage.clear();
      installFormAndBoard();
      switchSentBeforeTheReload("S-Clone1", 1_000);

      for (let i = 0; i < 3; i++) {
        await expect(gotoTown(2)).rejects.toThrow(/did not land/);
      }

      const traces = townSwitchTraces();
      expect(traces).toHaveLength(1);
      expect(traces[0].kind).toMatch(/^reloaded into another town/);
      expect(traces[0].target).toBe("S-Clone1");
    },
  );

  it("sends it again once the last attempt is long past", async () => {
    const page = installFormAndBoard();
    switchSentBeforeTheReload("S-Clone1", 31_000);

    await gotoTown(2);

    expect(page.submitted).toEqual(["297348"]);
  });

  it("forgets the switch once the reload brought the page to the town", async () => {
    installFormAndBoard();
    document.getElementById("js_cityBread")!.textContent = "S-Clone1";
    switchSentBeforeTheReload("S-Clone1", 1_000);

    await gotoTown(2);

    expect(sessionStorage.getItem("ika_pendingTownSwitch")).toBeNull();
  });
});

describe("backToCity", () => {
  afterEach(() => vi.restoreAllMocks());

  it(
    "logs who sent the page back to the town view — the reload loops of " +
      "26/09 could not be told apart without it",
    () => {
      document.body.innerHTML = `<div id="js_cityLink"><a href="#"></a></div>`;
      let clicked = false;
      document
        .querySelector("#js_cityLink > a")!
        .addEventListener("click", (event) => {
          event.preventDefault();
          clicked = true;
        });
      const log = vi.spyOn(console, "log").mockImplementation(() => {});

      backToCity("keep-alive (even minute)");

      expect(clicked).toBe(true);
      expect(log).toHaveBeenCalledWith(
        expect.stringContaining(
          "Back to the town view: keep-alive (even minute)",
        ),
      );
    },
  );

  it("logs nothing when there is no town link to click", () => {
    document.body.innerHTML = "";
    const log = vi.spyOn(console, "log").mockImplementation(() => {});

    backToCity("keep-alive (even minute)");

    expect(log).not.toHaveBeenCalled();
  });

  describe("the page left behind", () => {
    beforeEach(() => {
      resetPageLeavingForTests();
      vi.spyOn(console, "log").mockImplementation(() => {});
    });

    function townLink(): void {
      document.body.innerHTML = `<div id="js_cityLink"><a href="#"></a></div>`;
      document
        .querySelector("#js_cityLink > a")!
        .addEventListener("click", (event) => event.preventDefault());
    }

    it(
      "counts as leaving once the click is made, for a while - the reload " +
        "follows 1-3 s later, and a town switch sent meanwhile was lost to it",
      () => {
        vi.useFakeTimers({ now: new Date("2026-11-23T04:44:02Z") });
        try {
          townLink();
          expect(isPageLeaving()).toBe(false);

          backToCity("shipment sent");

          const now = Date.now();
          expect(isPageLeaving(now)).toBe(true);
          expect(isPageLeaving(now + PAGE_LEAVING_HOLD_MS - 1)).toBe(true);
          // No reload came: the page carries on.
          expect(isPageLeaving(now + PAGE_LEAVING_HOLD_MS)).toBe(false);
        } finally {
          vi.useRealTimers();
        }
      },
    );

    it("does not count as leaving when the caller waits for the town view on this page", () => {
      townLink();

      backToCity("shipment needs the town view to find the port", false);

      expect(isPageLeaving()).toBe(false);
    });

    it("does not count as leaving when there was no link to click", () => {
      document.body.innerHTML = "";

      backToCity("keep-alive (even minute)");

      expect(isPageLeaving()).toBe(false);
    });
  });
});

describe("closeGamePopup", () => {
  /**
   * The game's transport panel, from a live page (26/09). It sits in every
   * page hidden, ahead of any popup, and its `.close` is the first in the
   * document. Measured: clicking it SHOWS the panel.
   */
  const HIDDEN_TRANSPORT_PANEL =
    `<div id="js_transportPanel" class="transportPanel variableMainBox" style="display: none;">` +
    `<div class="transportPanel_header variableMainHeader">Transport <div class="close"></div></div>` +
    `<div class="variableMainContent"></div></div>`;

  it(
    "REGRESSION: leaves the hidden transport panel alone — clicking the " +
      "first .close in the page opened it on every Auto Build task",
    () => {
      document.body.innerHTML =
        HIDDEN_TRANSPORT_PANEL +
        `<div id="buildingPopup"><div class="close"></div></div>`;
      const clicked: string[] = [];
      document
        .querySelectorAll(".close")
        .forEach((button) =>
          button.addEventListener("click", () =>
            clicked.push(button.parentElement!.id || "transportPanel"),
          ),
        );

      closeGamePopup();
      expect(clicked).toEqual(["buildingPopup"]);
    },
  );

  it("clicks nothing when no close button is on screen", () => {
    document.body.innerHTML = HIDDEN_TRANSPORT_PANEL;
    let clicks = 0;
    document
      .querySelector(".close")!
      .addEventListener("click", () => void clicks++);

    closeGamePopup();
    expect(clicks).toBe(0);
  });
});
