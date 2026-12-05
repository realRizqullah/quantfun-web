# Portfolio snapshot

The `Quantfun Technologies` navigation item opens `/portfolio`; the route and
existing page design remain unchanged.

## Data and calculations

`src/lib/portfolio/portfolio-data.ts` is the canonical public snapshot. It
contains the supplied holding values and the IDR-per-USD reference rate. The
snapshot calculates each USD holding's IDR value, total AUM, USD equivalent,
and allocation from those values. The page shows the original currency value
and the converted IDR value for USD assets. BTC remains in IDR.

The data does not contain asset quantities, average purchase prices, cash
balances, transactions, or performance. None are inferred. The supplied date
is December 5, 2026. The public metadata and local logos are in
`src/lib/portfolio/asset-metadata.ts` and `public/ticker-logo/`.

## Display and exports

The portfolio page reuses its existing dark factsheet, donut chart, navigation,
and responsive layout. Holdings are ordered by calculated allocation. The
download link uses a date-versioned PDF path; regenerate the PDF from the page
with `npm run export:portfolio` when publishing a new snapshot.
