import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { FLAG, setFlag } from "../state";
import { startBarbarianObserver } from "./barbarian";

/**
 * The barbarian dialog as the village's capture shapes it (25/11): the
 * dialog's own `#barbarianVillage` holding `ul.resources`, gold first, then
 * the goods. The game draws it inside `#container`, right after
 * `#barbarianVillage_c`; that insertion is what the observer reacts to.
 */
function dialog(kind: "Village" | "Fleet", loot: string[]): string {
  const items = loot.map((text) => `<li>${text}</li>`).join("");
  return (
    `<div id="barbarian${kind}_c"></div>` +
    `<div id="barbarian${kind}"><ul class="resources">${items}</ul></div>`
  );
}

/**
 * happy-dom leaves `previousSibling` null in its mutation records (measured:
 * an `after()` on a child reports `null`), where a browser names the node the
 * insertion followed — the very field the observer keys on. So the observer is
 * replaced by one that keeps its callback, and the game's insertion is
 * reported the way a browser reports it.
 */
const observed = vi.hoisted(() => ({
  callback: null as MutationCallback | null,
  target: null as Node | null,
}));

class RecordingObserver {
  constructor(callback: MutationCallback) {
    observed.callback = callback;
  }
  observe(target: Node): void {
    observed.target = target;
  }
  disconnect(): void {}
  takeRecords(): MutationRecord[] {
    return [];
  }
}

/** The game inserting its next node after an element with id `anchorId`. */
function gameInsertsAfter(anchorId: string): void {
  const anchor = document.getElementById(anchorId)!;
  const added = document.createElement("div");
  anchor.after(added);
  observed.callback?.(
    [
      {
        type: "childList",
        target: anchor.parentNode,
        previousSibling: anchor,
        addedNodes: [added],
      } as unknown as MutationRecord,
    ],
    {} as MutationObserver,
  );
}

async function gameDrawsDialog(kind: "Village" | "Fleet"): Promise<void> {
  gameInsertsAfter(`barbarian${kind}_c`);
}

function shipLabels(kind: "Village" | "Fleet"): string[] {
  return [
    ...document.querySelectorAll(
      `#barbarian${kind} ul.resources li.needingShip`,
    ),
  ].map((li) => li.textContent ?? "");
}

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = "";
  observed.callback = null;
  observed.target = null;
  vi.stubGlobal("MutationObserver", RecordingObserver);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the barbarian ship count", () => {
  it(
    "counts the village's goods, not its gold, in merchant ships rounded up, " +
      "plus one",
    async () => {
      // Gold 90,000 would be 180 ships if it were counted; 1,200 goods at 500
      // a ship is 2.4, so 3 ships, and the label shows ships + 1.
      document.body.innerHTML = `<div id="container">${dialog("Village", [
        "90,000",
        "1,000",
        "200",
      ])}</div>`;
      startBarbarianObserver();

      await gameDrawsDialog("Village");

      expect(shipLabels("Village")).toEqual(["4"]);
    },
  );

  it("uses the calibrated merchant ship capacity", async () => {
    setFlag(FLAG.perShipCapacity, 620);
    document.body.innerHTML = `<div id="container">${dialog("Village", [
      "0",
      "1,240",
    ])}</div>`;
    startBarbarianObserver();

    await gameDrawsDialog("Village");

    // 1,240 / 620 = exactly 2 ships, + 1.
    expect(shipLabels("Village")).toEqual(["3"]);
  });

  it("counts the barbarian fleet's loot the same way", async () => {
    document.body.innerHTML = `<div id="container">${dialog("Fleet", [
      "5,000",
      "501",
    ])}</div>`;
    startBarbarianObserver();

    await gameDrawsDialog("Fleet");

    // 501 at 500 a ship: 2 ships, + 1.
    expect(shipLabels("Fleet")).toEqual(["3"]);
  });

  it("adds the label once, however often the dialog's area changes", async () => {
    document.body.innerHTML = `<div id="container">${dialog("Village", [
      "0",
      "500",
    ])}</div>`;
    startBarbarianObserver();

    await gameDrawsDialog("Village");
    await gameDrawsDialog("Village");

    expect(shipLabels("Village")).toEqual(["2"]);
  });

  it("does nothing for other dialogs, and without a #container", async () => {
    document.body.innerHTML = `<div id="container"><div id="townHall_c"></div>${dialog(
      "Village",
      ["0", "500"],
    ).replace('id="barbarianVillage_c"', 'id="unrelated_c"')}</div>`;
    startBarbarianObserver();
    expect(observed.target).toBe(document.getElementById("container"));
    gameInsertsAfter("townHall_c");
    gameInsertsAfter("unrelated_c");
    expect(shipLabels("Village")).toEqual([]);

    observed.callback = null;
    document.body.innerHTML = dialog("Village", ["0", "500"]);
    expect(() => startBarbarianObserver()).not.toThrow();
    expect(observed.callback).toBeNull();
  });
});
