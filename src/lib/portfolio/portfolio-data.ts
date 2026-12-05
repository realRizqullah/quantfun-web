import type { PortfolioSnapshot, Ticker } from "./portfolio-types";

const fxIDRPerUSD = 18429;
const suppliedValues: ReadonlyArray<{ ticker: Ticker; currentValue: number; currency: "IDR" | "USD" }> = [
  { ticker: "BTC", currentValue: 351_656, currency: "IDR" },
  { ticker: "GOOGL", currentValue: 42.21, currency: "USD" },
  { ticker: "TSM", currentValue: 35.44, currency: "USD" },
  { ticker: "SPCX", currentValue: 22.98, currency: "USD" },
  { ticker: "MSTR", currentValue: 5.68, currency: "USD" },
];

const valuesInIDR = suppliedValues.map((position) => ({
  ...position,
  valueIDR: position.currency === "USD" ? position.currentValue * fxIDRPerUSD : position.currentValue,
}));
const totalAUMIDR = valuesInIDR.reduce((total, position) => total + position.valueIDR, 0);

/** Canonical snapshot from the supplied values; no quantities or cost basis are inferred. */
export const portfolioSnapshot: PortfolioSnapshot = {
  date: "2026-12-05",
  fxIDRPerUSD,
  totalAUMIDR,
  totalAUMUSD: totalAUMIDR / fxIDRPerUSD,
  positions: valuesInIDR.map((position) => ({
    ...position,
    allocation: position.valueIDR / totalAUMIDR * 100,
  })),
};
