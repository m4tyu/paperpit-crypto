# Bantay

Personal, free-first crypto research workspace. Buildless static HTML/CSS/JS in `dist/`.

Implemented: Kraken spot reference candles (BTC/ETH/SOL), source freshness checks, simple closed-candle price structure context, Asia/Manila session clock, manual trade calculator, browser-local paper journal, JSON export, Taglish tutorials and copy-to-ChatGPT research prompt.

Coin analysis: independent hourly BTC/ETH/SOL feeds, closed-candle EMA20/50 trend, 14-bar simple ATR, 20-bar range, conditional breakout/retest suggestions, SL, TP1/TP2, cost-inclusive sizing, snapshot expiry, and transfer to planner. These rules are unvalidated and require manual trigger confirmation. Saved plans retain the original levels and thesis; refreshing replaces unsaved suggestions.

Not implemented yet: in-app current web search/news ingestion, autonomous AI, backtesting, exchange execution, funding estimates, liquidation modeling, cloud journal sync or background alerts. No trading keys are requested or stored. Plus is used manually in ChatGPT, not as an embedded API.

Calculator: exposure = risk budget / (stop distance / entry + round-trip cost fraction); margin = exposure / leverage. This estimates a stop fill at the specified price. Costs are user estimates. $2 risk is provisional, not a user-approved limit. $10 Jupiter minimum is collateral, not loss. Venue lot sizes are not enforced.

Local journal data is confined to the current browser/origin. Export before switching devices or clearing browser data. No sample prices or headlines are substituted when feeds fail.

Run `python -m http.server 4173 --directory dist` to preview.

## Deploy on Vercel

Import this GitHub repository into Vercel. Use the repository root, Framework Preset **Other**, output directory **dist**. `vercel.json` runs `node analysis.test.cjs` before deployment. No environment variables or API keys are needed. This is a static, responsive web app; there is no server or account login in the Vercel version.

Open the production HTTPS URL on your phone. Android Chrome: menu → Add to Home screen. iPhone Safari: Share → Add to Home Screen. The app needs internet for live data; it does not monitor or execute trades while closed. Home-screen installation options vary by browser.

The GitHub/Vercel source excludes Sites hosting identity, credentials, archives, and journal exports. Journal data stays in the browser and does not sync between phone, desktop, or the original Sites domain. Export records before switching origins; do not clear browser storage without a backup.
