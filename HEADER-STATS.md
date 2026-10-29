# Shared header stats

The header uses the existing paper ledger and progression selectors. No saved-state shape changes, new service or migration are required.

## Definitions and assumptions

- Currency is USD. Paper balance is starting cash plus realized net results; it excludes unrealized P/L. PHP in the risk preview is a supplementary conversion, not the account currency.
- The optional wallet panel estimates available cash by subtracting filled open-position margin. Queued plans reserve no margin. This estimate does not change the planner's risk capital or execution rules.
- Unrealized P/L uses the existing indicative formula. Missing/stale prices or uncertain execution show unavailable instead of a fabricated number.
- Rank thresholds preserve the former Rookie/Scout/Strategist rules. Current supported practice levels end at 3, so Rookie remains the current rank; no new rank names or thresholds were invented.
- The maximum practice tier shows a full bar and its real total EXP, with no fictitious next unlock.
- Header nodes remain mounted across routes. Arena previously moved the header into collapsed context; the shared header now remains above Arena. This adds header height above the chart while preserving the chart-first order inside Arena.
- Mobile keeps title, account, clock, balance and level. Walkthrough and the full timezone are available in account details. Name/email expand on tap.
- When the user drags the trade bubble beside the header, the header reserves side space. This does not reposition the bubble.

## Changed files

Model/UI: `dist/header-model.js`, `dist/header-ui.js`, `dist/header-ui.css`.
Integration: `dist/index.html`, `dist/academy.js`, `dist/arena.js`, `dist/arena-layout.js`, `dist/bubble-drag.js`, `src/cloud.js`.
Rules/copy/selectors: `dist/tradingRules.config.js`, `dist/app-copy.js`, `dist/training-engine.js`.
Verification: `header.test.cjs`, `run-tests.cjs`, this document.

## Verification

`npm run build` passes 105 tests, analysis checks, script syntax checks and the cloud build. Added tests cover formatting, wallet accounting, unavailable quotes, actual TP settlement, progression, configured unlocks, guest/signed/error account states, actual component updates without remounting, old saves and the existing cloud retry action.

Local browser QA covered ten routes at 360px, 768px and 1440px (30 combinations): one shared stats group, visible header, no horizontal overflow. Local synthetic paper trade close updated the header in 328ms ($200 to $200.26); a subsequent review advanced Level 0 to Level 1 and matched the training profile. Wallet, level and account disclosures were opened. A dragged bubble retained its exact bounds across tab changes and left header controls clear at 360px. No production trade was modified.

Signed-in cloud states and retry wiring are component-tested. An authenticated production save/retry was not performed using user credentials. Physical iOS Safari and Android Chrome were not available for device QA.

## Manual checklist

- At 360px, 768px and desktop, switch all tabs: one header, Fake money visible, no overflow or overlapping controls.
- Open/close wallet and level panels by tap and keyboard; Escape closes; read full accessible labels and +/- P/L.
- Open the account avatar: verify name/email, timezone, walkthrough, settings and guest browser-only status. For an already signed-in account with a sync failure, retry and confirm cloud status changes.
- Open a paper trade: realized balance stays unchanged; filled margin and estimated available update. Close manually or let TP/SL settle: cash updates within one second and margin releases.
- Earn enough lesson/review EXP to level up; compare header and training profile. Verify unlock text against config.
- Load an existing save with no new header fields: balances and progress remain intact.
- Drag the bubble beside the header, switch tabs, scroll and refresh: header remains usable and bubble retains its saved position. Recheck landscape, keyboard open, iOS Safari and Android Chrome.
- Turn on reduced motion: no EXP transition. Toggle Tagalog/English and verify labels/dialog content.
