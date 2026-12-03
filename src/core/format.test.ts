import { describe, expect, it } from "vitest";
import {
  compareValues,
  formatNumToStr,
  formatTimeLengthToStr,
  minBy,
  parseDurationSeconds,
  parseNumberInFormat,
} from "./format";

describe("formatTimeLengthToStr", () => {
  it("returns the literal 'Finished.' for negative durations", () => {
    // Several call sites compare against this exact string.
    expect(formatTimeLengthToStr(-1)).toBe("Finished.");
  });

  it("formats hours and minutes at the default precision", () => {
    expect(formatTimeLengthToStr(3600_000 + 5 * 60_000)).toBe("1h 5m");
  });

  it("honours the precision limit", () => {
    const ms = 2 * 86400_000 + 3 * 3600_000 + 4 * 60_000 + 5000;
    expect(formatTimeLengthToStr(ms, 1)).toBe("2D");
    expect(formatTimeLengthToStr(ms, 2)).toBe("2D 3h");
  });

  it(
    "counts a month as 30 days, as the game does — it was 2520000 s, so " +
      "29 days and 4 hours already read as a month",
    () => {
      const day = 86_400_000;
      // Trimmed: the formatter pads the zero units after the first, as the
      // original did.
      expect(formatTimeLengthToStr(30 * day, 2).trim()).toBe("1M");
      expect(formatTimeLengthToStr(29 * day + 5 * 3_600_000, 2).trim()).toBe(
        "29D 5h",
      );
    },
  );

  it("treats undefined as zero", () => {
    expect(formatTimeLengthToStr(undefined)).toBe("");
  });
});

describe("formatNumToStr", () => {
  it("inserts thousand separators", () => {
    expect(formatNumToStr(1234567)).toBe("1,234,567");
  });

  it("returns the NUMBER zero for zero input", () => {
    // Quirk carried over from the original; some call sites rely on it.
    expect(formatNumToStr(0)).toBe(0);
  });

  it("can prefix an explicit sign", () => {
    expect(formatNumToStr(1234, true)).toBe("+1,234");
    expect(formatNumToStr(-1234, true)).toBe("-1,234");
  });

  it("renders non-finite input as an infinity sign", () => {
    expect(formatNumToStr(Infinity)).toBe("∞");
    expect(formatNumToStr(NaN)).toBe("∞");
  });
});

describe("compareValues", () => {
  it("sorts ascending by key and supports descending", () => {
    const rows = [{ n: 3 }, { n: 1 }, { n: 2 }];
    expect([...rows].sort(compareValues("n")).map((r) => r.n)).toEqual([
      1, 2, 3,
    ]);
    expect([...rows].sort(compareValues("n", "desc")).map((r) => r.n)).toEqual([
      3, 2, 1,
    ]);
  });

  it("compares strings case-insensitively", () => {
    const rows = [{ s: "beta" }, { s: "Alpha" }];
    expect([...rows].sort(compareValues("s")).map((r) => r.s)).toEqual([
      "Alpha",
      "beta",
    ]);
  });
});

describe("minBy", () => {
  it("finds the smallest item and respects the filter", () => {
    const rows = [
      { t: 5, ok: false },
      { t: 3, ok: true },
      { t: 9, ok: true },
    ];
    expect(minBy(rows, "t")?.t).toBe(3);
    expect(minBy(rows, "t", (r) => r.ok)?.t).toBe(3);
    expect(minBy(rows, "t", (r) => !r.ok)?.t).toBe(5);
  });

  it("returns null when nothing matches", () => {
    expect(minBy([], "t" as never)).toBeNull();
    expect(minBy([{ t: 1 }], "t", () => false)).toBeNull();
  });
});

describe("parseNumberInFormat", () => {
  it("reads the board's figures in the separators it published", () => {
    expect(
      parseNumberInFormat("12.345,6", { thousands: ".", decimal: "," }),
    ).toBe(12345.6);
    expect(
      parseNumberInFormat("-1 234", { thousands: " ", decimal: "," }),
    ).toBe(-1234);
    expect(
      parseNumberInFormat("32,495", { thousands: ",", decimal: "." }),
    ).toBe(32495);
  });

  it("without a format, reads as the game's numbers", () => {
    expect(parseNumberInFormat("32,495", null)).toBe(32495);
    expect(parseNumberInFormat("12.3k", null)).toBe(12300);
    expect(parseNumberInFormat(undefined, null)).toBeNull();
  });
});

describe("parseDurationSeconds", () => {
  it("reads the game's durations, with its units", () => {
    expect(parseDurationSeconds("1h 22m 5s")).toBe(3600 + 22 * 60 + 5);
    expect(parseDurationSeconds("45m")).toBe(45 * 60);
    expect(parseDurationSeconds(" 2D 3h ")).toBe(2 * 86_400 + 3 * 3600);
  });

  it("tells a month (M) from a minute (m)", () => {
    expect(parseDurationSeconds("1M")).toBe(30 * 86_400);
    expect(parseDurationSeconds("1m")).toBe(60);
  });

  it("gives null rather than a wrong figure", () => {
    expect(parseDurationSeconds("")).toBeNull();
    expect(parseDurationSeconds(null)).toBeNull();
    expect(parseDurationSeconds("soon")).toBeNull();
    // Another language's unit: no figure at all, not a partial one.
    expect(parseDurationSeconds("1h 5Min")).toBeNull();
  });
});
