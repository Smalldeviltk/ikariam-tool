import { beforeEach, describe, expect, it, vi } from "vitest";
import { classifyKey } from "@core/data-transfer";
import { isNotificationEnabled } from "@core/notifications";
import { getState, initState } from "../state";
import {
  buildPanel,
  COLLAPSED_GROUPS_KEY,
  GROUP_ATTR,
  GROUP_COLLAPSED_CLASS,
  LAUNCHER_CLASS,
  NOTIFICATION_SWITCH_ATTR,
  PIRATE_HOLD_ID,
  PIRATE_POINTS_ID,
  refreshPirateHold,
  refreshPirateCapturePoints,
  setAutoBuildButtonLabel,
  setQueueButtonLabel,
  setTransferInfo,
  refreshWineWarning,
  renderWineWarning,
  togglePanel,
  WINDOW_ID,
  WINE_WARNING_ID,
} from "./panel";

// Silence the logger, but keep its other exports (its storage key is read by
// the data export).
vi.mock("@core/logger", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@core/logger")>()),
  logInfo: () => {},
  clearLog: () => {},
  initLogger: () => {},
}));

/** The game's left menu, as the live capture found it. */
const GAME_MENU =
  `<div id="js_viewCityMenu"><ul class="menu_slots">` +
  `<li class="expandable slot1"></li>` +
  `<li class="expandable slot2"></li>` +
  `</ul></div>`;

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = `<div id="container"></div><div id="footer"></div>`;
  document.head.innerHTML = "";
  initState("tester");
});

describe("buildPanel", () => {
  it("shows the window on the first load, as the Empire Overview board does", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();

    const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;
    expect(win).toBeTruthy();
    expect(win.hidden).toBe(false);
  });

  it(
    "shows the window on every load, even one stored as closed by a build " +
      "that could close it — it is always on screen now, folded or not",
    () => {
      getState().account.setJSON(`ikaWindowOpen_${WINDOW_ID}`, false);
      document.body.innerHTML += GAME_MENU;
      buildPanel();

      const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;
      expect(win.hidden).toBe(false);
      expect(win.querySelector(".ika-window-close")).toBeNull();
    },
  );

  it("folds on Escape and unfolds on the next, never hiding", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();
    const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(win.hidden).toBe(false);
    expect(win.classList.contains("ika-window-collapsed")).toBe(true);

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(win.hidden).toBe(false);
    expect(win.classList.contains("ika-window-collapsed")).toBe(false);
  });

  it("is idempotent — a second call does not build a second window", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();
    buildPanel();

    expect(document.querySelectorAll(`#${WINDOW_ID}`)).toHaveLength(1);
    expect(document.querySelectorAll(`.${LAUNCHER_CLASS}`)).toHaveLength(1);
  });

  it(
    "REGRESSION: adds its menu entry WITHOUT `expandable` — an `expandable` " +
      "entry stopped the game redrawing the header after a manual shipment; " +
      "one shaped like IkaEasy's (`slot<index>`, no `expandable`) did not",
    () => {
      document.body.innerHTML += GAME_MENU;
      const gameEntries = document.querySelector(".menu_slots")!.innerHTML;
      buildPanel();

      const entry = document.querySelector<HTMLElement>(
        `.menu_slots > li.${LAUNCHER_CLASS}`,
      );
      expect(entry).toBeTruthy();
      expect(entry!.classList.contains("expandable")).toBe(false);
      expect(entry!.classList.contains("slot2")).toBe(true);
      expect(entry!.textContent).toContain("Send Resources");
      // The game's own entries are untouched, and come first.
      expect(document.querySelector(".menu_slots")!.innerHTML).toMatch(
        new RegExp(`^${gameEntries}`),
      );
    },
  );

  it("shows no fixed button when the game menu is on the page", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();

    expect(document.querySelector(`button.${LAUNCHER_CLASS}`)).toBeNull();
  });

  it(
    "opens through a fixed button on a page without the game menu — " +
      "without it there is no way to open the window at all",
    () => {
      buildPanel();

      const launcher = document.querySelector<HTMLElement>(
        `button.${LAUNCHER_CLASS}`,
      );
      expect(launcher).toBeTruthy();
      expect(launcher!.style.position).toBe("fixed");
      expect(launcher!.textContent).toContain("Send Resources");
    },
  );

  it("folds and unfolds from the menu entry, never hiding", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();

    const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;
    const entry = document.querySelector<HTMLElement>(
      `.menu_slots > li.${LAUNCHER_CLASS}`,
    )!;

    entry.click();
    expect(win.hidden).toBe(false);
    expect(win.classList.contains("ika-window-collapsed")).toBe(true);
    entry.click();
    expect(win.classList.contains("ika-window-collapsed")).toBe(false);
  });

  it("folds and unfolds from the launcher, never hiding", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();

    const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;
    const launcher = document.querySelector<HTMLElement>(`.${LAUNCHER_CLASS}`)!;

    launcher.click();
    expect(win.hidden).toBe(false);
    expect(win.classList.contains("ika-window-collapsed")).toBe(true);

    launcher.click();
    expect(win.classList.contains("ika-window-collapsed")).toBe(false);
  });

  it("keeps every control, grouped by feature rather than in one row", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();
    const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;

    const groups = [...win.querySelectorAll(".ika-group-title")].map(
      (el) => el.textContent,
    );
    expect(groups).toEqual([
      "Wine",
      "Transport",
      "Build",
      "Pirate",
      "Queue",
      "Account",
      "Data",
      "Notifications",
    ]);

    // Every action the old flat panel offered is still reachable.
    const actions = [...win.querySelectorAll("[data-ika-action]")].map((el) =>
      el.getAttribute("data-ika-action"),
    );
    for (const name of [
      "wine.autoRun",
      "wine.settings",
      "queue.toggle",
      "send.settings",
      "ship.calibrate",
      "build.toggleTimer",
      "build.settings",
      "build.scan",
      "pirate.toggle",
      "pirate.settings",
      "account.update",
      "data.export",
      "data.import",
      "bug.report",
      "log.clear",
    ]) {
      expect(actions).toContain(name);
    }
    // Build's one-lap Start is gone: Start Build is its only start.
    expect(actions).not.toContain("build.startNow");
    const buildButtons = [
      ...win.querySelectorAll<HTMLElement>('[data-ika-group="build"] button'),
    ].map((button) => button.textContent);
    expect(buildButtons).toEqual(["Start Build", "Settings", "Scan"]);
  });

  it(
    "keeps the account summary and the log inside the window — the summary " +
      "used to sit in a block that was `display:none`, so the Bug Report " +
      "button next to it could never be clicked",
    () => {
      document.body.innerHTML += GAME_MENU;
      buildPanel();
      const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;

      expect(win.querySelector("#summaryAccountList")).toBeTruthy();
      expect(win.querySelector("#txtLogger")).toBeTruthy();
      expect(win.querySelector("#btnBugReport")).toBeTruthy();
    },
  );
});

describe("live state", () => {
  beforeEach(() => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();
  });

  it("names each start button after what it runs, before and after a flip", () => {
    const transport = document.querySelector("#btnStartScript")!;
    const build = document.querySelector("#btnStartAutoBuild")!;
    expect(transport.textContent).toBe("Start Transport");
    expect(build.textContent).toBe("Start Build");

    setQueueButtonLabel(true);
    expect(transport.textContent).toBe("Stop Transport");
    expect(build.textContent).toBe("Start Build");
    setQueueButtonLabel(false);
    expect(transport.textContent).toBe("Start Transport");

    setAutoBuildButtonLabel(true);
    expect(build.textContent).toBe("Stop Build");
    expect(transport.textContent).toBe("Start Transport");
    setAutoBuildButtonLabel(false);
    expect(build.textContent).toBe("Start Build");
  });

  it("puts the transfer status in the footer", () => {
    setTransferInfo("Nothing is transferring");
    expect(document.querySelector(".ika-window-footer")!.textContent).toMatch(
      /^Nothing is transferring/,
    );
  });

  it(
    "shows the idle ships and action points from the game's header — the two " +
      "things a queued shipment waits on",
    () => {
      document.body.insertAdjacentHTML(
        "beforeend",
        `<span id="js_GlobalMenu_freeTransporters">227</span>` +
          `<span id="js_GlobalMenu_freeFreighters">5</span>` +
          `<li id="js_GlobalMenu_maxActionPoints">11</li>`,
      );

      setTransferInfo("Nothing is transferring");

      const footer = document.querySelector(".ika-window-footer")!.textContent;
      expect(footer).toContain("Idle ships 227 + 5 freighters");
      expect(footer).toContain("AP 11");
    },
  );

  it(
    "shows how many orders are still queued — the old panel had no way to " +
      "tell, which is why a stalled queue looked identical to an empty one",
    () => {
      getState().queue.push({
        type: "sendResource",
        data: { origin: "0", destination: "1", resource: "wine", amount: 1 },
      });

      setTransferInfo("Sending");

      expect(
        document.querySelector(".ika-window-footer")!.textContent,
      ).toContain("1 queued");
    },
  );

  it("folds through togglePanel, as the menu entry does", () => {
    const win = document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;
    expect(win.classList.contains("ika-window-collapsed")).toBe(false);
    togglePanel();
    expect(win.hidden).toBe(false);
    expect(win.classList.contains("ika-window-collapsed")).toBe(true);
  });
});

describe("the queue group", () => {
  beforeEach(() => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();
  });

  it(
    "is redrawn the moment the window unfolds — its ten-row cap can only be " +
      "measured on screen, and it waited for the next status tick",
    () => {
      togglePanel(); // folded
      getState().queue.push({
        type: "sendResource",
        data: { origin: "0", destination: "1", resource: "wine", amount: 7 },
      });
      expect(document.querySelector("#ikaQueueList")!.textContent).toContain(
        "queue is empty",
      );

      togglePanel(); // unfolded again

      expect(
        document.querySelector("#ikaQueueList")!.textContent,
      ).not.toContain("queue is empty");
    },
  );

  it("keeps the header rows of the capped lists in place while they scroll", () => {
    const css = [...document.querySelectorAll("style")]
      .map((style) => style.textContent)
      .join("\n");
    expect(css).toMatch(
      /\.ika-queue-scroll th, #resourceTableScroll thead th \{\s*position: sticky;/,
    );
  });

  it(
    "floats only a build table cell's own lines, not the planned level " +
      "inside a line",
    () => {
      const css = [...document.querySelectorAll("style")]
        .map((style) => style.textContent)
        .join("\n");
      expect(css).toMatch(
        /#autoBuildTable td > span \{ float: left; width: 100%;/,
      );
      expect(css).not.toMatch(/#autoBuildTable span \{/);
    },
  );

  it("lets the tool's popup frame grow with its content", () => {
    const css = [...document.querySelectorAll("style")]
      .map((style) => style.textContent)
      .join("\n");
    // The frame is itself the .popupMessage: no space between the two.
    expect(css).toMatch(
      /#ikaMationTransporterDialog\.popupMessage,\s*#ikaMationTransporterDialog \.popupContent \{ width: max-content !important; \}/,
    );
    expect(css).not.toMatch(/#ikaMationTransporterDialog \.popupMessage/);
    // Its header follows a frame wider than the game's 480px.
    expect(css).toMatch(
      /#ikaMationTransporterDialog\.popupMessage > \.header \{ width: auto !important; min-width: 480px; \}/,
    );
  });

  it("is drawn as soon as the window is built", () => {
    expect(document.querySelector("#ikaQueueList")).toBeTruthy();
    expect(document.querySelector("#ikaQueueList")!.textContent).toContain(
      "queue is empty",
    );
  });

  it("redraws on the status tick, but only while the window is unfolded", () => {
    togglePanel();
    getState().queue.push({
      type: "sendResource",
      data: { origin: "0", destination: "1", resource: "wine", amount: 7 },
    });

    // Folded: the tick must not spend work redrawing what nobody sees.
    setTransferInfo("x");
    expect(document.querySelector("#ikaQueueList")!.textContent).toContain(
      "queue is empty",
    );

    togglePanel();
    setTransferInfo("x");
    expect(document.querySelector("#ikaQueueList")!.textContent).not.toContain(
      "queue is empty",
    );
  });
});

describe("the wine warning", () => {
  /** The town dropdown `getTownList` reads. */
  function dropdown(...towns: string[]): string {
    return (
      `<div id="dropDown_js_citySelectContainer"><div class="bg"><ul>` +
      towns.map((name) => `<li><a title="${name}"> ${name}</a></li>`).join("") +
      `</ul></div></div>`
    );
  }

  /** The Empire Overview board, two wine cells per row as the live page has. */
  function board(rows: Array<[string, string, string]>): string {
    return (
      `<div id="ResTab"><table><tbody>` +
      rows
        .map(
          ([town, stock, consumption]) =>
            `<tr><td class="city_name"><span class="clickable">${town}</span></td>` +
            `<td class="resource wine"><span class="current">${stock}</span></td>` +
            `<td class="resource wine">` +
            `<span class="prodconssubsum consumption Red">${consumption}</span>` +
            `</td></tr>`,
        )
        .join("") +
      `</tbody></table></div>`
    );
  }

  it("has a place in the Wine group to render into", () => {
    document.body.innerHTML += GAME_MENU;
    buildPanel();

    const host = document.querySelector(`#${WINE_WARNING_ID}`)!;
    expect(host).toBeTruthy();
    expect(host.closest(".ika-group")!.textContent).toContain("Wine");
  });

  it(
    "says the figures are missing rather than calling every town comfortable — " +
      "an empty list means the same thing for 'all fine' and 'no idea'",
    () => {
      document.body.innerHTML = dropdown("W-Athens", "M-Corinth");
      expect(renderWineWarning()).toContain("No wine figures yet");
    },
  );

  it("reports all clear once it has figures and nothing is low", () => {
    document.body.innerHTML =
      dropdown("W-Athens") + board([["W-Athens", "100000", "-100"]]);

    const html = renderWineWarning();
    expect(html).toContain("all comfortable");
    expect(html).toContain("1 towns");
  });

  it("lists only the towns that need something, worst first", () => {
    document.body.innerHTML =
      dropdown("W-Athens", "M-Corinth", "M-Aegina") +
      board([
        ["W-Athens", "100000", "-100"],
        ["M-Corinth", "2400", "-100"],
        ["M-Aegina", "300", "-100"],
      ]);

    document.body.innerHTML += `<div id="${WINE_WARNING_ID}"></div>`;
    refreshWineWarning();
    const items = [...document.querySelectorAll(`#${WINE_WARNING_ID} li`)].map(
      (li) => li.textContent,
    );

    expect(items).toHaveLength(2);
    expect(items[0]).toContain("M-Aegina");
    expect(items[1]).toContain("M-Corinth");
  });

  it("colours by severity, so the urgent one is readable at a glance", () => {
    document.body.innerHTML =
      dropdown("W-Athens", "M-Corinth") +
      board([
        ["W-Athens", "300", "-100"],
        ["M-Corinth", "2400", "-100"],
      ]);

    const html = renderWineWarning();
    expect(html).toContain('class="ika-wine-critical"');
    expect(html).toContain('class="ika-wine-warning"');
  });

  it("escapes a town name rather than letting it build markup", () => {
    document.body.innerHTML =
      dropdown("&lt;img src=x onerror=1&gt;") +
      // Escaped in the markup, so the cell's text is the literal string —
      // which is what the board would carry if a town were named this.
      board([["&lt;img src=x onerror=1&gt;", "300", "-100"]]) +
      `<div id="${WINE_WARNING_ID}"></div>`;

    refreshWineWarning();
    const host = document.querySelector(`#${WINE_WARNING_ID}`)!;

    expect(host.querySelector("img")).toBeNull();
    expect(host.textContent).toContain("<img src=x onerror=1>");
  });

  it("does nothing when the panel has not been built", () => {
    document.body.innerHTML = dropdown("W-Athens");
    expect(() => refreshWineWarning()).not.toThrow();
  });
});

describe("the notification switches", () => {
  function tick(kind: string, permission: NotificationPermission) {
    vi.stubGlobal("Notification", {
      permission: "default",
      requestPermission: async () => permission,
    });
    buildPanel();
    const box = document.querySelector<HTMLInputElement>(
      `[${NOTIFICATION_SWITCH_ATTR}="${kind}"]`,
    )!;
    box.checked = true;
    box.dispatchEvent(new Event("change", { bubbles: true }));
    return box;
  }

  it("offers the three Send Resources kinds, all off at first", () => {
    buildPanel();
    const boxes = [
      ...document.querySelectorAll<HTMLInputElement>(
        `[${NOTIFICATION_SWITCH_ATTR}]`,
      ),
    ];
    expect(
      boxes.map((box) => box.getAttribute(NOTIFICATION_SWITCH_ATTR)),
    ).toEqual(["wineLow", "taskDropped", "pirateCaptureFailed"]);
    expect(boxes.every((box) => !box.checked)).toBe(true);
  });

  it("switches the kind on once the browser allows it", async () => {
    try {
      const box = tick("taskDropped", "granted");
      await vi.waitFor(() =>
        expect(isNotificationEnabled("taskDropped")).toBe(true),
      );
      expect(box.checked).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("unticks the box when the browser refuses", async () => {
    try {
      const box = tick("wineLow", "denied");
      await vi.waitFor(() => expect(box.checked).toBe(false));
      expect(isNotificationEnabled("wineLow")).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe("folding the whole window", () => {
  it("has a fold button in its header, and stays folded on the next load", () => {
    buildPanel();
    const win = () => document.querySelector<HTMLElement>(`#${WINDOW_ID}`)!;
    win().querySelector<HTMLElement>(".ika-window-collapse")!.click();
    expect(win().classList.contains("ika-window-collapsed")).toBe(true);

    document.body.innerHTML = `<div id="container"></div><div id="footer"></div>`;
    buildPanel();

    expect(win().classList.contains("ika-window-collapsed")).toBe(true);
    expect(classifyKey(`testerikaWindowCollapsed_${WINDOW_ID}`)).toBeNull();
  });
});

describe("collapsing a group", () => {
  /** The panel's group blocks, keyed by group. */
  function groups(): Record<string, HTMLElement> {
    return Object.fromEntries(
      [...document.querySelectorAll<HTMLElement>(`[${GROUP_ATTR}]`)].map(
        (block) => [block.getAttribute(GROUP_ATTR)!, block],
      ),
    );
  }

  function clickTitle(key: string): void {
    groups()
      [key].querySelector<HTMLElement>(".ika-group-title")!
      .dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }

  const collapsedKeys = () =>
    Object.entries(groups())
      .filter(([, block]) => block.classList.contains(GROUP_COLLAPSED_CLASS))
      .map(([key]) => key);

  it("starts with every group open", () => {
    buildPanel();

    expect(Object.keys(groups())).toEqual([
      "wine",
      "transport",
      "build",
      "pirate",
      "queue",
      "account",
      "data",
      "notifications",
    ]);
    expect(collapsedKeys()).toEqual([]);
  });

  it("collapses a group from its title, and expands it again, leaving the others alone", () => {
    buildPanel();

    clickTitle("transport");
    expect(collapsedKeys()).toEqual(["transport"]);
    // Folded away, not removed: the timer label is still found and set.
    setQueueButtonLabel(true);
    expect(document.querySelector("#btnStartScript")!.textContent).toBe(
      "Stop Transport",
    );

    clickTitle("transport");
    expect(collapsedKeys()).toEqual([]);
  });

  it(
    "REGRESSION: keeps a collapsed group collapsed on the next load — the " +
      "script reloads the page every two minutes",
    () => {
      buildPanel();
      clickTitle("wine");
      clickTitle("data");
      clickTitle("data");

      document.body.innerHTML = `<div id="container"></div><div id="footer"></div>`;
      buildPanel();

      expect(collapsedKeys()).toEqual(["wine"]);
      expect(getState().account.getJSON(COLLAPSED_GROUPS_KEY, [])).toEqual([
        "wine",
      ]);
    },
  );

  it("hides a collapsed group's body and keeps its title", () => {
    buildPanel();

    const css = [...document.head.querySelectorAll("style")]
      .map((style) => style.textContent)
      .join("\n");
    expect(css).toContain(
      `#${WINDOW_ID} .${GROUP_COLLAPSED_CLASS} > .ika-group-body { display: none; }`,
    );
  });

  it("stays out of the data export, like the window's position", () => {
    expect(classifyKey(`tester${COLLAPSED_GROUPS_KEY}`)).toBeNull();
  });
});

describe("the Pirate group's capture points", () => {
  const line = () =>
    document.querySelector(`#${PIRATE_POINTS_ID}`)!.textContent;

  it("shows a dash before any fortress view was read", () => {
    buildPanel();
    expect(line()).toBe("Capture Points: —");
  });

  it("shows the points last read, with the time they were read", () => {
    const at = new Date(2026, 10, 5, 9, 7).getTime();
    getState().account.setJSON("ikaPirateCapturePoints", {
      points: 1035,
      at,
    });
    buildPanel();
    expect(line()).toBe("Capture Points: 1,035 (at 09:07)");
  });

  it("is redrawn on demand, after a new read", () => {
    buildPanel();
    getState().account.setJSON("ikaPirateCapturePoints", {
      points: 345,
      at: new Date(2026, 10, 5, 18, 30).getTime(),
    });
    refreshPirateCapturePoints();
    expect(line()).toBe("Capture Points: 345 (at 18:30)");
  });

  it("is kept with the measurements in a data export", () => {
    expect(classifyKey("testerikaPirateCapturePoints")?.group).toBe(
      "measurements",
    );
  });
});

describe("the Pirate group's captcha hold line", () => {
  const line = () => document.querySelector<HTMLElement>(`#${PIRATE_HOLD_ID}`)!;
  const hold = (pending: boolean) =>
    getState().account.setJSON("ikaPirateRun", {
      running: false,
      nextAt: 0,
      failingSince: null,
      captchaPending: pending,
    });

  it("appears when a captcha starts holding the queue with the panel open", () => {
    buildPanel();
    expect(line().hidden).toBe(true);

    hold(true);
    refreshPirateHold();
    expect(line().hidden).toBe(false);
  });

  it("is hidden while nothing holds the queue", () => {
    buildPanel();
    expect(line().hidden).toBe(true);
  });

  it("says so while the captcha holds the queue, and goes once it is lifted", () => {
    hold(true);
    buildPanel();
    expect(line().hidden).toBe(false);
    expect(line().textContent).toContain("Queue held");

    hold(false);
    refreshPirateHold();
    expect(line().hidden).toBe(true);
  });
});
