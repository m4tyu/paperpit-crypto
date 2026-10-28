# Beginner-first futures/perps overhaul

## Phase 1 — Welcome

Files: `dist/welcome.js`, `dist/app-copy.js`, `dist/tradingRules.config.js`, `dist/beginner-ux.css`, `dist/index.html`, `run-tests.cjs`.

Four mobile intro screens support buttons, progress indicators, skip, and horizontal swipe. The seen flag is a separate browser preference, not a rewrite of the trading record. A pre-existing local save is treated as a returning browser and is not interrupted. Home and Settings can reopen the welcome.

Manual: on a new browser origin the welcome opens; navigate all four slides or skip, reload, and confirm it stays closed. Reopen from Home/Settings. Confirm an existing save retains trades, EXP, HP, studies, and journal.

Assumptions: first-run means this browser/origin, not the whole cloud account. The copy describes leverage as exposure relative to margin, rather than promising a literal loan or a fixed loss multiplier. No model/API charge is added.
