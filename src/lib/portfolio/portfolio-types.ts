export type Ticker = "BTC" | "GOOGL" | "TSM" | "SPCX" | "MSTR";

export interface AssetMetadata {
  displayName: string;
  color: string;
  logoPath: string;
  logoBackground?: string;
}

export interface PortfolioPosition {
  ticker: Ticker;
  /** Supplied snapshot value in the position's original currency. */
  currentValue: number;
  currency: "IDR" | "USD";
  /** Current value normalized to IDR using the snapshot FX rate. */
  valueIDR: number;
  allocation: number;
}

export interface PortfolioSnapshot {
  date: string;
  fxIDRPerUSD: number;
  totalAUMIDR: number;
  totalAUMUSD: number;
  positions: PortfolioPosition[];
}

export interface AssetInteraction {
  activeAsset: Ticker | null;
  onActivate: (ticker: Ticker | null) => void;
}
