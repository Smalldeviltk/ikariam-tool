import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** The tool, imported as a test imports it: its run must not start. */
async function loadTool() {
  return import("./wine-transport.js");
}

describe("tools/wine-transport.js", () => {
  let folder: string;

  beforeEach(() => {
    folder = mkdtempSync(join(tmpdir(), "wine-transport-test-"));
  });

  afterEach(() => {
    rmSync(folder, { recursive: true, force: true });
  });

  /** A Crawl Wine file in the folder, as Send Resources saves one. */
  function crawlFile(name: string, csvLines: string[]): void {
    writeFileSync(
      join(folder, name),
      "const csv = `\n" + csvLines.join("\n") + "\n`;\n",
    );
  }

  it("does not run when a test imports it - it read and wrote files at once", async () => {
    const log = vi.spyOn(console, "log").mockImplementation(() => {});
    await loadTool();
    expect(log).not.toHaveBeenCalled();
  });

  describe("splitCsvLine", () => {
    it("trims a plain cell, and keeps an empty one", async () => {
      const { splitCsvLine } = await loadTool();
      expect(splitCsvLine("tester, Corinth    ,     , 0    , 4900")).toEqual([
        "tester",
        "Corinth",
        "",
        "0",
        "4900",
      ]);
    });

    it(
      "REGRESSION: keeps a quoted cell's commas and doubled quotes - a town " +
        "named with a comma was split in two and every later cell shifted",
      async () => {
        const { splitCsvLine } = await loadTool();
        expect(
          splitCsvLine('"Dark, Lord", "Sparta, ""the"" port"    , 10    , 50'),
        ).toEqual(["Dark, Lord", 'Sparta, "the" port', "10", "50"]);
      },
    );
  });

  describe("parseCrawlCsv", () => {
    it(
      "REGRESSION: reads an empty stock as no figure, not 0 - Number('') is " +
        "0, and the town took a large share",
      async () => {
        const { parseCrawlCsv } = await loadTool();
        const rows = parseCrawlCsv(
          "account,town,stock,consume,maxSupply\n" +
            "tester, Corinth    ,     , 200    , 4900\n" +
            "tester, Sparta    , 0    , 150    , 4900",
          "file.js",
        );
        expect(rows.map((row: { stock: number | null }) => row.stock)).toEqual([
          null,
          0,
        ]);
      },
    );
  });

  describe("loadAccounts", () => {
    it("leaves out a town with no stock figure, and says which", async () => {
      const { loadAccounts } = await loadTool();
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      crawlFile("ikariam-wine-tester-2026-12-02-10-00-00.js", [
        "account,town,stock,consume,maxSupply",
        "tester, Corinth    ,     , 200    , 4900",
        'tester, "Sparta, port"    , 300    , 150    , 4900',
      ]);

      const [account] = loadAccounts(folder);

      expect(account.towns).toEqual([
        { name: "Sparta, port", stock: 300, consume: 150 },
      ]);
      expect(account.supply).toBe(4900);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("no stock figure for Corinth"),
      );
    });
  });
});
