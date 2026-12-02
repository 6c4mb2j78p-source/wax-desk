// Weekly stock & options research snapshot.
// Source: Public analyst ratings, earnings calendars, quant proxies from TipRanks, Seeking Alpha, web sources (Notion Stock & Options Scout agent blocked by Business plan entitlement).
// No card-ledger repo exists; written to 6c4mb2j78p-source/wax-desk as the fallback data file.
// Replaces the prior week's data.
// Prices as of ~2026-12-01/02. Research only, not advice. Verify live data.

export const researchWeek = "2026-12-02";
export const asOf = "2026-12-02";

export const stockOptionsRows = [
  {
    ticker: "ONDS",
    type: "STOCK",
    price: "~4.31",
    quantMetrics: "Strong revenue growth 1558% YoY Q3; backlog $835M",
    analystRating: "Strong Buy (9 Buys)",
    earningsDate: "N/A recent beat",
    thesis: "Autonomous systems / defense tech with massive analyst upside ~290%",
    risk: "Small-cap volatility, execution risk",
    allocationSuggestion: "1-2% speculative"
  },
  {
    ticker: "APLD",
    type: "STOCK",
    price: "~15.29",
    quantMetrics: "AI data center power play; high growth",
    analystRating: "Strong Buy",
    earningsDate: "N/A",
    thesis: "AI infrastructure demand; ~217% upside to avg PT",
    risk: "Capital intensive, dilution risk",
    allocationSuggestion: "1-2%"
  },
  {
    ticker: "SNDK",
    type: "STOCK",
    price: "~93.87",
    quantMetrics: "NAND/SSD for AI data centers; high YTD",
    analystRating: "Strong Buy",
    earningsDate: "N/A",
    thesis: "AI storage demand; ~195% upside",
    risk: "Cyclical memory sector",
    allocationSuggestion: "2%"
  },
  {
    ticker: "NVDA",
    type: "STOCK",
    price: "~156.67",
    quantMetrics: "Dominant AI GPU; recent beat",
    analystRating: "Strong Buy (79 analysts)",
    earningsDate: "Recent Q3",
    thesis: "Core AI beneficiary; still ~95% upside to PT",
    risk: "Valuation, competition, macro",
    allocationSuggestion: "5-10% core"
  },
  {
    ticker: "MU",
    type: "STOCK",
    price: "N/A",
    quantMetrics: "Quant Strong Buy 4.99",
    analystRating: "Strong Buy",
    earningsDate: "Upcoming",
    thesis: "Memory cycle recovery for AI",
    risk: "Cyclical",
    allocationSuggestion: "2-3%"
  },
  {
    ticker: "CRM",
    type: "OPTIONS",
    price: "N/A",
    quantMetrics: "Implied move ~10.7% this week",
    analystRating: "N/A",
    earningsDate: "2026-12-02",
    thesis: "Earnings vol play; consider defined risk spreads",
    risk: "IV crush post-earnings",
    allocationSuggestion: "0.5% risk"
  },
  {
    ticker: "SNOW",
    type: "OPTIONS",
    price: "N/A",
    quantMetrics: "Implied move ~14.5%",
    analystRating: "N/A",
    earningsDate: "2026-12-02",
    thesis: "High expected move; directional or vol trade",
    risk: "Large move risk, IV crush",
    allocationSuggestion: "0.5%"
  },
  {
    ticker: "AMD",
    type: "STOCK",
    price: "N/A",
    quantMetrics: "Quant Strong Buy",
    analystRating: "Strong Buy",
    earningsDate: "N/A",
    thesis: "AI competitor to NVDA",
    risk: "Competition",
    allocationSuggestion: "2-3%"
  }
];

export const pipeReport = [
  "ONDS / STOCK / ~4.31 / Strong revenue growth 1558% YoY Q3; backlog $835M / Strong Buy (9 Buys) / N/A recent beat / Autonomous systems / defense tech with massive analyst upside ~290% / Small-cap volatility, execution risk / 1-2% speculative",
  "APLD / STOCK / ~15.29 / AI data center power play; high growth / Strong Buy / N/A / AI infrastructure demand; ~217% upside to avg PT / Capital intensive, dilution risk / 1-2%",
  "SNDK / STOCK / ~93.87 / NAND/SSD for AI data centers; high YTD / Strong Buy / N/A / AI storage demand; ~195% upside / Cyclical memory sector / 2%",
  "NVDA / STOCK / ~156.67 / Dominant AI GPU; recent beat / Strong Buy (79 analysts) / Recent Q3 / Core AI beneficiary; still ~95% upside to PT / Valuation, competition, macro / 5-10% core",
  "MU / STOCK / N/A / Quant Strong Buy 4.99 / Strong Buy / Upcoming / Memory cycle recovery for AI / Cyclical / 2-3%",
  "CRM / OPTIONS / N/A / Implied move ~10.7% this week / N/A / 2026-12-02 / Earnings vol play; consider defined risk spreads / IV crush post-earnings / 0.5% risk",
  "SNOW / OPTIONS / N/A / Implied move ~14.5% / N/A / 2026-12-02 / High expected move; directional or vol trade / Large move risk, IV crush / 0.5%",
  "AMD / STOCK / N/A / Quant Strong Buy / Strong Buy / N/A / AI competitor to NVDA / Competition / 2-3%"
];

// SUMMARY: Strongest stock candidates: ONDS, APLD, SNDK (high analyst upside in AI/tech); NVDA core. Riskiest options: SNOW and CRM earnings plays due to high implied moves and IV crush risk.
