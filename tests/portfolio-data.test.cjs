const assert = require("node:assert/strict");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

require.extensions[".ts"] = (module, filename) => {
  const source = fs.readFileSync(filename, "utf8");
  module._compile(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText, filename);
};
const { portfolioSnapshot } = require("../src/lib/portfolio/portfolio-data.ts");
const { assetMetadata } = require("../src/lib/portfolio/asset-metadata.ts");
const { sortAllocations, allocationSegments, donutPath, formatAllocation, formatIDR, formatUSD } = require("../src/lib/portfolio/portfolio-utils.ts");

const expected = [
  ["BTC", 351656, "IDR"], ["GOOGL", 42.21, "USD"], ["TSM", 35.44, "USD"],
  ["SPCX", 22.98, "USD"], ["MSTR", 5.68, "USD"],
];

test("December snapshot uses the supplied holdings and reference FX rate", () => {
  assert.equal(portfolioSnapshot.date, "2026-12-05");
  assert.equal(portfolioSnapshot.fxIDRPerUSD, 18429);
  assert.deepEqual(portfolioSnapshot.positions.map(({ ticker, currentValue, currency }) => [ticker, currentValue, currency]), expected);
  assert.ok(Math.abs(portfolioSnapshot.totalAUMIDR - 2_310_842.99) < 1e-7);
  assert.ok(Math.abs(portfolioSnapshot.totalAUMUSD - portfolioSnapshot.totalAUMIDR / 18429) < 1e-10);
  for (const position of portfolioSnapshot.positions) {
    assert.equal(position.valueIDR, position.currency === "USD" ? position.currentValue * 18429 : position.currentValue);
    assert.ok(assetMetadata[position.ticker].displayName && fs.existsSync(path.join(__dirname, "../public", assetMetadata[position.ticker].logoPath)));
    assert.equal(formatAllocation(position.allocation), `${position.allocation.toFixed(2)}%`);
  }
  assert.equal(formatIDR(351656), "Rp351,656");
  assert.equal(formatUSD(42.21).replace(/\s/g, " "), "USD 42.21");
});

test("portfolio totals and weights are derived only from supplied values", () => {
  assert.equal(portfolioSnapshot.totalAUMIDR, portfolioSnapshot.positions.reduce((sum, p) => sum + p.valueIDR, 0));
  assert.ok(Math.abs(portfolioSnapshot.positions.reduce((sum, p) => sum + p.allocation, 0) - 100) < 1e-10);
  assert.doesNotMatch(JSON.stringify(portfolioSnapshot), /VOO|SCHD|UNI|quantity|costBasis|profit|loss/i);
});

test("allocation display is descending and chart geometry closes cleanly", () => {
  const ordered = sortAllocations(portfolioSnapshot.positions);
  assert.deepEqual(ordered.map(p => p.ticker), ["GOOGL", "TSM", "SPCX", "BTC", "MSTR"]);
  const segments = allocationSegments(ordered);
  assert.equal(segments[0].start, -90);
  assert.ok(Math.abs(segments.at(-1).end - 270) < 1e-9);
  segments.forEach((segment, index) => {
    assert.ok(segment.end > segment.start);
    if (index) assert.equal(segment.start, segments[index - 1].end);
    assert.ok(!/NaN|Infinity/.test(donutPath(segment.start, segment.end)));
  });
});
