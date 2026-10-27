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

Neon Free with managed sign-in is provisioned in Singapore. The owner-only progress API uses secure same-origin sessions, email verification, per-user rows and atomic cloud revisions. Saved plans, results and losses cannot be removed or overwritten by a stale snapshot. Sign in under Save & settings using the email of the connected GitHub account; create a new Bantay password, verify email, and sign in on both devices.

Cloud integration, conflict rules, real database compare-and-swap and unauthenticated rejection are tested. A real-user sign-up/sign-in and cross-device browser round trip still need the owner to complete their private account flow. No account or password was created on the owner’s behalf. User news search inside the app is not connected; research is manual in ChatGPT.

Guest progress is local to each browser/origin. When signed in, mutations first reconcile the cloud snapshot and save with a compare-and-swap revision; failed saves retain local data and stop new signed-in missions until resolved. Browser clearing or manual editing can bypass local HP; this is a personal trainer, not server-enforced anti-cheat. Export before switching devices. Local storage failure locks new missions instead of resetting progress.

Checks run while the app is open, every 30 seconds. The public OHLC endpoint supplies at most 720 recent bars. On return, available closed-minute history is reconciled; older missing history becomes uncertain. This is not an always-on background execution service.

Costs are editable round-trip percentage estimates. Funding, liquidation, exchange lot sizes, and partial fills are not modeled. The simulator uses spot references, not venue futures execution quotes. ATR SL/TP values are practice scenarios, not profitability claims.

## Development & deployment

Run `node run-tests.cjs` for deterministic trade-state, EXP, health, backup, timing and analysis checks. Run `npm run dev` for the local API preview after `vercel env pull .env.local --yes`.

Vercel: repository root, Framework Preset **Other**, output **dist**. `vercel.json` runs the tests before deployment. Dependencies are pinned in package-lock.json. Server-only DATABASE_URL, NEON_AUTH_BASE_URL, NEON_AUTH_COOKIE_SECRET and BANTAY_OWNER_EMAIL are configured in Vercel and kept out of the browser bundle. The sign-in client is bundled with esbuild. The auth SDK is pinned at 0.7.0-beta; review upgrades deliberately.

Android Chrome / iPhone Safari: open the HTTPS URL, then Add to Home Screen. Internet is needed for current market data. No offline market execution or background monitoring is claimed.


## Immediate paper entries and visual chart tutor

Enter now uses a freshly fetched Kraken spot bid (Short) or ask (Long), displays recalculated sizing and HP risk, and requires a second confirmation. Quotes older than 10 seconds refresh for review; the engine rejects quotes older than 15 seconds. This is a synthetic reference fill, not a venue execution. The original SL/TP stay fixed. Closed-minute history is reconciled from the opening minute; exit touches in a partially observed entry minute become uncertain instead of receiving assumed TP credit. Tests cover immediate fill, quote expiry, both directions, HP, immutable metadata, and partial-minute ambiguity.

The chart has EMA20/EMA50, support/resistance from the last 20 closed hours, draft risk zones, 30/60/120-hour viewing windows, and candle inspection. Three tutor steps explain the observed values with fixed rules. Last forming candle is faded and excluded from trend confirmation.

AI review is free-first and manual: download the annotated PNG, copy the data-grounded prompt, and attach them in the user's own ChatGPT account. No model/API is called by Bantay and no paid AI service is enabled. The tutor is explicitly rule-based. The snapshot includes source, timeframe and timestamp; the prompt asks the model to avoid invented probabilities, candles and news.

## Beginner academy, mobile navigation and discipline

The user-supplied 17-page Beginner Crypto Trader Guide is paraphrased into six units and 18 recall/quiz lessons. The original PDF is not published. Curriculum corrects overstatements: risk percentages and practice periods are guidelines, stops do not guarantee maximum loss, and paper scores do not establish live readiness.

Study attempts are append-only records in `studyEvents`, merged by stable attempt ID across devices and backups. Legacy snapshots without this field remain valid. A first correct answer earns +10 EXP once per card. Repeats do not farm EXP or accelerate recall strength. Successful due reviews schedule 1, 3, then 7 days; a miss schedules a short review after 10 minutes and leaves earned completion intact. PH study dates are independent of trading activity.

An eight-step walkthrough navigates and highlights the actual app sections. It never submits a paper position. Header and mobile More menu can restart it. Phone layouts use a fixed Home/Learn/Trade/Journal/More dock, larger text and controls, safe-area spacing, and scrollable lesson dialogs.

Discipline averages the latest 20 closed positions (including conservative outcomes): documented plan 20, planned risk at/below 2% of entry balance 25, positive cost allowance 10, recorded review 25, and no observed risk-percent increase following the most recent closed loss before entry 20. No applicable previous loss retains the last 20 points. No closed trades means no score. An enforced plan and saved review are not an independent quality assessment; the score does not infer emotions or forecast profit. Closed-equity drawdown, criterion explanations, recent records, ten do/don't pairs, and unscored readiness reflection are available in the Discipline tab.
