# Beginner-first futures/perps overhaul

## Phase 1 â€” Welcome

Files: `dist/welcome.js`, `dist/app-copy.js`, `dist/tradingRules.config.js`, `dist/beginner-ux.css`, `dist/index.html`, `run-tests.cjs`.

Four mobile intro screens support buttons, progress indicators, skip, and horizontal swipe. The seen flag is a separate browser preference, not a rewrite of the trading record. A pre-existing local save is treated as a returning browser and is not interrupted. Home and Settings can reopen the welcome.

Manual: on a new browser origin the welcome opens; navigate all four slides or skip, reload, and confirm it stays closed. Reopen from Home/Settings. Confirm an existing save retains trades, EXP, HP, studies, and journal.

Assumptions: first-run means this browser/origin, not the whole cloud account. The copy describes leverage as exposure relative to margin, rather than promising a literal loan or a fixed loss multiplier. No model/API charge is added.

## Phase 2 — Per-tab cleanup and centralized copy

Files: `dist/beginner-ux.js`, `dist/beginner-ux.css`, `dist/app-copy.js`, `dist/shell.js`, the existing interface scripts, API error text, `scripts/centralize-copy.cjs`, and the pinned Acorn development dependency. The HTML shell and interface string/template segments live in app-copy; application interpolation and DOM IDs remain intact. Shared engine invariant messages retain their stable internal forms, while user-facing copy can be localized.

Home has a primary walkthrough, one next step and a small Level/HP strip. Secondary Home content, Arena charts/advanced settings, study metrics and old Skill Tree content are expandable. No feature or trade record is deleted. Arena puts preparation before charts; research and higher order types explain level requirements. Five concepts and personal cap controls are present; hard rule enforcement follows in Phase 3.

Manual: inspect Home on a returning save, expand previous content, navigate every tab and use the mobile More menu. Test a fresh browser's welcome, and check that all original controls still have their IDs and handlers. Existing 46 tests and browser console passed after the structural/copy refactor.

Assumptions: the five-item fold limit means five primary information groups, not five individual form labels. Secondary content stays available through deliberate expansion. Original user-authored journal text and immutable historical event records are not translated or rewritten.

## Phase 3 — Futures safety and compatible saves

Files: `dist/tradingRules.config.js`, `dist/training-engine.js`, `dist/risk-review.js`, `dist/beginner-ux.js`, `dist/education-engine.js`, `dist/analysis-engine.js`, the original arena/chart/learning scripts, `lib/cloud-record.cjs`, `src/cloud.js`, `dist/app-copy.js`, `dist/index.html`, and `safety.test.cjs` plus compatibility fixtures/tests.

All new orders pass an engine policy check and an explicit risk consent dialog. Reviews expire and bind the plan plus balance; market quotes have their own shorter expiry. Planned dollar loss includes the chosen round-trip cost. The preview distinguishes planned SL loss, margin, exposure, and an approximate isolated linear liquidation price. USD remains the ledger currency; PHP uses a dated daily reference or a labelled manual rate, and stays unavailable when no valid rate exists. SL must precede the model liquidation boundary with a configured buffer.

Additive migration retains version 3, all historical trades/events, original levels, balance, EXP, HP and studies. It adds `schemaMinor`, completed concepts and preferences. Cloud merges concept progress by union and preferences by timestamp, locks new review metadata and refuses a downgrade of completed concepts. Legacy trades remain under their original rules. A pre-existing trade record grants access without forcing a retrospective prerequisite; the recap is available anytime. Newly created records must carry the new rules version after the deployment cutover.

Manual: finish five concepts on a fresh origin; prepare Long or Short, set SL/TP and risk; verify leverage cap, missing SL, 5% risk block, and review consent. Cancel/reopen a review, then wait beyond quote expiry and confirm rejection. Close a losing paper trade and check the five-minute Level 0 cooldown. Restore a backup or sync another browser and verify progress/settings survive. Unit tests cover these guards, level order unlocks, model liquidation and preserved 100x historical records. Build passes 55 tests plus the analysis suite and syntax checks.

Assumptions: risk warning is strictly above 2%; hard block includes exactly 5%. SL stays required for every level/order, preserving the existing app rule. Levels use 100 EXP starting at Level 0; Level 3 is the highest configured tier at 10x. Prerequisite checks give no extra EXP and wrong answers cause no HP loss. Personal leverage may lower but never raise the level cap. The model uses 0.5% maintenance plus 0.05% closing fee and a 1% distance buffer; it is not an exchange liquidation quote or a liquidation execution simulator. Existing spot-reference candle reconciliation remains unchanged. The form review is not an anti-cheat or broker authorization mechanism.
