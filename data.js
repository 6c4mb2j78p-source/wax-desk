// Weekly card market research snapshot.
// Source: TCGplayer market, eBay sold comps, PSA population reports (PokeInvest, GemRate, UltraBall), market indexes (CardTrack, Double Holo, PokeSignal).
// Card Market Scout agent (Notion) blocked by Business plan entitlement; research performed directly.
// No card-ledger repo exists; written to 6c4mb2j78p-source/wax-desk as the fallback data file.
// Replaces the prior week's data.
// Prices as of ~2026-12-05/07. Research only, not advice. Verify live data.

export const researchWeek = "2026-12-07";
export const asOf = "2026-12-07";

export const cardMarketRows = [
  {
    card: "Pokémon 30th Celebration Elite Trainer Box (standard)",
    type: "SEALED",
    lastSoldPrice: "$100-116 (recent eBay auction/BIN median ~$110-116)",
    soldDate: "2026-12-05",
    source: "eBay sold / TCGplayer market ~$118-120",
    psa10Population: "N/A (sealed)",
    populationTrend: "N/A",
    priceTrend6mo: "Down from launch highs ~$180+ (Sep) to low ~$99 (Nov), stabilized ~$110-120",
    notes: "High sales volume (thousands/month). Still ~2.3x MSRP $49.99. Hold if near floor ~$90-100."
  },
  {
    card: "30th Celebration Mew ex / RGB Mew chase singles (raw/PSA 10)",
    type: "SINGLE",
    lastSoldPrice: "Raw ~$80-3200+ depending on variant; PSA 10 medians $300-7000+ early data",
    soldDate: "2026-12-04/05",
    source: "TCGplayer / eBay / PokeInvest",
    psa10Population: "Thousands (e.g. Mew ex 152 ~2000+ PSA 10s; set total 30k+ graded)",
    populationTrend: "Rapidly rising (hundreds of % MoM growth in grading)",
    priceTrend6mo: "Sharp decline from launch peaks; raw and graded cooling as supply increases",
    notes: "High gem rates 75-85%+. Oversupplied relative to demand; prices falling."
  },
  {
    card: "Vintage WOTC-era singles (e.g. Jungle/Fossil/Neo chase)",
    type: "SINGLE",
    lastSoldPrice: "Varies widely; strong relative performance",
    soldDate: "Ongoing",
    source: "Market indexes / TCGplayer",
    psa10Population: "Lower and more stable than modern",
    populationTrend: "Stable / slower growth",
    priceTrend6mo: "+15%+ average for WOTC sets; holding better than modern (-20%+)",
    notes: "Appreciating relative to modern. Scarce PSA 10s preferred."
  },
  {
    card: "Modern sealed (post-2020, e.g. 30th Celebration products)",
    type: "SEALED",
    lastSoldPrice: "ETB ~$110-120; other products mixed",
    soldDate: "2026-12",
    source: "TCGplayer / eBay",
    psa10Population: "N/A",
    populationTrend: "N/A",
    priceTrend6mo: "Down from peaks; modern sealed indexes -4% to -10% recently",
    notes: "Oversupplied due to high print runs. Prefer vintage or mid-era."
  }
];

export const pipeReport = [
  "Pokémon 30th Celebration ETB / SEALED / $100-116 / 2026-12-05 / eBay/TCGplayer / N/A / N/A / Down from $180+ to ~$110-120 / High volume, stabilizing near floor",
  "30th Celebration chase singles (Mew ex etc) / SINGLE / Varies $80-7000 / 2026-12 / TCGplayer/eBay / Thousands PSA 10 / Rapidly rising / Declining from peaks / High gem rates, oversupplied",
  "Vintage WOTC singles / SINGLE / Varies / Ongoing / Indexes / Lower stable / Stable / +15% avg 6mo / Appreciating vs modern",
  "Modern sealed products / SEALED / ~$110+ ETB / 2026-12 / Market / N/A / N/A / Down from highs / Oversupplied"
];

// SUMMARY: Vintage WOTC-era cards appreciating relative to market; 30th Celebration ETB and modern chase singles oversupplied with rising PSA 10 pops and cooling prices.
