// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { extensionManifest } from "./build-extension.mjs";

/**
 * Chrome's "Match patterns" rules: `<scheme>://<host>/<path>`, the scheme `*`,
 * `http` or `https`; in the host a `*` may only be the first or only
 * character, followed by `.` or the end of the host. One pattern that breaks
 * them and Chrome loads none of the extension ("Invalid host wildcard") —
 * which is what kept it from loading until `exclude_globs` took the forum's.
 */
function isChromeMatchPattern(pattern: string): boolean {
  const match = /^(\*|https?):\/\/([^/]*)(\/.*)$/.exec(pattern);
  if (!match) return false;
  const host = match[2];
  if (host === "*") return true;
  const rest = host.startsWith("*.") ? host.slice(2) : host;
  return rest.length > 0 && !rest.includes("*");
}

const manifest = extensionManifest();
const [contentScript] = manifest.content_scripts;

/** Every field Chrome reads as a match pattern. */
const matchPatterns: string[] = [
  ...manifest.host_permissions,
  ...contentScript.matches,
  ...contentScript.exclude_matches,
  ...manifest.web_accessible_resources.flatMap(
    (entry: { matches: string[] }) => entry.matches,
  ),
];

describe("the extension manifest", () => {
  it("the pattern check itself refuses a wildcard inside the host", () => {
    expect(isChromeMatchPattern("*://*.ikariam.gameforge.com/*")).toBe(true);
    expect(isChromeMatchPattern("*://board.*.ikariam.gameforge.com/*")).toBe(
      false,
    );
  });

  it(
    "REGRESSION: holds only patterns Chrome accepts — the forum's " +
      "exclusion with a wildcard in the middle of its host had Chrome " +
      "refuse the whole manifest",
    () => {
      expect(matchPatterns.length).toBeGreaterThan(0);
      for (const pattern of matchPatterns) {
        expect(isChromeMatchPattern(pattern), pattern).toBe(true);
      }
    },
  );

  it("keeps the forum out through a glob, which takes a wildcard anywhere", () => {
    expect(contentScript.exclude_globs).toContain(
      "*://board.*.ikariam.gameforge.com/*",
    );
  });

  it("is a version 3 manifest that injects the two page bundles", () => {
    const versions = JSON.parse(
      readFileSync(resolve(__dirname, "versions.json"), "utf8"),
    );
    expect(manifest.manifest_version).toBe(3);
    expect(manifest.version).toBe(versions.extension);
    expect(contentScript.js).toEqual(["content.js"]);
    expect(manifest.web_accessible_resources[0].resources).toEqual([
      "page/*.js",
    ]);
  });
});
