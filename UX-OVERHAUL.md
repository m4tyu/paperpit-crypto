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
