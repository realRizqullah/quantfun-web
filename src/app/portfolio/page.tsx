import type { Metadata } from "next";
import PortfolioPage from "@/components/portfolio/PortfolioPage";
import { portfolioSnapshot } from "@/lib/portfolio/portfolio-data";

export const metadata: Metadata = {
  title: "December 2026 Portfolio Snapshot | QuantFun Technologies",
  description: "QuantFun Technologies portfolio snapshot for December 5, 2026, with supplied holding values and IDR conversions.",
};

export default function Page() {
  return <PortfolioPage snapshot={portfolioSnapshot} />;
}
