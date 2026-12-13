# #038 Content Aggregator — Intermediate

A newspaper-style aggregator over 18 embedded sample articles from fictional sources across Technology, Science, Business, Culture and Sport.

## Features
- Category filter chips, full-text search over title/summary/source, 4 sort orders
- Bookmarks with a "Bookmarks only" view, persisted in `localStorage`
- Read-state tracking and an in-page reader dialog with the sample article body
- Live counts (showing / bookmarked / read) and a proper empty state

## How to run
Open `index.html` in any browser. Works from `file://`, fully offline.

## Tech
Single self-contained HTML file, inline CSS/JS, inline SVG logo, `localStorage` only. No CDN or external assets.

## Honest limits
- **Sample feeds only.** Articles and sources are fictional demo content embedded in the file; the page does not fetch RSS, APIs or any website (browsers also block most cross-origin feed fetching, which is why real aggregators poll server-side).
- Bookmarks/read-state live only in this browser.

Built by MITHAIGHAR TOUFIQ
