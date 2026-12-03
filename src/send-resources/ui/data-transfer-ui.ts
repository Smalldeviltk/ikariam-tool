/**
 * Export / import UI for moving settings between browsers.
 *
 * A downloaded file rather than the clipboard: the payload includes the town
 * cache and the building queue, which comfortably exceeds what a `prompt()` can
 * take and what a user will paste by hand. The clipboard is offered as well for
 * small exports.
 */

import {
  accountsInBundle,
  DEFAULT_GROUPS,
  type DataGroup,
  describeBundle,
  exportData,
  importData,
  parseBundle,
} from "@core/data-transfer";
import { errorMessage } from "@core/format";
import { logInfo } from "@core/logger";
import {
  BOARD_DATA_IMPORTED_EVENT,
  BOARD_DATA_IMPORTED_KEY,
  EMPIRE_KEY_PATTERN,
} from "@core/storage";
import { showToast } from "@core/ui/window";
import { DATA_TRANSFER } from "@core/messages/send-resources";
import { forgetBuildListBase } from "../queue-note";
import { getState, KEY } from "../state";

/** Groups the user can move, with the wording shown in the confirmations. */
const GROUP_LABELS: Readonly<Record<DataGroup, string>> =
  DATA_TRANSFER.groupLabels;

/** Import notes shown after an import; the rest are in the log. */
const MAX_NOTES_SHOWN = 5;

/** `<prefix>-<account>-<UTC date and time>.<extension>`, safe as a file name. */
export function timestampedFilename(
  account: string,
  prefix = "ikariam-tool",
  extension = "json",
): string {
  const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
  const safeAccount = account.replace(/[^\w.-]+/g, "_");
  return `${prefix}-${safeAccount}-${stamp}.${extension}`;
}

export function downloadJson(filename: string, json: string): void {
  downloadText(filename, json, "application/json");
}

/** Hand the browser `text` as a file to save. */
export function downloadText(
  filename: string,
  text: string,
  mimeType: string,
): void {
  const blob = new Blob([text], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Revoking immediately can cancel the download in some builds; one turn of the
  // event loop is enough for the browser to have taken the blob.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportDataToFile(): void {
  const { accountName } = getState();
  const bundle = exportData({ groups: DEFAULT_GROUPS, account: accountName });

  if (bundle.entries.length === 0) {
    showToast(DATA_TRANSFER.nothingToExport);
    return;
  }

  const json = JSON.stringify(bundle, null, 2);
  downloadJson(timestampedFilename(accountName), json);
  void navigator.clipboard?.writeText(json).catch(() => {
    /* clipboard is a convenience; the file is the real output */
  });

  logInfo(`Exported ${bundle.entries.length} entries`);
  showToast(
    DATA_TRANSFER.saved(
      bundle.entries.length,
      describeBundle(bundle),
      [GROUP_LABELS.config, GROUP_LABELS.measurements],
      GROUP_LABELS.runtime,
    ),
  );
}

/**
 * Prompt for a file and hand its text to `onText`; a file that cannot be read
 * goes to `onError`. Nothing happens when the player cancels the picker.
 */
export function pickTextFile(
  accept: string,
  onText: (text: string) => void,
  onError: (error: unknown) => void,
): void {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = accept;
  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;
    void file.text().then(onText, onError);
  });
  input.click();
}

/**
 * Prompt for a file and merge it in.
 *
 * Account mismatch is checked rather than assumed: both browsers normally play
 * the same account so the key prefixes already line up, but importing another
 * account's keys would silently create data nothing ever reads.
 */
export function importDataFromFile(): void {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = "application/json,.json";

  input.addEventListener("change", () => {
    const file = input.files?.[0];
    if (!file) return;

    void file
      .text()
      .then((json) => {
        const bundle = parseBundle(json);
        const { accountName } = getState();
        const foreign = accountsInBundle(bundle).filter(
          (account) => account !== accountName,
        );

        let remapAccountTo: string | undefined;
        // Said in the confirmation that follows, not in a toast: shown just
        // before `confirm()`, the toast sat behind its box or was gone by
        // the time the box was answered.
        let keptNote = "";
        if (foreign.length > 0) {
          const remap = confirm(
            DATA_TRANSFER.otherAccount(foreign.join(", "), accountName),
          );
          remapAccountTo = remap ? accountName : undefined;
          if (!remap) keptNote = DATA_TRANSFER.skippingOtherAccount + "\n\n";
        }

        if (
          !confirm(
            keptNote + DATA_TRANSFER.confirmImport(describeBundle(bundle)),
          )
        ) {
          return;
        }

        const result = importData(json, {
          groups: DEFAULT_GROUPS,
          remapAccountTo,
          overwrite: true,
        });

        // An imported build list must not read as upgrades deleted here.
        // Only then: an import of other settings leaves the base alone, so
        // upgrades run or deleted elsewhere still drop here.
        if (
          result.imported > 0 &&
          bundle.entries.some((entry) => entry?.key === KEY.listAutoBuild)
        ) {
          forgetBuildListBase();
        }
        // A board open in this tab, or in another, would otherwise write its
        // copy in memory back over what was just imported.
        if (
          result.imported > 0 &&
          bundle.entries.some(
            (entry) =>
              typeof entry?.key === "string" &&
              EMPIRE_KEY_PATTERN.test(entry.key),
          )
        ) {
          document.dispatchEvent(new Event(BOARD_DATA_IMPORTED_EVENT));
          try {
            localStorage.setItem(BOARD_DATA_IMPORTED_KEY, String(Date.now()));
          } catch {
            // Storage full: the other tabs are not told; this one was.
          }
        }
        logInfo(
          `Imported ${result.imported} entries (${result.skipped} skipped)`,
        );
        showToast(
          DATA_TRANSFER.imported(
            result.imported,
            result.skipped,
            result.notes.slice(0, MAX_NOTES_SHOWN).join("\n"),
          ),
        );
      })
      .catch((error: unknown) => {
        showToast(DATA_TRANSFER.failed(errorMessage(error)));
      });
  });

  input.click();
}
