# China in Figures — National Statistics Portal

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/dollars-web3/best-national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/dollars-web3/best-national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

A static, self-contained data portal for the People's Republic of China, built
for the make.fun "best national statistics site" competition. No build step, no
network requests: open `app/index.html` through any static server and browse.

**Sections** (all reached by links in the header):

- **Overview** — the six headline indicators for 2024, a switchable 2013–2024
  chart (GDP, GDP per capita, real growth, population), the sector split of GDP
  and a "2024 at a glance" panel.
- **Economy** — real GDP growth 2013–2024, quarterly growth through 2024, GDP
  structure by industry, and the demand side (investment, retail sales,
  industry).
- **People & Jobs** — population trend and composition, employment, and
  household income (urban/rural, median, and the five income fifths).
- **Prices** — CPI inflation 2013–2024 and a diverging chart of 2024 price
  changes by category, plus PPI.
- **Trade** — exports vs imports 2024, the surplus, export structure
  (machinery & electronics, Belt & Road share) and a December snapshot.
- **Regions** — the four NBS macro-regions, a top-10 province chart, and a
  full table of all 31 provinces with working region filters, five sort
  orders and search.

**Data integrity.** Every figure is real and sourced on the page:

- 2024 headline data: National Bureau of Statistics of China, *Statistical
  Communiqué on the 2024 National Economic and Social Development*
  (28 Feb 2025).
- 2013–2024 series: World Bank, *World Development Indicators* (retrieved
  November 2026).
- Provincial GDP 2024: provincial statistics bureaus via NBS regional
  releases (preliminary, current prices).

Anything that could not be verified against those sources was left out.

**Hand-in.** `main.ts` copies `app/` and `screenshots/` to the output
directory and writes `dossier.json` with the kit's vendored
`vendor/makefun-frontend.ts` (byte-for-byte unchanged). Screenshots are real
renders of the site in Chromium (1280×800 desktop views plus a 390×844 phone
view), listed in `shots.json`.

License: MIT.
