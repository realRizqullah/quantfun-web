import type { AssetMetadata, Ticker } from "./portfolio-types";

export const assetMetadata: Record<Ticker, AssetMetadata> = {
  BTC: { displayName: "Bitcoin", color: "#d99b57", logoPath: "/ticker-logo/BTC.webp" },
  GOOGL: { displayName: "Alphabet Inc. Class A", color: "#aaa8c7", logoPath: "/ticker-logo/GOOGL.svg" },
  TSM: { displayName: "Taiwan Semiconductor Manufacturing Co.", color: "#b7616c", logoPath: "/ticker-logo/TSMC.jpg" },
  SPCX: { displayName: "SpaceX", color: "#8c9ead", logoPath: "/ticker-logo/SPCX.svg", logoBackground: "#111820" },
  MSTR: { displayName: "Strategy Inc.", color: "#a96b48", logoPath: "/ticker-logo/MSTR.png" },
};
