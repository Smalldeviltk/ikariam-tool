import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  actionRequestToken,
  clearResponseHandlers,
  fetchTown,
  IkariamHttpError,
  findNotesText,
  findUpgradeLink,
  ikariamRequest,
  onResponse,
  postIkariamForm,
  quickUpgradeTraces,
  readAvatarNotes,
  recordTownSwitch,
  resetHttpState,
  saveAvatarNotes,
  TOKEN_PLACEHOLDER,
  responseFeedback,
  SUCCESS_FEEDBACK_TYPE,
  tokenTag,
  toolRequestTraces,
  townSwitchTraces,
  upgradeBuildingNow,
} from "./http";
import { getAccountName } from "./globals";

/**
 * A response shaped like the one the live probe returned, trimmed to the parts
 * this module cares about.
 */
const TOWN_RESPONSE = [
  [
    "updateGlobalData",
    {
      actionRequest: "token-from-response",
      headerData: {},
      backgroundData: { id: 297042, position: [] },
    },
  ],
  ["changeView", ["city", "<div></div>"]],
  ["updateBacklink", { link: "?view=city", title: "" }],
];

function mockFetch(
  body: unknown,
  init: { status?: number; contentType?: string } = {},
) {
  // Typed parameters so the assertions below can read back the url and init.
  const fn = vi.fn(async (_url: string, _init?: RequestInit) => ({
    ok: (init.status ?? 200) < 400,
    status: init.status ?? 200,
    headers: { get: () => init.contentType ?? "text/html; charset=UTF-8" },
    text: async () => (typeof body === "string" ? body : JSON.stringify(body)),
  }));
  (globalThis as any).fetch = fn;
  return fn;
}

beforeEach(() => {
  resetHttpState();
  clearResponseHandlers();
  (window as any).ikariam = { model: { actionRequest: "token-from-model" } };
});

afterEach(() => {
  delete (window as any).ikariam;
});

describe("getAccountName", () => {
  it("says why when the avatar bar is not on the page", () => {
    document.body.innerHTML = "";
    expect(() => getAccountName()).toThrow(
      "Account name unavailable (avatar bar not rendered)",
    );
  });
});

describe("ikariamRequest", () => {
  it("sends the token and the ajax flag the game requires", async () => {
    const fetchMock = mockFetch(TOWN_RESPONSE);
    await ikariamRequest({ view: "townHall", cityId: 297042 });

    const url = String(fetchMock.mock.calls[0][0]);
    expect(url).toContain("view=townHall");
    expect(url).toContain("cityId=297042");
    expect(url).toContain("actionRequest=token-from-model");
    expect(url).toContain("ajax=1");
    expect(fetchMock.mock.calls[0][1]?.credentials).toBe("same-origin");
  });

  it(
    "accepts the body as JSON even though the game answers text/html — " +
      "measured on the live game, so gating on Content-Type would reject " +
      "every response",
    async () => {
      mockFetch(TOWN_RESPONSE, { contentType: "text/html; charset=UTF-8" });
      await expect(ikariamRequest({ view: "townHall" })).resolves.toHaveLength(
        3,
      );
    },
  );

  it("refuses to send anything when the game has not loaded", async () => {
    delete (window as any).ikariam;
    const fetchMock = mockFetch(TOWN_RESPONSE);

    await expect(ikariamRequest({ view: "townHall" })).rejects.toThrow(
      /No actionRequest/,
    );
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("reports an HTTP failure rather than parsing the error page", async () => {
    mockFetch("<html>Gateway timeout</html>", { status: 504 });
    await expect(ikariamRequest({ view: "townHall" })).rejects.toThrow(
      /HTTP 504/,
    );
  });

  it("throws the status with it, which is what tells a lost request apart (Pirate)", async () => {
    mockFetch("<html>Service unavailable</html>", { status: 503 });
    const failure = ikariamRequest({ view: "townHall" });
    await expect(failure).rejects.toBeInstanceOf(IkariamHttpError);
    await expect(failure).rejects.toMatchObject({ status: 503 });
  });

  it("says what happened when the session has expired into a login page", async () => {
    mockFetch("<!doctype html><html>login</html>");
    await expect(ikariamRequest({ view: "townHall" })).rejects.toThrow(
      /not JSON/,
    );
  });

  it("rejects JSON that is not a response array", async () => {
    mockFetch({ error: "nope" });
    await expect(ikariamRequest({ view: "townHall" })).rejects.toThrow(
      /not a response array/,
    );
  });
});

describe("the action request token", () => {
  it("starts from the model", () => {
    expect(actionRequestToken()).toBe("token-from-model");
  });

  it(
    "puts the token the server answered with into the game's model — the " +
      "page's next request carries the model's, and the server refuses an " +
      "old one after an action of ours",
    async () => {
      const fetchMock = mockFetch(TOWN_RESPONSE);
      await ikariamRequest({ view: "townHall" });
      expect((window as any).ikariam.model.actionRequest).toBe(
        "token-from-response",
      );
      expect(actionRequestToken()).toBe("token-from-response");

      await ikariamRequest({ view: "townHall" }, { minGapMs: 0 });
      expect(String(fetchMock.mock.calls[1][0])).toContain(
        "actionRequest=token-from-response",
      );
    },
  );

  it(
    "sends the model's token over its own newest — the page's request or " +
      "the other script's moved it there after ours",
    async () => {
      const fetchMock = mockFetch(TOWN_RESPONSE);
      await ikariamRequest({ view: "townHall" });
      (window as any).ikariam.model.actionRequest = "token-moved-by-the-page";

      await ikariamRequest({ view: "townHall" }, { minGapMs: 0 });
      expect(String(fetchMock.mock.calls[1][0])).toContain(
        "actionRequest=token-moved-by-the-page",
      );
    },
  );

  it("falls back to its own newest when the model cannot be read", async () => {
    mockFetch(TOWN_RESPONSE);
    await ikariamRequest({ view: "townHall" });
    (window as any).ikariam = {};
    expect(actionRequestToken()).toBe("token-from-response");
  });

  it("keeps the old token when a response carries none", async () => {
    mockFetch([["changeView", ["city", ""]]]);
    await ikariamRequest({ view: "townHall" });
    expect(actionRequestToken()).toBe("token-from-model");
  });
});

describe("response handlers", () => {
  it("hands every response to whoever registered", async () => {
    const seen: unknown[][] = [];
    onResponse((entries) => seen.push(entries));
    mockFetch(TOWN_RESPONSE);

    await ikariamRequest({ view: "townHall" });
    expect(seen).toHaveLength(1);
    expect(seen[0]).toHaveLength(3);
  });

  it("a throwing handler does not fail the request or the others", async () => {
    const good = vi.fn();
    onResponse(() => {
      throw new Error("handler is broken");
    });
    onResponse(good);
    mockFetch(TOWN_RESPONSE);

    await expect(ikariamRequest({ view: "townHall" })).resolves.toBeTruthy();
    expect(good).toHaveBeenCalledTimes(1);
  });

  it("unregisters", async () => {
    const handler = vi.fn();
    onResponse(handler)();
    mockFetch(TOWN_RESPONSE);

    await ikariamRequest({ view: "townHall" });
    expect(handler).not.toHaveBeenCalled();
  });
});

describe("throttling", () => {
  it("spaces requests out rather than bursting", async () => {
    vi.useFakeTimers();
    try {
      const fetchMock = mockFetch(TOWN_RESPONSE);
      await ikariamRequest({ view: "townHall" }, { minGapMs: 500 });
      expect(fetchMock).toHaveBeenCalledTimes(1);

      const second = ikariamRequest({ view: "townHall" }, { minGapMs: 500 });
      await vi.advanceTimersByTimeAsync(100);
      // Still waiting out the gap.
      expect(fetchMock).toHaveBeenCalledTimes(1);

      await vi.advanceTimersByTimeAsync(500);
      await second;
      expect(fetchMock).toHaveBeenCalledTimes(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("does not delay the first request of a run", async () => {
    vi.useFakeTimers();
    try {
      const fetchMock = mockFetch(TOWN_RESPONSE);
      const first = ikariamRequest({ view: "townHall" }, { minGapMs: 5000 });
      await vi.advanceTimersByTimeAsync(0);
      await first;
      expect(fetchMock).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("fetchTown", () => {
  it("asks for the Town Hall, which is the view that carries the layout", async () => {
    const fetchMock = mockFetch(TOWN_RESPONSE);
    await fetchTown(297042);

    const url = String(fetchMock.mock.calls[0][0]);
    expect(url).toContain("view=townHall");
    expect(url).toContain("position=0");
    expect(url).toContain("backgroundView=city");
    expect(url).toContain("cityId=297042");
    expect(url).toContain("currentCityId=297042");
  });
});

describe("the bridge between the two scripts", () => {
  /**
   * Send Resources and Empire Overview are separate bundles, so each carries
   * its OWN instance of this module. `vi.resetModules()` reproduces exactly
   * that: two imports that share no module state, only the page.
   */
  async function twoBundles() {
    vi.resetModules();
    const board = await import("./http");
    vi.resetModules();
    const sender = await import("./http");
    return { board, sender };
  }

  beforeEach(() => {
    (window as any).ikariam = { model: { actionRequest: "token" } };
  });

  it(
    "delivers a town fetched by one script to a subscriber in the other — " +
      "with the handlers held in a module array they sat in different copies " +
      "and never met, so a scan updated nothing",
    async () => {
      const { board, sender } = await twoBundles();
      board.resetHttpState();
      sender.resetHttpState();

      const seen: unknown[][] = [];
      const off = board.onResponse((entries) => seen.push(entries));

      (globalThis as any).fetch = vi.fn(async () => ({
        ok: true,
        status: 200,
        headers: { get: () => "text/html" },
        text: async () =>
          JSON.stringify([["updateGlobalData", { id: 297034 }]]),
      }));

      await sender.fetchTown(297034);

      expect(seen).toHaveLength(1);
      expect(seen[0][0]).toEqual(["updateGlobalData", { id: 297034 }]);
      off();
    },
  );

  it("stops delivering once the subscriber unregisters", async () => {
    const { board, sender } = await twoBundles();
    board.resetHttpState();
    sender.resetHttpState();

    const seen: unknown[][] = [];
    board.onResponse((entries) => seen.push(entries))();

    (globalThis as any).fetch = vi.fn(async () => ({
      ok: true,
      status: 200,
      headers: { get: () => "text/html" },
      text: async () => JSON.stringify([["updateGlobalData", {}]]),
    }));

    await sender.fetchTown(297034);

    expect(seen).toHaveLength(0);
  });

  it("carries on when one subscriber throws", async () => {
    const { board, sender } = await twoBundles();
    board.resetHttpState();
    sender.resetHttpState();

    const seen: string[] = [];
    const offBad = board.onResponse(() => {
      throw new Error("bad subscriber");
    });
    const offGood = board.onResponse(() => seen.push("good"));

    (globalThis as any).fetch = vi.fn(async () => ({
      ok: true,
      status: 200,
      headers: { get: () => "text/html" },
      text: async () => JSON.stringify([["updateGlobalData", {}]]),
    }));

    await expect(sender.fetchTown(297034)).resolves.toBeDefined();
    expect(seen).toEqual(["good"]);

    offBad();
    offGood();
  });
});

describe("the sync announcement", () => {
  it(
    "reaches the other script's copy of this module — the board hears when " +
      "Send Resources starts and ends a refresh of every town",
    async () => {
      vi.resetModules();
      const board = await import("./http");
      vi.resetModules();
      const sender = await import("./http");

      const heard: boolean[] = [];
      const off = board.onSyncChange((running) => heard.push(running));

      sender.announceSync(true);
      sender.announceSync(false);
      off();
      sender.announceSync(true);

      expect(heard).toEqual([true, false]);
    },
  );
});

describe("quick upgrade", () => {
  /** A building view as the game sends it, with its upgrade button. */
  function buildingView(href: string): unknown[] {
    return [
      ["updateGlobalData", { actionRequest: "token-after-view" }],
      [
        "changeView",
        [
          "academy",
          `<div id="buildingUpgrade"><a id="js_buildingUpgradeButton" class="button" href="${href}">Upgrade</a></div>` +
            `<form><input type="hidden" name="actionRequest" value="token-after-view"></form>`,
        ],
      ],
    ];
  }

  const UPGRADE_LINK =
    "?action=CityScreen&function=upgradeBuilding&cityId=297042&position=5&level=15&actionRequest=token-in-link";

  function feedback(type: number, text = ""): unknown[] {
    return [["provideFeedback", [{ location: 1, type, text }]]];
  }

  /** Answer each request with the next body, in order. */
  function mockFetchSequence(bodies: unknown[]) {
    const fn = vi.fn(async (_url: string, _init?: RequestInit) => {
      const body = bodies.shift();
      return {
        ok: true,
        status: 200,
        headers: { get: () => "text/html" },
        text: async () => JSON.stringify(body),
      };
    });
    (globalThis as any).fetch = fn;
    return fn;
  }

  beforeEach(() => {
    localStorage.clear();
  });

  it("finds the button's link wherever it sits in the response", () => {
    expect(findUpgradeLink(buildingView(UPGRADE_LINK))).toBe(UPGRADE_LINK);
    expect(findUpgradeLink(TOWN_RESPONSE)).toBeNull();
  });

  it("treats a button that leads nowhere as no button", () => {
    expect(findUpgradeLink(buildingView("#"))).toBeNull();
  });

  it("reads the game's verdict, as plain text", () => {
    expect(
      responseFeedback(feedback(11, "<b>Not enough</b>   resources")),
    ).toEqual({ type: 11, text: "Not enough resources" });
    expect(responseFeedback(feedback(10))).toEqual({ type: 10, text: null });
    expect(responseFeedback(TOWN_RESPONSE)).toBeNull();
  });

  it(
    "opens the building, then sends the button's own link with a fresh " +
      "token — not a link put together here",
    async () => {
      const fetchMock = mockFetchSequence([
        buildingView(UPGRADE_LINK),
        feedback(SUCCESS_FEEDBACK_TYPE),
      ]);

      await expect(
        upgradeBuildingNow(297042, "academy", 5, { minGapMs: 0 }),
      ).resolves.toEqual({ started: true, reason: null });

      const viewUrl = String(fetchMock.mock.calls[0][0]);
      expect(viewUrl).toContain("view=academy");
      expect(viewUrl).toContain("position=5");
      expect(viewUrl).toContain("currentCityId=297042");

      const upgradeUrl = new URLSearchParams(
        String(fetchMock.mock.calls[1][0]).split("?")[1],
      );
      expect(upgradeUrl.get("function")).toBe("upgradeBuilding");
      expect(upgradeUrl.get("level")).toBe("15");
      expect(upgradeUrl.get("actionRequest")).toBe("token-after-view");
      expect(upgradeUrl.getAll("actionRequest")).toHaveLength(1);
    },
  );

  it("passes on the game's reason when it does not start", async () => {
    mockFetchSequence([
      buildingView(UPGRADE_LINK),
      feedback(11, "Another building is under construction"),
    ]);
    await expect(
      upgradeBuildingNow(297042, "academy", 5, { minGapMs: 0 }),
    ).resolves.toEqual({
      started: false,
      reason: "Another building is under construction",
    });
  });

  it("sends nothing more when the view has no live button", async () => {
    const fetchMock = mockFetchSequence([buildingView("#")]);
    await expect(
      upgradeBuildingNow(297042, "academy", 5, { minGapMs: 0 }),
    ).resolves.toEqual({ started: false, reason: null });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it(
    "keeps what the game answered for Bug Report — these answers had never " +
      "been captured, so the first runs on the game are the check",
    async () => {
      mockFetchSequence([
        buildingView(UPGRADE_LINK),
        feedback(SUCCESS_FEEDBACK_TYPE),
      ]);
      await upgradeBuildingNow(297042, "academy", 5, { minGapMs: 0 });

      const [trace] = quickUpgradeTraces();
      expect(trace).toMatchObject({
        cityId: "297042",
        buildingView: "academy",
        position: "5",
        upgradeLink: UPGRADE_LINK.replace("token-in-link", TOKEN_PLACEHOLDER),
        outcome: { started: true, reason: null },
        error: null,
      });
      expect(trace.upgradeButton).toContain("js_buildingUpgradeButton");
      expect(trace.viewResponse).toContain("changeView");
      expect(trace.upgradeResponse).toContain("provideFeedback");
    },
  );

  it(
    "REGRESSION: keeps no session token in what Bug Report saves - the " +
      "trace held the raw responses, the button and its link, all carrying " +
      "the token, in a file the player is asked to share",
    async () => {
      mockFetchSequence([
        buildingView(UPGRADE_LINK),
        [
          ["updateGlobalData", { actionRequest: "token-after-upgrade" }],
          ...feedback(SUCCESS_FEEDBACK_TYPE),
        ],
      ]);
      await upgradeBuildingNow(297042, "academy", 5, { minGapMs: 0 });

      const saved = JSON.stringify(quickUpgradeTraces());
      for (const token of [
        "token-from-model",
        "token-after-view",
        "token-in-link",
        "token-after-upgrade",
      ]) {
        expect(saved).not.toContain(token);
      }
      expect(saved).toContain(TOKEN_PLACEHOLDER);
    },
  );

  it("keeps a run that failed too, with its error, and still fails it", async () => {
    mockFetchSequence(["<html>login</html>"]);
    await expect(
      upgradeBuildingNow(297042, "academy", 5, { minGapMs: 0 }),
    ).rejects.toThrow(/not a response array|not JSON/);
    expect(quickUpgradeTraces()[0].error).toMatch(
      /not a response array|not JSON/,
    );
  });

  it("keeps only the last five runs", async () => {
    for (let run = 0; run < 7; run++) {
      mockFetchSequence([buildingView("#")]);
      await upgradeBuildingNow(297042, "academy", run, { minGapMs: 0 });
    }
    expect(quickUpgradeTraces().map((trace) => trace.position)).toEqual([
      "2",
      "3",
      "4",
      "5",
      "6",
    ]);
  });
});

describe("the game's notepad", () => {
  /** What the notepad's save answered on s303-en, 29/10. */
  const SAVE_ANSWER = {
    dataForJSCallback: [],
    actionRequest: "token-after-save",
  };

  /** A notepad view: the box sits in the HTML of a changeView entry. */
  function notesView(boxHtml: string): unknown[] {
    return [
      ["updateGlobalData", { actionRequest: "token-from-view" }],
      ["changeView", ["avatarNotes", `<div class="notes">${boxHtml}</div>`]],
    ];
  }

  it("saves with a form POST to the action the game uses", async () => {
    const fetchMock = mockFetch(SAVE_ANSWER);
    await saveAvatarNotes("|;>.@", { minGapMs: 0 });

    const [url, init] = fetchMock.mock.calls[0];
    expect(String(url)).toBe(
      "/index.php?action=Diplomacy&function=saveAvatarNotes",
    );
    expect(init?.method).toBe("POST");
    expect(init?.credentials).toBe("same-origin");
    const body = new URLSearchParams(String(init?.body));
    expect(body.get("notes")).toBe("|;>.@");
    expect(body.get("ajax")).toBe("1");
    expect(body.get("actionRequest")).toBe("token-from-model");
  });

  it("takes the new token from the top of the save's answer", async () => {
    mockFetch(SAVE_ANSWER);
    await saveAvatarNotes("x", { minGapMs: 0 });
    expect(actionRequestToken()).toBe("token-after-save");
    expect((window as any).ikariam.model.actionRequest).toBe(
      "token-after-save",
    );
  });

  it("refuses an answer that is not an object", async () => {
    mockFetch(TOWN_RESPONSE);
    await expect(
      postIkariamForm({ action: "x" }, {}, { minGapMs: 0 }),
    ).rejects.toThrow(/not a response object/);
    mockFetch("<html>login</html>");
    await expect(saveAvatarNotes("x", { minGapMs: 0 })).rejects.toThrow(
      /not JSON/,
    );
  });

  it("fails a save the server answered with an error status", async () => {
    mockFetch(SAVE_ANSWER, { status: 500 });
    await expect(saveAvatarNotes("x", { minGapMs: 0 })).rejects.toThrow(
      /HTTP 500/,
    );
  });

  it("reads the notepad through view=avatarNotes", async () => {
    const fetchMock = mockFetch(
      notesView(
        `<textarea id="js_notesMessages" class="notesTextBox">Q1a100000|</textarea>`,
      ),
    );
    await expect(readAvatarNotes({ minGapMs: 0 })).resolves.toBe("Q1a100000|");
    expect(String(fetchMock.mock.calls[0][0])).toContain("view=avatarNotes");
  });

  it("reads the box's text with the HTML entities decoded", () => {
    expect(
      findNotesText(
        notesView(
          `<textarea id="js_notesMessages">|;&gt;.@ &amp; &lt;b&gt;</textarea>`,
        ),
      ),
    ).toBe("|;>.@ & <b>");
  });

  it("finds the box wherever the response puts it", () => {
    const html = `<div id="js_notesMessages">deep</div>`;
    expect(findNotesText({ a: [1, { b: ["x", html] }] })).toBe("deep");
  });

  it("reads an empty notepad as empty", () => {
    expect(
      findNotesText(notesView(`<textarea id="js_notesMessages"></textarea>`)),
    ).toBe("");
  });

  it("fails a read with no notepad box, rather than call the notepad empty", async () => {
    expect(findNotesText(TOWN_RESPONSE)).toBeNull();
    // The id named in a script is not the box.
    expect(findNotesText(["var box = 'js_notesMessages';"])).toBeNull();
    mockFetch(TOWN_RESPONSE);
    await expect(readAvatarNotes({ minGapMs: 0 })).rejects.toThrow(
      /no notepad text box/,
    );
  });
});

describe("the trace of the tool's own requests", () => {
  beforeEach(() => localStorage.clear());

  it(
    "keeps one short line per request, with tags of the token sent and " +
      "received, never the tokens themselves",
    async () => {
      mockFetch(TOWN_RESPONSE);
      await ikariamRequest({ view: "townHall", cityId: 297042, position: 0 });
      mockFetch({ dataForJSCallback: [], actionRequest: "token-after-post" });
      await postIkariamForm(
        { action: "Diplomacy", function: "saveAvatarNotes" },
        { notes: "Q2ab|" },
        { minGapMs: 0 },
      );

      const lines = toolRequestTraces();
      const model = tokenTag("token-from-model");
      const fromGet = tokenTag("token-from-response");
      const fromPost = tokenTag("token-after-post");
      expect(lines).toHaveLength(2);
      expect(lines[0]).toMatch(
        new RegExp(
          `^\\d\\d:\\d\\d:\\d\\d view=townHall&cityId=297042 ${model}>${fromGet}$`,
        ),
      );
      // The POST went with the token the GET was answered with.
      expect(lines[1]).toMatch(
        new RegExp(
          `action=Diplomacy&function=saveAvatarNotes ${fromGet}>${fromPost}$`,
        ),
      );
      expect(lines.join("\n")).not.toContain("token-");
    },
  );

  it("notes a failed request in a few words", async () => {
    mockFetch("<html>login</html>");
    await expect(ikariamRequest({ view: "avatarNotes" })).rejects.toThrow();

    const [line] = toolRequestTraces();
    expect(line).toContain("view=avatarNotes");
    expect(line).toContain("failed: Ikariam returned");
    expect(line.length).toBeLessThan(120);
  });

  it("keeps the newest 10", async () => {
    mockFetch(TOWN_RESPONSE);
    for (let i = 0; i < 12; i++) {
      await ikariamRequest({ view: "townHall", cityId: i }, { minGapMs: 0 });
    }
    const lines = toolRequestTraces();
    expect(lines).toHaveLength(10);
    expect(lines[0]).toContain("cityId=2 ");
    expect(lines[9]).toContain("cityId=11 ");
  });

  it("tags a token the same way every time, and different tokens apart", () => {
    expect(tokenTag("abc")).toBe(tokenTag("abc"));
    expect(tokenTag("abc")).not.toBe(tokenTag("abd"));
    expect(tokenTag("abc")).not.toContain("abc");
    expect(tokenTag(null)).toBeNull();
  });
});

describe("the trace of town switches that did not land", () => {
  beforeEach(() => localStorage.clear());

  it(
    "keeps the main facts: the answer's line, the token tags, and the " +
      "tool's last requests",
    async () => {
      mockFetch(TOWN_RESPONSE);
      await ikariamRequest({ view: "townHall", cityId: 297042 });
      (window as any).ikariam.model.actionRequest = "token-moved-by-the-page";

      recordTownSwitch({
        kind: "answered without a reload",
        target: "city id 297034",
        pageTown: "C-Thebes",
        answer: "city id 297034 -> [updateGlobalData] (no custom)",
        sentToken: "stale1",
      });

      const [trace] = townSwitchTraces();
      expect(trace).toMatchObject({
        kind: "answered without a reload",
        target: "city id 297034",
        pageTown: "C-Thebes",
        answer: "city id 297034 -> [updateGlobalData] (no custom)",
        tokens:
          `sent ${tokenTag("stale1")}, ` +
          `page ${tokenTag("token-moved-by-the-page")}, ` +
          `tool ${tokenTag("token-from-response")}`,
      });
      expect(trace.toolRequests).toHaveLength(1);
      expect(trace.toolRequests[0]).toContain("view=townHall&cityId=297042");
      expect(JSON.stringify(trace)).not.toMatch(/stale1|token-/);
    },
  );

  it("keeps the newest 5, each with at most 5 of the tool's requests", async () => {
    mockFetch(TOWN_RESPONSE);
    for (let i = 0; i < 8; i++) {
      await ikariamRequest({ view: "townHall", cityId: i }, { minGapMs: 0 });
    }
    for (let i = 0; i < 7; i++) {
      recordTownSwitch({
        kind: "k",
        target: `t${i}`,
        pageTown: null,
        answer: null,
        sentToken: null,
      });
    }
    const traces = townSwitchTraces();
    expect(traces.map((t) => t.target)).toEqual(["t2", "t3", "t4", "t5", "t6"]);
    expect(traces[0].toolRequests).toHaveLength(5);
  });
});

describe("the session token between requests", () => {
  /** A response carrying `token`, as a view or an action answers. */
  const answerWith = (token: string) => [
    ["updateGlobalData", { actionRequest: token }],
    ["changeView", ["city", ""]],
  ];

  it(
    "REGRESSION: does not put back a token the server answered with " +
      "unchanged - a view answered late rolled the page back over the token " +
      "a newer action had moved it to",
    async () => {
      (globalThis as any).fetch = vi.fn(async () => {
        // Meanwhile an action of the other script's moved the token on.
        (window as any).ikariam.model.actionRequest = "token-moved-meanwhile";
        return {
          ok: true,
          status: 200,
          headers: { get: () => "text/html" },
          text: async () => JSON.stringify(answerWith("token-from-model")),
        };
      });

      await ikariamRequest({ view: "townHall" });

      expect((window as any).ikariam.model.actionRequest).toBe(
        "token-moved-meanwhile",
      );
    },
  );

  it("still takes a token the server moved on", async () => {
    mockFetch(answerWith("token-new"));
    await ikariamRequest({ view: "townHall" });
    expect((window as any).ikariam.model.actionRequest).toBe("token-new");
  });

  it(
    "reads the token once its turn has come, not before the wait - it " +
      "could be a stale one by then",
    async () => {
      vi.useFakeTimers();
      try {
        const fetchMock = mockFetch(answerWith("token-from-model"));
        await ikariamRequest({ view: "townHall" }, { minGapMs: 500 });

        const second = ikariamRequest({ view: "townHall" }, { minGapMs: 500 });
        await vi.advanceTimersByTimeAsync(100);
        (window as any).ikariam.model.actionRequest = "token-moved-meanwhile";
        await vi.advanceTimersByTimeAsync(500);
        await second;

        expect(String(fetchMock.mock.calls[1][0])).toContain(
          "actionRequest=token-moved-meanwhile",
        );
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it(
    "spaces out two requests started at once - each worked out the same " +
      "wait and both went together",
    async () => {
      vi.useFakeTimers();
      try {
        const fetchMock = mockFetch(answerWith("token-from-model"));
        await ikariamRequest({ view: "townHall" }, { minGapMs: 500 });

        const both = Promise.all([
          ikariamRequest({ view: "a" }, { minGapMs: 500 }),
          ikariamRequest({ view: "b" }, { minGapMs: 500 }),
        ]);
        await vi.advanceTimersByTimeAsync(600);
        expect(fetchMock).toHaveBeenCalledTimes(2);
        await vi.advanceTimersByTimeAsync(500);
        await both;
        expect(fetchMock).toHaveBeenCalledTimes(3);
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it(
    "spaces requests out across the two scripts - each copy of this " +
      "module kept its own last request time",
    async () => {
      vi.useFakeTimers();
      try {
        vi.resetModules();
        const board = await import("./http");
        vi.resetModules();
        const sender = await import("./http");
        board.resetHttpState();
        sender.resetHttpState();
        const fetchMock = mockFetch(answerWith("token-from-model"));

        await board.ikariamRequest({ view: "townHall" }, { minGapMs: 500 });
        const second = sender.ikariamRequest(
          { view: "townHall" },
          { minGapMs: 500 },
        );
        await vi.advanceTimersByTimeAsync(100);
        expect(fetchMock).toHaveBeenCalledTimes(1);
        await vi.advanceTimersByTimeAsync(500);
        await second;
        expect(fetchMock).toHaveBeenCalledTimes(2);
      } finally {
        vi.useRealTimers();
      }
    },
  );

  it(
    "takes the token a refused form answer carries - a refusal comes as " +
      "the usual response array, and its token was thrown away with it",
    async () => {
      mockFetch([
        ["updateGlobalData", { actionRequest: "token-after-refusal" }],
        [
          "provideFeedback",
          [{ type: 11, text: "The last action was invalid" }],
        ],
      ]);

      await expect(
        postIkariamForm({ action: "x" }, {}, { minGapMs: 0 }),
      ).rejects.toThrow(/not a response object/);
      expect((window as any).ikariam.model.actionRequest).toBe(
        "token-after-refusal",
      );
    },
  );

  it(
    "puts a moved token into the town switch form's own field - the form " +
      "sends that field, not the model",
    async () => {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<form id="changeCityForm"><input type="hidden" name="actionRequest" ` +
          `id="js_ChangeCityActionRequest" value="token-from-model"></form>`,
      );
      try {
        mockFetch(answerWith("token-new"));
        await ikariamRequest({ view: "townHall" });
        expect(
          (
            document.getElementById(
              "js_ChangeCityActionRequest",
            ) as HTMLInputElement
          ).value,
        ).toBe("token-new");
      } finally {
        document.getElementById("changeCityForm")?.remove();
      }
    },
  );
});

describe("the gap between the two scripts' requests", () => {
  it(
    "REGRESSION: keeps the gap when both scripts start waiting from the " +
      "same request - each booked its slot only after its wait, so the two " +
      "went out together",
    async () => {
      vi.useFakeTimers();
      try {
        const sentAt: number[] = [];
        (globalThis as any).fetch = vi.fn(async () => {
          sentAt.push(Date.now());
          return {
            ok: true,
            status: 200,
            headers: { get: () => "text/html" },
            text: async () =>
              JSON.stringify([["updateGlobalData", { actionRequest: "t" }]]),
          };
        });
        // Each userscript bundles its own copy of this module.
        vi.resetModules();
        const board = await import("./http");
        board.resetHttpState();
        vi.resetModules();
        const sendResources = await import("./http");

        await board.ikariamRequest({ view: "townHall" });
        await vi.advanceTimersByTimeAsync(50);
        const boardNext = board.ikariamRequest({ view: "townHall" });
        await vi.advanceTimersByTimeAsync(10);
        const other = sendResources.ikariamRequest({ view: "townHall" });
        await vi.advanceTimersByTimeAsync(1000);
        await Promise.all([boardNext, other]);

        expect(sentAt).toHaveLength(3);
        expect(sentAt[1] - sentAt[0]).toBeGreaterThanOrEqual(300);
        expect(sentAt[2] - sentAt[1]).toBeGreaterThanOrEqual(300);
      } finally {
        vi.useRealTimers();
      }
    },
  );
});
