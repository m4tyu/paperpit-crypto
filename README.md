# Bantay Academy

MOBA-inspired, beginner-friendly crypto paper-training app. Static HTML/CSS/JavaScript; no real funds or exchange keys.

## Implemented

- Command center: paper balance, EXP, rank, cosmetics, HP recovery countdown, discipline and separate performance metrics.
- Anytime trading. Timing patterns are withheld until 60 verified completed trades across 20 PH dates, with 15 samples in at least two separate 4-hour PH bins. A historical best bin is descriptive, not a prediction.
- BTC/ETH/SOL reference charts and transparent rule-based hourly scenarios using Kraken spot data. Not backtested.
- One open mission at a time, including pending entries and unresolved outcomes. Immutable entry/SL/TP, pre-trade checks, risk sizing and expected HP damage.
- Closed-minute candle tracking: custom limit touch or hourly breakout followed by later holding retest; full-position TP2 exit, SL, entry/exit ordering checks, expiry and pre-entry cancellation.
- Conservative uncertainty for gaps, missing history, or same-minute entry/exit / TP+SL ambiguity. Uncertain results earn no win bonus and are excluded from performance/timing comparisons. Entered uncertain positions can be settled at the original SL as a clearly labeled conservative estimate.
- 100 HP; damage = net loss / balance at entry * 500. Each damage expires 72 hours after its recorded close. Wins do not heal; new missions require sufficient HP for the planned risk. Gap losses may exceed that estimate.
- EXP: +15 for a closed valid plan, +50 for profitable TP, +15 once for review; +10 once per knowledge-check lesson. Replays, cancellations and unfilled expiry award no trading EXP.
- Guided first-mission walkthrough; five lessons, glossary, skill checks and cosmetic crests.
- Real historical replay exercises with future candles hidden until a direction is chosen, separate from live-training balance/EXP/HP.
- Journal event replays and review. Original v0.2 journal retained separately, excluded from new scores.
- Local persistent progress; backup export and conflict-rejecting merge import. Duplicate rewards prevented in the ledger. Web Locks coordinate supported browser tabs.
- Taglish guidance, progressive disclosure, responsive phone layout and home-screen manifest.
- Manual Plus-assisted, source-linked current research prompt; no invented live headlines.

## Not yet connected

Cloud account authentication and storage are **not provisioned**. The owner approved Neon Free with built-in sign-in in Singapore; Vercel requires the owner to accept the Neon marketplace Terms before provisioning can continue. No cloud sync claim is made. The training build is deployed at https://bantay-crypto.vercel.app. User news search inside the app is not connected; research is manual in ChatGPT.

All training data is currently local to each browser/origin. Browser clearing or manual editing can bypass local HP; this is a personal trainer, not server-enforced anti-cheat. Export before switching devices. Local storage failure locks new missions instead of resetting progress.

Checks run while the app is open, every 30 seconds. The public OHLC endpoint supplies at most 720 recent bars. On return, available closed-minute history is reconciled; older missing history becomes uncertain. This is not an always-on background execution service.

Costs are editable round-trip percentage estimates. Funding, liquidation, exchange lot sizes, and partial fills are not modeled. The simulator uses spot references, not venue futures execution quotes. ATR SL/TP values are practice scenarios, not profitability claims.

## Development & deployment

Run `node run-tests.cjs` for deterministic trade-state, EXP, health, backup, timing and analysis checks. Run `python -m http.server 4174 --directory dist` for preview.

Vercel: repository root, Framework Preset **Other**, output **dist**. `vercel.json` runs the tests before deployment. No API keys or dependencies required for the current static version.

Android Chrome / iPhone Safari: open the HTTPS URL, then Add to Home Screen. Internet is needed for current market data. No offline market execution or background monitoring is claimed.


