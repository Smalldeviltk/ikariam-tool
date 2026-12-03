import { beforeEach, describe, expect, it } from "vitest";
import {
  hasModel,
  modelActionPoints,
  modelCurrentCityId,
  modelCurrentCityName,
  modelFreeFreighters,
  modelFreeTransporters,
  modelMaxResource,
  modelOwnCities,
  modelResource,
  modelWineConsumption,
  modelWineSpendingsKind,
  modelWineProduction,
  REDUCTION_BUILDING_MAX_PERCENT,
  reductionBuildingPercent,
  winePressLevel,
} from "./model";

/**
 * Shape taken from a live page and from the payload IkaEasy forwards
 * (`sample/IkaEasy-V3-Chrome-Web-Store/inner/ikaeasy.js`).
 */
function installModel(overrides: Record<string, unknown> = {}): void {
  (window as any).ikariam = {
    model: {
      currentResources: { wood: 1000, wine: 32495, marble: 0 },
      wineSpendings: 525,
      freeTransporters: 148,
      maxActionPoints: 4,
      relatedCityData: {
        selectedCity: "city_78038",
        additionalInfo: "ignored",
        city_78038: {
          id: 78038,
          name: "W-Athens",
          coords: "[12:34]",
          relationship: "ownCity",
          tradegood: 1,
        },
        city_78039: {
          id: 78039,
          name: "M-Corinth",
          coords: "[56:78]",
          relationship: "ownCity",
          tradegood: 2,
        },
        city_99999: {
          id: 99999,
          name: "SomeoneElse",
          coords: "[1:2]",
          relationship: "deployedCities",
          tradegood: 3,
        },
      },
      ...overrides,
    },
  };
}

beforeEach(() => {
  delete (window as any).ikariam;
});

describe("model availability", () => {
  it("reports absence rather than throwing", () => {
    expect(hasModel()).toBe(false);
    expect(modelFreeTransporters()).toBeNull();
    expect(modelActionPoints()).toBeNull();
    expect(modelResource("wine")).toBeNull();
    expect(modelWineConsumption()).toBeNull();
    expect(modelCurrentCityName()).toBeNull();
    expect(modelOwnCities()).toEqual([]);
  });

  it("survives ikariam existing without a model", () => {
    (window as any).ikariam = {};
    expect(hasModel()).toBe(false);
  });
});

/** A city view with buildings but no Wine Press, copied from a live capture. */
const CITY_VIEW =
  `<div id="position18" class="position18 building carpentering level50">` +
  `<a class="hoverable" id="js_CityPosition18Link" title="Carpenter's Workshop (50)"></a>` +
  `</div>`;

describe("counters", () => {
  beforeEach(() => {
    // Wine consumption is only readable from the city view, so the slots have
    // to be on the page for it to answer at all.
    document.body.innerHTML = CITY_VIEW;
    installModel();
  });

  it("reads ships, action points and resources", () => {
    expect(modelFreeTransporters()).toBe(148);
    expect(modelActionPoints()).toBe(4);
    expect(modelResource("wine")).toBe(32495);
    expect(modelResource("wood")).toBe(1000);
  });

  it("reads a resource that is legitimately zero", () => {
    // Must not be confused with "unavailable".
    expect(modelResource("marble")).toBe(0);
  });

  it("returns null for freighters when the model omits them", () => {
    // Freighters are a later addition; this is why the DOM fallback stays.
    expect(modelFreeFreighters()).toBeNull();
  });

  it("coerces numeric strings", () => {
    installModel({ freeTransporters: "42" });
    expect(modelFreeTransporters()).toBe(42);
  });

  it("returns null for an unknown resource", () => {
    expect(modelResource("nope")).toBeNull();
  });

  it(
    "REGRESSION: reads the trade-good ordinal keys the live model uses — a " +
      'capture lists currentResources as "1"–"4" and "resource", with no ' +
      '"wine" key, so a name-only lookup found nothing on the real game',
    () => {
      installModel({
        currentResources: { resource: 1000, 1: 32495, 2: 0, 3: 7, 4: 8 },
      });
      expect(modelResource("wine")).toBe(32495);
      expect(modelResource("wood")).toBe(1000);
      expect(modelResource("marble")).toBe(0);
      expect(modelResource("glass")).toBe(7);
      expect(modelResource("sulfur")).toBe(8);
    },
  );

  it("reads the storage limit from maxResources", () => {
    installModel({ maxResources: { resource: 90_000, 1: 120_000 } });
    expect(modelMaxResource("wine")).toBe(120_000);
    expect(modelMaxResource("wood")).toBe(90_000);
  });

  it("returns null for the storage limit when the model omits it", () => {
    expect(modelMaxResource("wine")).toBeNull();
  });

  it("normalises wine consumption to a positive number", () => {
    installModel({ wineSpendings: -350 });
    expect(modelWineConsumption()).toBe(350);
  });
});

describe("the Wine Press", () => {
  /** The city view's slot for the press, copied from a live capture. */
  function press(level: number): string {
    return (
      `<div id="position19" class="position19 building vineyard level${level}">` +
      `<a class="hoverable" id="js_CityPosition19Link" title="Wine Press (${level})"></a>` +
      `</div>`
    );
  }

  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("reads its level off the slot's own class", () => {
    document.body.innerHTML = press(40);
    expect(winePressLevel()).toBe(40);
  });

  it("is absent on a town that has not built one", () => {
    document.body.innerHTML = CITY_VIEW;
    expect(winePressLevel()).toBe(0);
  });

  it(
    "is subtracted from the tavern's draw — wineSpendings is the GROSS " +
      "figure, which is what made the city view read -933 for a town that " +
      "actually spent 560",
    () => {
      document.body.innerHTML = press(40);
      installModel({ wineSpendings: 933 });

      // The game's own tooltip on that town: "The wine press saves you
      // 373.20 wine per hour". 933 - 373.20 = 559.80.
      expect(modelWineConsumption()).toBeCloseTo(559.8, 5);
    },
  );

  it("takes the press off the page-load figure: the model still equals dataSetForView", () => {
    document.body.innerHTML = press(40);
    installModel({ wineSpendings: 407 });
    (window as any).dataSetForView = { wineSpendings: 407 };
    try {
      expect(modelWineSpendingsKind()).toBe("gross");
      expect(modelWineConsumption()).toBeCloseTo(244.2, 5);
    } finally {
      delete (window as any).dataSetForView;
    }
  });

  it(
    "leaves alone a figure the game rewrote from an answer's headerData — " +
      "it is net, and taking the press off again counted 40% too little (03/12)",
    () => {
      document.body.innerHTML = press(40);
      installModel({ wineSpendings: 244 });
      (window as any).dataSetForView = { wineSpendings: 407 };
      try {
        expect(modelWineSpendingsKind()).toBe("net");
        expect(modelWineConsumption()).toBe(244);
      } finally {
        delete (window as any).dataSetForView;
      }
    },
  );

  it("reads the figure as gross when the page has no dataSetForView", () => {
    installModel({ wineSpendings: 407 });
    expect(modelWineSpendingsKind()).toBe("gross");
  });

  it("leaves the figure alone when there is no press", () => {
    document.body.innerHTML = CITY_VIEW;
    installModel({ wineSpendings: 933 });
    expect(modelWineConsumption()).toBe(933);
  });

  it(
    "says nothing at all off the city view, where the slots are not rendered " +
      "— reporting the gross figure there is what this guards against",
    () => {
      document.body.innerHTML = "";
      installModel({ wineSpendings: 933 });

      expect(winePressLevel()).toBeNull();
      expect(modelWineConsumption()).toBeNull();
    },
  );

  it("still reports null when the model itself is missing", () => {
    document.body.innerHTML = press(40);
    delete (window as any).ikariam;
    expect(modelWineConsumption()).toBeNull();
  });

  it(
    "saves at most 50% past level 50 — the help page's \"up to a maximum " +
      'of 50%"',
    () => {
      document.body.innerHTML = press(60);
      installModel({ wineSpendings: 1000 });
      expect(modelWineConsumption()).toBe(500);
    },
  );
});

describe("a reduction building's percentage", () => {
  it("is one percent per level, from 0 up to the 50% cap", () => {
    expect(REDUCTION_BUILDING_MAX_PERCENT).toBe(50);
    expect(reductionBuildingPercent(0)).toBe(0);
    expect(reductionBuildingPercent(17)).toBe(17);
    expect(reductionBuildingPercent(50)).toBe(50);
    expect(reductionBuildingPercent(64)).toBe(50);
  });

  it("is never negative, whatever level is read", () => {
    expect(reductionBuildingPercent(-3)).toBe(0);
  });
});

describe("wine production", () => {
  // The fields as two bug reports (24/10, 26/10) carry them: a number for the
  // trade good, and a rate per second.
  it("is the island's rate an hour on a wine island", () => {
    installModel({ producedTradegood: 1, tradegoodProduction: 0.168 });
    expect(modelWineProduction()).toBeCloseTo(604.8, 6);
  });

  it("is 0 on an island that makes another good", () => {
    installModel({ producedTradegood: 3, tradegoodProduction: 0.7564779 });
    expect(modelWineProduction()).toBe(0);
  });

  it("reads a trade good written as a string", () => {
    installModel({ producedTradegood: "1", tradegoodProduction: 0.5 });
    expect(modelWineProduction()).toBe(1800);
  });

  it("is null when the model does not say which good the island makes", () => {
    installModel();
    expect(modelWineProduction()).toBeNull();
  });

  it("is null on a wine island whose rate is missing", () => {
    installModel({ producedTradegood: 1 });
    expect(modelWineProduction()).toBeNull();
  });

  it("is null when the model itself is missing", () => {
    expect(modelWineProduction()).toBeNull();
  });
});

describe("city identity", () => {
  beforeEach(() => installModel());

  it("resolves the selected city id and name", () => {
    expect(modelCurrentCityId()).toBe(78038);
    expect(modelCurrentCityName()).toBe("W-Athens");
  });

  it("lists only towns this account owns", () => {
    // `deployedCities` belongs to someone else and must not appear.
    expect(modelOwnCities().map((c) => c.name)).toEqual([
      "W-Athens",
      "M-Corinth",
    ]);
  });

  it("returns null when the selected city is missing from the map", () => {
    installModel({
      relatedCityData: { selectedCity: "city_404" },
    });
    expect(modelCurrentCityName()).toBeNull();
  });
});
