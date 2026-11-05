# Startup and market-feed recovery

Live reproduction: Trade showed Feed unavailable for all three coins, empty charts and disabled Long/Short. The chart tutor's error was Failed to fetch. The app requested Kraken directly from the browser for hourly charts, quotes and mission reconciliation.

All these requests now use the same-origin `/api/market` function. The function allows only BTC/ETH/SOL, public OHLC/Ticker endpoints and 1/60-minute candle intervals, with a fixed upstream host and a bounded timeout. No credentials or exchange orders are involved. Charts have a short CDN cache; quotes are uncached and carry the server receipt time. Browser freshness, candle integrity, closed-candle settlement and risk checks are retained. Provider failures return unavailable; no fabricated prices or fabricated fills are introduced.

Startup is now a branded loading indicator followed by an in-page Get Started screen. The action continues to login or a restored account. The old introduction is no longer launched automatically after login. Its content is reused in Explore PaperPit and remains available through Settings → Help. The opening screen appears once per page load; there is no new browser-wide account or progress flag. Existing saved progress and account preferences keep their schema.

Validation: the existing 140 tests plus 6 market/startup regressions pass. Synthetic local browser QA at 360px covered Get Started → login → chart → Long → risk consent → paper open → history check → manual close. Existing sessions return to Get Started on reload and continue to their restored account. Physical mobile keyboard/autofill behavior is not covered by the desktop viewport check.

Production checklist: verify real Kraken candles and bid/ask on the deployed same-origin endpoint; refresh Trade on both app aliases; inspect ongoing missions without changing their original exits. A provider outage or unavailable historical window still cannot be treated as a proven TP/SL result. Background reconciliation remains browser-driven, as before.
