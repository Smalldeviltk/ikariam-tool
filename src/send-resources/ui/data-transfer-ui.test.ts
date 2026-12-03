import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { exportData } from "@core/data-transfer";
import { IMPORT_ERRORS } from "@core/messages/common";
import {
  BOARD_DATA_IMPORTED_EVENT,
  BOARD_DATA_IMPORTED_KEY,
} from "@core/storage";
import { DATA_TRANSFER } from "@core/messages/send-resources";
import { initState } from "../state";
import {
  exportDataToFile,
  importDataFromFile,
  timestampedFilename,
} from "./data-transfer-ui";

const showToast = vi.hoisted(() => vi.fn());
vi.mock("@core/ui/window", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@core/ui/window")>()),
  showToast,
}));

vi.mock("@core/logger", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@core/logger")>()),
  logInfo: () => {},
}));

const ME = "tester";

/**
 * An export taken in another browser, from `account`'s data; with its
 * saved build list when `buildList` is given.
 */
function bundleOf(account: string, buildList?: string): string {
  localStorage.clear();
  localStorage.setItem(`${account}listSender`, '["0"]');
  localStorage.setItem("ika_perShipCapacity", "620");
  if (buildList !== undefined) localStorage.setItem("listAutoBuild", buildList);
  const json = JSON.stringify(exportData());
  localStorage.clear();
  return json;
}

/**
 * Answer the file picker with `content` the moment it is opened, as a player
 * choosing that file would.
 */
function pickFile(content: string): void {
  vi.spyOn(HTMLInputElement.prototype, "click").mockImplementation(function (
    this: HTMLInputElement,
  ) {
    Object.defineProperty(this, "files", {
      value: [new File([content], "export.json")],
    });
    this.dispatchEvent(new Event("change"));
  });
}

/** The confirmations, answered in order. */
function answer(...replies: boolean[]): ReturnType<typeof vi.fn> {
  const confirm = vi.fn(() => replies.shift() ?? false);
  vi.stubGlobal("confirm", confirm);
  return confirm;
}

/** Let the file read and the import run to their end. */
async function imported(): Promise<void> {
  await vi.waitFor(() => expect(showToast).toHaveBeenCalled());
}

beforeEach(() => {
  localStorage.clear();
  initState(ME);
  showToast.mockClear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("importDataFromFile", () => {
  it("imports this account's export after one confirmation", async () => {
    pickFile(bundleOf(ME));
    const confirm = answer(true);

    importDataFromFile();
    await imported();

    expect(confirm).toHaveBeenCalledTimes(1);
    expect(localStorage.getItem(`${ME}listSender`)).toBe('["0"]');
    expect(localStorage.getItem("ika_perShipCapacity")).toBe("620");
  });

  describe("the notepad's agreed upgrades", () => {
    const shipment = {
      kind: "shipment",
      id: "k7",
      origin: 0,
      destination: 1,
      resource: "wood",
      amount: 500,
    };
    const upgrade = { kind: "upgrade", town: 1, slot: 8, level: 22 };

    function base(): unknown {
      return JSON.parse(
        localStorage.getItem(`${ME}ikaQueueNoteBase`) ?? "null",
      );
    }

    it(
      "are forgotten after a build list is imported, so it does not read as " +
        "upgrades deleted here; shipments keep theirs",
      async () => {
        pickFile(bundleOf(ME, "[]"));
        localStorage.setItem(
          `${ME}ikaQueueNoteBase`,
          JSON.stringify([shipment, upgrade]),
        );
        answer(true);

        importDataFromFile();
        await imported();

        expect(base()).toEqual([shipment]);
      },
    );

    it("are kept by an import without a build list", async () => {
      pickFile(bundleOf(ME));
      localStorage.setItem(
        `${ME}ikaQueueNoteBase`,
        JSON.stringify([shipment, upgrade]),
      );
      answer(true);

      importDataFromFile();
      await imported();

      expect(base()).toEqual([shipment, upgrade]);
    });
  });

  it("moves another account's entries onto this one when asked to", async () => {
    pickFile(bundleOf("Alice"));
    const confirm = answer(true, true);

    importDataFromFile();
    await imported();

    expect(confirm).toHaveBeenCalledTimes(2);
    expect(String(confirm.mock.calls[0][0])).toContain("Alice");
    expect(localStorage.getItem(`${ME}listSender`)).toBe('["0"]');
    expect(localStorage.getItem("AlicelistSender")).toBeNull();
  });

  it(
    "keeps another account's entries under that account when not asked " +
      "to move them, and says so in the confirmation that follows - a " +
      "toast shown just before it sat behind the box",
    async () => {
      pickFile(bundleOf("Alice"));
      const confirm = answer(false, true);

      importDataFromFile();
      await imported();

      expect(String(confirm.mock.calls[1][0])).toContain(
        DATA_TRANSFER.skippingOtherAccount,
      );
      expect(showToast).not.toHaveBeenCalledWith(
        DATA_TRANSFER.skippingOtherAccount,
      );
      expect(localStorage.getItem("AlicelistSender")).toBe('["0"]');
      expect(localStorage.getItem(`${ME}listSender`)).toBeNull();
    },
  );

  it(
    "REGRESSION: tells the board an import wrote its data — the board " +
      "wrote its own copy back over it on its next save",
    async () => {
      localStorage.clear();
      localStorage.setItem(`***${ME}***cities`, "{}");
      const json = JSON.stringify(exportData());
      localStorage.clear();
      pickFile(json);
      answer(true);
      const told = vi.fn();
      document.addEventListener(BOARD_DATA_IMPORTED_EVENT, told);

      importDataFromFile();
      await imported();
      document.removeEventListener(BOARD_DATA_IMPORTED_EVENT, told);

      expect(localStorage.getItem(`***${ME}***cities`)).toBe("{}");
      expect(told).toHaveBeenCalledTimes(1);
      // And a board in another tab, through a storage event.
      expect(localStorage.getItem(BOARD_DATA_IMPORTED_KEY)).not.toBeNull();
    },
  );

  it("leaves the board alone when an import has none of its data", async () => {
    pickFile(bundleOf(ME));
    answer(true);
    const told = vi.fn();
    document.addEventListener(BOARD_DATA_IMPORTED_EVENT, told);

    importDataFromFile();
    await imported();
    document.removeEventListener(BOARD_DATA_IMPORTED_EVENT, told);

    expect(told).not.toHaveBeenCalled();
    expect(localStorage.getItem(BOARD_DATA_IMPORTED_KEY)).toBeNull();
  });

  it("writes nothing when the import is not confirmed", async () => {
    pickFile(bundleOf(ME));
    const confirm = answer(false);

    importDataFromFile();
    await vi.waitFor(() => expect(confirm).toHaveBeenCalled());
    await new Promise((resolve) => setTimeout(resolve, 0));

    expect(localStorage.getItem(`${ME}listSender`)).toBeNull();
    expect(showToast).not.toHaveBeenCalled();
  });

  it("says why when the file is not an export", async () => {
    pickFile("not json at all");
    answer(true);

    importDataFromFile();
    await imported();

    expect(showToast).toHaveBeenCalledWith(
      DATA_TRANSFER.failed(IMPORT_ERRORS.notJson),
    );
    expect(localStorage.length).toBe(0);
  });
});

describe("exportDataToFile", () => {
  it("says there is nothing to export rather than saving an empty file", () => {
    const createObjectURL = vi.fn(() => "blob:x");
    vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL: vi.fn() });

    exportDataToFile();

    expect(showToast).toHaveBeenCalledWith(DATA_TRANSFER.nothingToExport);
    expect(createObjectURL).not.toHaveBeenCalled();
  });

  it("saves this account's data to a file", () => {
    localStorage.setItem(`${ME}listSender`, '["0"]');
    const createObjectURL = vi.fn(() => "blob:x");
    vi.stubGlobal("URL", { ...URL, createObjectURL, revokeObjectURL: vi.fn() });
    const clicked: string[] = [];
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (
      this: HTMLAnchorElement,
    ) {
      clicked.push(this.download);
    });

    exportDataToFile();

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(clicked).toHaveLength(1);
    expect(clicked[0]).toMatch(/^ikariam-tool-tester-\d{4}-\d\d-\d\d-/);
  });
});

describe("timestampedFilename", () => {
  it("keeps only file-name-safe characters from the account name", () => {
    expect(timestampedFilename("A/B: C", "report")).toMatch(
      /^report-A_B_C-\d{4}-\d\d-\d\d-\d\d-\d\d-\d\d\.json$/,
    );
  });

  it("takes another extension when asked", () => {
    expect(timestampedFilename("tester", "ikariam-wine", "js")).toMatch(
      /^ikariam-wine-tester-\d{4}-\d\d-\d\d-\d\d-\d\d-\d\d\.js$/,
    );
  });
});
