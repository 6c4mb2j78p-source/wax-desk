// Weekly card market research snapshot.
// Source: Public comps from TCGplayer, eBay sold, SetPulls, PokeInvest, SlabPing (Notion Card Market Scout agent blocked by Business plan entitlement).
// No card-ledger repo exists; written to 6c4mb2j78p-source/wax-desk as the fallback data file.
// Replaces the prior week's data.
// Prices as of ~2026-11-30. Research only, not advice. Verify live sold listings.

export const researchWeek = "2026-11-30";
export const asOf = "2026-11-30";

export const cardMarketRows = [
  {
    card: "30th Celebration Elite Trainer Box (standard)",
    type: "SEALED",
    lastSoldPrice: "118-130",
    soldDate: "2026-11-27/29",
    source: "eBay sold / TCGplayer market",
    psa10Population: "N/A",
    populationTrend: "N/A",
    priceTrend6mo: "Down from Sept peak ~$180-200; stabilizing ~$115-125 TCGplayer",
    notes: "High volume sales; 2.3x MSRP; supply increasing with restocks"
  },
  {
    card: "30th Celebration Pokémon Center ETB",
    type: "SEALED",
    lastSoldPrice: "140-280",
    soldDate: "2026-11",
    source: "eBay / TCGplayer",
    psa10Population: "N/A",
    populationTrend: "N/A",
    priceTrend6mo: "Down from early $300+ levels",
    notes: "Premium over standard; still elevated but softening"
  },
  {
    card: "Gengar ex 154/128 SIR",
    type: "SINGLE",
    lastSoldPrice: "PSA10 ~350-540 / raw ~50-56",
    soldDate: "2026-11",
    source: "eBay sold / SlabPing",
    psa10Population: "~1461",
    populationTrend: "Rapidly rising (high gem rate ~75%)",
    priceTrend6mo: "Down significantly from launch peaks",
    notes: "Oversupplied PSA 10s; population growing fast"
  },
  {
    card: "Mew ex 152/128 SIR",
    type: "SINGLE",
    lastSoldPrice: "PSA10 ~310-505 / raw ~60-82",
    soldDate: "2026-11",
    source: "eBay sold / UltraBall",
    psa10Population: "~1962",
    populationTrend: "Rapidly rising (gem rate ~81%)",
    priceTrend6mo: "Down from early highs",
    notes: "High volume graded; prices under pressure from supply"
  },
  {
    card: "Charizard Classic Collection #4",
    type: "SINGLE",
    lastSoldPrice: "PSA10 ~600 / raw ~105-120",
    soldDate: "2026-11",
    source: "eBay / PokeInvest",
    psa10Population: "~322",
    populationTrend: "Rising but lower than SIRs",
    priceTrend6mo: "Relatively resilient vs other chase cards",
    notes: "Lower pop among top chase; better hold"
  },
  {
    card: "Lugia Classic Collection #149",
    type: "SINGLE",
    lastSoldPrice: "PSA10 ~400-565 / raw ~115",
    soldDate: "2026-11",
    source: "eBay / PokeInvest",
    psa10Population: "~3906",
    populationTrend: "Very high and rising (gem ~88%)",
    priceTrend6mo: "Down from extreme early sales",
    notes: "Heavily graded; oversupplied relative to demand"
  }
];

export const pipeReport = [
  "30th Celebration Elite Trainer Box (standard) / SEALED / 118-130 / 2026-11-27/29 / eBay sold / TCGplayer market / N/A / N/A / Down from Sept peak ~$180-200; stabilizing ~$115-125 TCGplayer / High volume sales; 2.3x MSRP; supply increasing with restocks",
  "30th Celebration Pokémon Center ETB / SEALED / 140-280 / 2026-11 / eBay / TCGplayer / N/A / N/A / Down from early $300+ levels / Premium over standard; still elevated but softening",
  "Gengar ex 154/128 SIR / SINGLE / PSA10 ~350-540 / raw ~50-56 / 2026-11 / eBay sold / SlabPing / ~1461 / Rapidly rising (high gem rate ~75%) / Down significantly from launch peaks / Oversupplied PSA 10s; population growing fast",
  "Mew ex 152/128 SIR / SINGLE / PSA10 ~310-505 / raw ~60-82 / 2026-11 / eBay sold / UltraBall / ~1962 / Rapidly rising (gem rate ~81%) / Down from early highs / High volume graded; prices under pressure from supply",
  "Charizard Classic Collection #4 / SINGLE / PSA10 ~600 / raw ~105-120 / 2026-11 / eBay / PokeInvest / ~322 / Rising but lower than SIRs / Relatively resilient vs other chase cards / Lower pop among top chase; better hold",
  "Lugia Classic Collection #149 / SINGLE / PSA10 ~400-565 / raw ~115 / 2026-11 / eBay / PokeInvest / ~3906 / Very high and rising (gem ~88%) / Down from extreme early sales / Heavily graded; oversupplied relative to demand"
];

// SUMMARY: Classic Collection Charizard relatively resilient; 30th Celebration SIRs and high-pop PSA 10s (Lugia, Mew, Gengar) oversupplied and softening; standard ETBs stabilizing near $115-125.
