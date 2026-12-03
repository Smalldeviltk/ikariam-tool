/**
 * Typed access to `ikariam.model`, the game's own state object.
 *
 * WHY
 * Everything in these scripts historically came from scraping rendered HTML:
 * ship counts from `#js_GlobalMenu_freeTransporters`, wine from
 * `#js_GlobalMenu_wine`, and per-town figures from a table another userscript
 * happens to draw. All of that breaks whenever Gameforge touches the markup.
 *
 * The game already keeps the same numbers in a plain object. The IkaEasy
 * extension (`sample/IkaEasy-V3-Chrome-Web-Store/inner/ikaeasy.js`) reads
 * exclusively from there, which is far more stable — the shape of
 * `ikariam.model` has to stay put for the game's own code to work.
 *
 * Every accessor here returns `null` when the model is unavailable, so callers
 * can fall back to the old DOM route rather than failing outright.
 */

import { qs } from "../dom";
import { SECONDS_PER_HOUR } from "../format";
import { pageWindow } from "./globals";
import { SEL } from "./selectors";

/** One entry of `model.relatedCityData`, keyed as `city_<id>`. */
export interface RelatedCity {
  id: number | string;
  name: string;
  /** Rendered as `"[12:34]"`. */
  coords: string;
  /** `ownCity` | `deployedCities` | `occupiedCities` | ... */
  relationship: string;
  tradegood: number | string;
  [key: string]: unknown;
}

/**
 * The subset of `ikariam.model` these scripts use.
 *
 * Field names come from the game itself; see the IkaEasy `_updateResources`
 * payload for the full list it forwards.
 */
export interface IkariamModel {
  /**
   * Current town's stock. The live game keys it by trade-good ordinal (`"1"`
   * is wine) and `"resource"` for wood; see `MODEL_RESOURCE_KEY`.
   */
  currentResources?: Record<string, number>;
  /** Current town's hourly wine consumption. */
  wineSpendings?: number;
  /** Idle merchant ships. */
  freeTransporters?: number;
  /** Idle freighters. Newer addition; not always present. */
  freeFreighters?: number;
  maxActionPoints?: number;
  /** Current town's storage limit per resource, keyed like `currentResources`. */
  maxResources?: Record<string, number>;
  /** Every town this account can see, plus a `selectedCity` marker. */
  relatedCityData?: Record<string, RelatedCity | string>;
  producedTradegood?: number | string;
  tradegoodProduction?: number;
  resourceProduction?: number;
  actionRequest?: string;
  isOwnCity?: boolean;
  avatarId?: number | string;
  serverName?: string;
  requestTime?: number;
  [key: string]: unknown;
}

export function getModel(): IkariamModel | null {
  const model = (pageWindow.ikariam as { model?: IkariamModel } | undefined)
    ?.model;
  return model && typeof model === "object" ? model : null;
}

/** Whether the model is readable at all. */
export function hasModel(): boolean {
  return getModel() !== null;
}

function numberOrNull(value: unknown): number | null {
  const parsed = typeof value === "string" ? Number(value) : value;
  return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : null;
}

/** Idle merchant ships, or `null` when the model cannot say. */
export function modelFreeTransporters(): number | null {
  return numberOrNull(getModel()?.freeTransporters);
}

/**
 * Idle freighters, or `null`.
 *
 * Freighters are a later addition to the game and the model does not always
 * carry them, which is why the DOM fallback is kept for this one.
 */
export function modelFreeFreighters(): number | null {
  return numberOrNull(getModel()?.freeFreighters);
}

export function modelActionPoints(): number | null {
  return numberOrNull(getModel()?.maxActionPoints);
}

/**
 * The key the live model files each resource under.
 *
 * A live capture (`tools/output/output5.json`) lists `currentResources` with
 * the keys `"1"`–`"4"` and `"resource"` and no `"wine"` at all, so looking the
 * name up alone found nothing on the real game. IkaEasy reads the same object
 * through its `TradeGoodOrdinals` (`sample/IkaEasy-V4-by-RandGor-Chrome-Web-Store/js/const.js`),
 * which is where these ordinals come from. Only the keys have been captured,
 * not the values, so the mapping is unverified against a live figure.
 */
const MODEL_RESOURCE_KEY: Readonly<Record<string, string>> = {
  wood: "resource",
  wine: "1",
  marble: "2",
  glass: "3",
  sulfur: "4",
};

/** One resource out of a model record, by name first, then by game key. */
function readResourceRecord(
  record: Record<string, number> | undefined,
  resource: string,
): number | null {
  if (!record) return null;
  const byName = numberOrNull(record[resource]);
  if (byName !== null) return byName;
  const key = MODEL_RESOURCE_KEY[resource];
  return key === undefined ? null : numberOrNull(record[key]);
}

/** Current town's stock of one resource. */
export function modelResource(resource: string): number | null {
  return readResourceRecord(getModel()?.currentResources, resource);
}

/**
 * Current town's storage limit for one resource.
 *
 * Read from `maxResources`, the field IkaEasy uses for warehouse capacity. The
 * model also carries `maxResourcesWithModifier`, but its meaning has never been
 * measured, so it is not used.
 */
export function modelMaxResource(resource: string): number | null {
  return readResourceRecord(getModel()?.maxResources, resource);
}

/**
 * The most a reduction building (Carpenter, Architect, Optician, Firework Test
 * Area, Wine Press) takes off its resource: 1% per level "up to a maximum of
 * 50%", as each one's help page in the game says. Past level 50 it saves no
 * more.
 */
export const REDUCTION_BUILDING_MAX_PERCENT = 50;

/** What a reduction building of this level takes off, in percent. */
export function reductionBuildingPercent(level: number): number {
  return Math.min(REDUCTION_BUILDING_MAX_PERCENT, Math.max(0, level));
}

/**
 * Level of this town's Wine Press, 0 when it has none, or null when the page
 * is not showing a city view and therefore cannot be asked.
 *
 * Read from the DOM rather than the model because the model is not known to
 * carry it. The city view marks the slot with the building's own class and its
 * level, which is how the crawler already identifies buildings (`SEL.buildings`).
 * The slot number varies between towns, so only the class is matched.
 */
export function winePressLevel(): number | null {
  // No building slots at all means this is not the city view, so the press
  // cannot be read. That is NOT the same as a town without one, and the
  // difference matters: treating it as "no press" would quietly record the
  // gross figure, which is the bug this function exists to stop.
  if (!qs(SEL.buildings)) return null;

  const press = qs(SEL.winePress);
  if (!press) return 0;
  const match = /\blevel(\d+)\b/.exec(press.className);
  return match ? Number(match[1]) : 0;
}

/**
 * Whether `model.wineSpendings` holds the GROSS figure or the NET one.
 *
 * Measured 03/12 (Crawl → Debug, a level-40 Wine Press): right after a page
 * load the model holds the gross draw — 407, the same as the page's
 * `dataSetForView.wineSpendings`; in another town, after the page had been
 * open a while, it held 244 — the Town Hall's `headerData` figure, net.
 * The game's `model.updateGlobalData` rewrites it from each answer's
 * `headerData`. So: equal to `dataSetForView` is the page-load figure,
 * gross; different is a rewritten one, net. Without `dataSetForView` the old
 * reading (gross) is kept. With no Wine Press the two are the same anyway.
 */
export function modelWineSpendingsKind(): "gross" | "net" {
  const spendings = numberOrNull(getModel()?.wineSpendings);
  const pageLoad = numberOrNull(
    (pageWindow as { dataSetForView?: { wineSpendings?: unknown } })
      .dataSetForView?.wineSpendings,
  );
  if (spendings === null || pageLoad === null) return "gross";
  return spendings === pageLoad ? "gross" : "net";
}

/**
 * Current town's hourly wine consumption, as a positive number.
 *
 * NET of the Wine Press. `model.wineSpendings` is the gross figure right
 * after a page load and the net one once an answer has rewritten it
 * (`modelWineSpendingsKind`); only the gross one has the press taken off.
 *
 * This was wrong until it was measured. `wineSpendings` is the tavern's GROSS
 * draw: on the account this was found on it read 933 while the town actually
 * spent 560, the game's own tooltip saying "The wine press saves you 373.20
 * wine per hour". 933 is `BuildingData.tavern.wineUse[42]`, the gross figure
 * for a level 42 tavern, and 373.20 is exactly 40% of it — the town's press is
 * level 40.
 *
 * So the press takes one percent per level off the tavern's draw, which is the
 * same formula the Empire Overview board has always applied
 * (`empire-overview/models/city.ts`, `updateCityDataFromAjax`). Only the
 * callers of this function were reading the raw figure. The saving stops at
 * `REDUCTION_BUILDING_MAX_PERCENT`.
 */
export function modelWineConsumption(): number | null {
  const spendings = numberOrNull(getModel()?.wineSpendings);
  if (spendings === null) return null;
  // Already net: taking the press off again counted 40% too little (03/12).
  if (modelWineSpendingsKind() === "net") return Math.abs(spendings);

  // Null means the press could not be read, so the net figure cannot be worked
  // out. Recording nothing beats recording a number that is 40% too high.
  const press = winePressLevel();
  if (press === null) return null;

  const saving = reductionBuildingPercent(press);
  return (Math.abs(spendings) * (100 - saving)) / 100;
}

/**
 * Wine the current town's island makes an hour: `tradegoodProduction` (a rate
 * per second) when the town's trade good is wine, 0 when it is another good,
 * and null when the model carries neither field.
 *
 * Measured in two bug reports (24/10 and 26/10): `producedTradegood` is a
 * number, `1` on a wine island, and a wine town read
 * `tradegoodProduction: 0.168` — 605 an hour, as the board shows it.
 */
export function modelWineProduction(): number | null {
  const model = getModel();
  const tradegood = numberOrNull(model?.producedTradegood);
  if (tradegood === null) return null;
  if (String(tradegood) !== MODEL_RESOURCE_KEY.wine) return 0;
  const perSecond = numberOrNull(model?.tradegoodProduction);
  return perSecond === null ? null : perSecond * SECONDS_PER_HOUR;
}

/** Numeric id of the town currently open. */
export function modelCurrentCityId(): number | null {
  const related = getModel()?.relatedCityData;
  const selected = related?.selectedCity;
  if (typeof selected !== "string") return null;
  return numberOrNull(selected.replace("city_", ""));
}

/**
 * Name of the town currently open, taken from the model.
 *
 * Prefer this over the `#js_cityBread` breadcrumb whenever it is being paired
 * with other model values. The DOM and the model are updated by separate steps
 * of the game's view swap, so a read that lands in between can pair one town's
 * name with another town's resources — which would poison the town cache with
 * wine figures attributed to the wrong town. Reading both from the same model
 * snapshot cannot disagree with itself.
 */
export function modelCurrentCityName(): string | null {
  const related = getModel()?.relatedCityData;
  const selected = related?.selectedCity;
  if (!related || typeof selected !== "string") return null;
  const city = related[selected];
  if (typeof city !== "object" || city === null) return null;
  const name = (city as RelatedCity).name;
  return typeof name === "string" && name.trim() ? name.trim() : null;
}

/**
 * Name of the town with this id, taken from the model.
 *
 * The same name the breadcrumb shows. The town dropdown's `title` is not: with
 * the game's "show coordinates" option on it reads `"[42:97]  S-Clone1"`, and
 * the model keeps the coordinates in their own `coords` field.
 */
export function modelCityName(cityId: number | string): string | null {
  const city = getModel()?.relatedCityData?.[`city_${cityId}`];
  if (typeof city !== "object" || city === null) return null;
  const name = city.name;
  return typeof name === "string" && name.trim() ? name.trim() : null;
}

/** Every town owned by this account. */
export function modelOwnCities(): RelatedCity[] {
  const related = getModel()?.relatedCityData;
  if (!related) return [];
  return Object.entries(related)
    .filter(([key]) => key.startsWith("city_"))
    .map(([, value]) => value)
    .filter(
      (city): city is RelatedCity =>
        typeof city === "object" &&
        city !== null &&
        (city as RelatedCity).relationship === "ownCity",
    );
}
