/**
 * Merchant ship and freighter cargo capacity.
 *
 * The game does not expose these numbers in any stable place, so the original
 * measured them once via the "Calibrate Cargo" button and cached the result in
 * localStorage. Both measurement sources and both fallbacks are preserved.
 *
 * Kept per account (`ikaPerShipCapacity`, `ikaFreighterCapacity` in the
 * account store): it is that account's cargo research, and one browser plays
 * several accounts. The original's browser-wide flags are still read, for an
 * account that has not calibrated since — then the base capacity.
 */

import { qs, qsa } from "@core/dom";
import { getTransportConfig } from "@core/ikariam/globals";
import { SEL } from "@core/ikariam/selectors";
import { writeToConsole } from "@core/logger";
import { showToast } from "@core/ui/window";
import { SHIP_CAPACITY } from "@core/messages/send-resources";
import { FLAG, getFlag, getState, setFlag } from "./state";
import type { Store } from "@core/storage";

/** Merchant ship capacity at research level 0. */
const BASE_MERCHANT_CAPACITY = 500;
/** Extra capacity per merchant-ship upgrade level. */
const MERCHANT_CAPACITY_PER_LEVEL = 20;

const BASE_FREIGHTER_CAPACITY = 50000;
const FREIGHTER_CAPACITY_PER_LEVEL = 500;

/** Where each capacity is kept for the account on this page. */
const ACCOUNT_KEY = {
  perShip: "ikaPerShipCapacity",
  freighter: "ikaFreighterCapacity",
} as const;

/** This page's account store; null before the state is set up. */
function accountStore(): Store | null {
  try {
    return getState().account;
  } catch {
    return null;
  }
}

function positive(raw: string | null): number | null {
  const value = parseInt(raw ?? "0", 10);
  return Number.isFinite(value) && value > 0 ? value : null;
}

/** The account's own figure, else the browser-wide one, else `fallback`. */
function readCalibrated(
  accountKey: string,
  browserFlag: string,
  fallback: number,
): number {
  return (
    positive(accountStore()?.get(accountKey) ?? null) ??
    positive(getFlag(browserFlag)) ??
    fallback
  );
}

/** Kept for this account; browser-wide only before the state is set up. */
function saveCalibrated(
  accountKey: string,
  browserFlag: string,
  value: number,
): void {
  const store = accountStore();
  if (store) store.set(accountKey, String(value));
  else setFlag(browserFlag, value);
}

export function getPerShipCapacity(): number {
  return readCalibrated(
    ACCOUNT_KEY.perShip,
    FLAG.perShipCapacity,
    BASE_MERCHANT_CAPACITY,
  );
}

export function getFreighterCapacity(): number {
  return readCalibrated(
    ACCOUNT_KEY.freighter,
    FLAG.freighterCapacity,
    BASE_FREIGHTER_CAPACITY,
  );
}

export interface UpgradeInfo {
  /** Current research level, or `null` if it could not be read. */
  level: number | null;
  /** Cargo bonus the unit already has, or `null`. */
  currentBonus: number | null;
}

/**
 * Parse a shipyard upgrade description.
 *
 * Real text from a live page:
 *
 *   "Next Level: Superior Stacking (7)   Cargo space   +120   ⇒   +140"
 *   "Next Level: Superior Loading (7)    Cargo space   +3000  ⇒   +3500"
 *
 * Two numbers can be recovered:
 *
 *  - the bracketed level, which is the level being upgraded TO, so the current
 *    level is one less;
 *  - the FIRST `+N`, which is the bonus the unit already has (the second is
 *    what the next level would give).
 *
 * The bonus is preferred. The original only read the level and multiplied by a
 * hard-coded per-level constant; that happens to agree today (level 6 × 20 =
 * 120, and 6 × 500 = 3000, both matching the live values above) but it silently
 * goes wrong the moment Gameforge rebalances an upgrade. The printed bonus
 * cannot drift.
 */
export function parseUpgradeDesc(block: Element): UpgradeInfo {
  const text = qs(SEL.upgradeDesc, block)?.textContent?.trim() ?? "";
  const levelMatch = text.match(/\((\d+)\)/);
  const bonusMatch = text.match(/\+\s*(\d+)/);
  return {
    level: levelMatch ? parseInt(levelMatch[1], 10) - 1 : null,
    currentBonus: bonusMatch ? parseInt(bonusMatch[1], 10) : null,
  };
}

/** Capacity from an upgrade block: printed bonus first, level maths as fallback. */
function capacityFrom(
  block: Element,
  base: number,
  perLevel: number,
): number | null {
  const { level, currentBonus } = parseUpgradeDesc(block);
  if (currentBonus !== null) return base + currentBonus;
  if (level !== null) return base + level * perLevel;
  return null;
}

/**
 * Measure cargo capacity and store it.
 *
 * Two sources, tried in order (the later overrides the earlier, as in the
 * original):
 *  1. `transportConfig` — only present while the Trading Port view is open.
 *  2. Shipyard DOM — read the research level and compute.
 */
export function calibrateShipCapacity(): void {
  let perShip: number | null = null;
  let freighterCapacity: number | null = null;

  // Source 1: Trading Port
  try {
    const config = getTransportConfig();
    if (config) {
      if (config.maxCapacityPerTransport) {
        perShip = parseInt(String(config.maxCapacityPerTransport), 10);
      }
      if (config.freighterCapacity) {
        freighterCapacity = parseInt(String(config.freighterCapacity), 10);
      }
    }
  } catch (e) {
    writeToConsole("warn", "Could not read transportConfig:", e);
  }

  // Source 2: Shipyard
  try {
    // A live shipyard has 12 unit blocks; exactly one matches each title.
    for (const block of qsa(SEL.unitBlocks)) {
      if (qs(SEL.merchantShipTitle, block)) {
        perShip =
          capacityFrom(
            block,
            BASE_MERCHANT_CAPACITY,
            MERCHANT_CAPACITY_PER_LEVEL,
          ) ?? perShip;
      }
      if (qs(SEL.freighterTitle, block)) {
        freighterCapacity =
          capacityFrom(
            block,
            BASE_FREIGHTER_CAPACITY,
            FREIGHTER_CAPACITY_PER_LEVEL,
          ) ?? freighterCapacity;
      }
    }
  } catch (e) {
    writeToConsole("warn", "Could not parse the shipyard DOM:", e);
  }

  if (perShip)
    saveCalibrated(ACCOUNT_KEY.perShip, FLAG.perShipCapacity, perShip);
  if (freighterCapacity) {
    saveCalibrated(
      ACCOUNT_KEY.freighter,
      FLAG.freighterCapacity,
      freighterCapacity,
    );
  }

  if (perShip || freighterCapacity) {
    showToast(
      SHIP_CAPACITY.calibrated(perShip || null, freighterCapacity || null),
    );
  } else {
    showToast(SHIP_CAPACITY.notReadable);
  }
}
