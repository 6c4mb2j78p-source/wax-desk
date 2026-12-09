// Weekly stock & options research snapshot.
// Source: Bigdata.com (prices, analyst ratings, key metrics, earnings calendar via FMP/Quartr).
// Stock & Options Scout agent (Notion) blocked by Business plan entitlement; research performed directly.
// No card-ledger repo exists; written to 6c4mb2j78p-source/wax-desk as the fallback data file.
// Replaces the prior week's data.
// Prices as of 2026-12-08. Research only, not advice. Verify live data and options chains.

export const researchWeek = "2026-12-09";
export const asOf = "2026-12-09";

export const stockOptionsRows = [
  {
    ticker: "NVDA",
    type: "STOCK",
    price: 129.86,
    quantMetrics: "P/E TTM 13.89, ROE 107%, FCF yield ~4.75%, Market Cap $3.15T",
    analystRating: "Buy (53 Buy / 24 Hold / 3 Sell), Consensus PT $252.63 (~94% upside)",
    earningsDate: "2027-02-24",
    thesis: "AI leadership with strong recent EPS beat (+7.6%) and massive target upside; low relative valuation.",
    risk: "High valuation multiples historically, sentiment negative, execution on AI demand.",
    allocationSuggestion: "Core holding 5-8%"
  },
  {
    ticker: "MSFT",
    type: "STOCK",
    price: 476.88,
    quantMetrics: "P/E TTM 24.84, ROE 33%, strong FCF, Market Cap $3.41T",
    analystRating: "Buy (68 Buy / 15 Hold), Consensus PT $617.97 (~30% upside)",
    earningsDate: "2027-01-27",
    thesis: "Cloud/AI momentum, consistent beats, solid valuation and high analyst conviction.",
    risk: "Competition in AI, capex intensity, broader tech pullback.",
    allocationSuggestion: "Core holding 5-7%"
  },
  {
    ticker: "AMZN",
    type: "STOCK",
    price: 259.43,
    quantMetrics: "P/E TTM 20.69, ROE 27%, Market Cap $2.76T",
    analystRating: "Buy (86 Buy / 9 Hold / 1 Sell), Consensus PT $327.90 (~26% upside)",
    earningsDate: "2027-02-04",
    thesis: "AWS growth and e-commerce scale; strong buy consensus with reasonable valuation.",
    risk: "Recent EPS miss, FCF pressure from investments, regulatory.",
    allocationSuggestion: "Core holding 4-6%"
  },
  {
    ticker: "AAPL",
    type: "STOCK",
    price: 354.05,
    quantMetrics: "P/E TTM 39.30, ROE 128%, Market Cap $5.08T",
    analystRating: "Buy (70 Buy / 32 Hold / 9 Sell), Consensus PT $341.03 (slightly below)",
    earningsDate: "2027-01-28",
    thesis: "Ecosystem strength and services growth; positive momentum today.",
    risk: "Target below price, high valuation, China exposure, product cycle risks.",
    allocationSuggestion: "Hold / modest 2-4%"
  },
  {
    ticker: "TSLA",
    type: "STOCK",
    price: 364.70,
    quantMetrics: "P/E TTM 368, ROE 3.8%, high volatility, Market Cap $1.46T",
    analystRating: "Buy (36 Buy / 34 Hold / 13 Sell), Consensus PT $448.21 (~23% upside)",
    earningsDate: "2027-01-27",
    thesis: "EV/AI/robotaxi narrative with recent beat; options interest high.",
    risk: "Extreme valuation, execution risk, sentiment mixed, regulatory.",
    allocationSuggestion: "Satellite 1-3%"
  },
  {
    ticker: "NVDA",
    type: "OPTIONS",
    price: 129.86,
    quantMetrics: "Implied vol elevated on AI narrative; low P/E supports upside",
    analystRating: "Buy consensus, PT far above",
    earningsDate: "2027-02-24",
    thesis: "Consider long-dated calls (e.g. 6-12mo) to capture AI upside with defined risk.",
    risk: "High premium cost, time decay, volatility crush post-earnings.",
    allocationSuggestion: "1-2% portfolio risk"
  },
  {
    ticker: "TSLA",
    type: "OPTIONS",
    price: 364.70,
    quantMetrics: "Very high historical vol; wide analyst range",
    analystRating: "Mixed Buy/Hold, wide PT range $359-$840",
    earningsDate: "2027-01-27",
    thesis: "High-risk short-dated or earnings straddles for volatility plays.",
    risk: "Extreme premium, binary earnings outcomes, large drawdowns possible.",
    allocationSuggestion: "0.5-1% speculative only"
  },
  {
    ticker: "MSFT",
    type: "OPTIONS",
    price: 476.88,
    quantMetrics: "Moderate vol relative to peers, strong fundamentals",
    analystRating: "Strong Buy consensus",
    earningsDate: "2027-01-27",
    thesis: "Covered calls or long calls for income/upside with lower relative risk.",
    risk: "Opportunity cost if strong rally, moderate decay.",
    allocationSuggestion: "1-2%"
  }
];

export const pipeReport = [
  "NVDA / STOCK / 129.86 / P/E 13.89 ROE 107% / Buy PT 252.63 / 2027-02-24 / AI leadership low relative val / Sentiment neg execution / 5-8%",
  "MSFT / STOCK / 476.88 / P/E 24.84 ROE 33% / Buy PT 617.97 / 2027-01-27 / Cloud AI solid / Capex competition / 5-7%",
  "AMZN / STOCK / 259.43 / P/E 20.69 ROE 27% / Buy PT 327.90 / 2027-02-04 / AWS scale / Recent miss FCF / 4-6%",
  "AAPL / STOCK / 354.05 / P/E 39.30 ROE 128% / Buy PT 341 / 2027-01-28 / Ecosystem / Target below high val / 2-4%",
  "TSLA / STOCK / 364.70 / P/E 368 ROE 3.8% / Buy PT 448 / 2027-01-27 / Narrative beat / Extreme val / 1-3%",
  "NVDA / OPTIONS / 129.86 / Elevated IV / Buy PT high / 2027-02-24 / Long calls AI upside / Premium decay crush / 1-2% risk",
  "TSLA / OPTIONS / 364.70 / High vol / Mixed wide PT / 2027-01-27 / Vol plays straddles / Binary extreme / 0.5-1% spec",
  "MSFT / OPTIONS / 476.88 / Mod vol / Strong Buy / 2027-01-27 / Covered/long calls / Opp cost decay / 1-2%"
];

// SUMMARY: Strongest stock candidates NVDA (massive PT upside, low P/E), MSFT (high conviction, solid metrics); riskiest options trades are TSLA volatility plays and elevated NVDA premiums.
