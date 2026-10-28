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

Additive migration retains version 3, all historical trades/events, locked plans, balance, EXP, HP and studies. It adds `schemaMinor`, completed concepts and preferences. Cloud merges concept progress by union and preferences by timestamp, locks new review metadata and refuses a downgrade of completed concepts. Legacy trades remain under their original rules. A pre-existing trade record grants access without forcing a retrospective prerequisite; the recap is available anytime. Newly created records must carry the new rules version after the deployment cutover.

Manual: finish five concepts on a fresh origin; prepare Long or Short, set SL/TP and risk; verify leverage cap, missing SL, 5% risk block, and review consent. Cancel/reopen a review, then wait beyond quote expiry and confirm rejection. Close a losing paper trade and check the five-minute Level 0 cooldown. Restore a backup or sync another browser and verify progress/settings survive. Unit tests cover these guards, level order unlocks, model liquidation and preserved 100x historical records. Build passes 55 tests plus the analysis suite and syntax checks.

Assumptions: risk warning is strictly above 2%; hard block includes exactly 5%. SL stays required for every level/order, preserving the existing app rule. Levels use 100 EXP starting at Level 0; Level 3 is the highest configured tier at 10x. Prerequisite checks give no extra EXP and wrong answers cause no HP loss. Personal leverage may lower but never raise the level cap. The model uses 0.5% maintenance plus 0.05% closing fee and a 1% distance buffer; it is not an exchange liquidation quote or a liquidation execution simulator. Existing spot-reference candle reconciliation remains unchanged. The form review is not an anti-cheat or broker authorization mechanism.

## Phase 4 — Mobile, teaching copy and end-to-end polish

Files: `dist/beginner-ux.css`, `dist/beginner-ux.js`, `dist/risk-review.js`, `dist/app-copy.js`, `dist/welcome.js`, `dist/academy-upgrade.js`, the shared engines and original renderers, `lib/cloud-record.cjs`, `safety.test.cjs`, `dist/index.html`.

The eight-step walkthrough covers paper mode, five concepts, leverage, SL/liquidation and the risk review before the feature tour. Every route has one consistent paper-money reminder. All application copy, welcome content, concept questions, glossary definitions, templates and layout text share `dist/app-copy.js`; immutable historical/user-authored text and internal protocol identities are retained. Visible reward and schedule labels use the shared rules. First-trade concepts link to related existing lessons. Advanced breakout scenarios stay visibly locked until their configured tier rather than silently becoming market orders.

Mobile fixes cover the account/clock layout, readable warnings, modal scrolling, visible focus, 44px tap targets and expandable charts, formula details, old journal and backup controls. Signed-in profiles retain the login email on phones. Settings lead with cloud sign-in; personal risk controls and retained reference material follow. The browser's live copy/rules are protected from being overwritten by CommonJS dependencies in the cloud bundle; a regression test covers the local-preview issue discovered during QA.

Verified manually on fresh isolated localhost origins: first welcome, swipe/buttons, skip + reload persistence, reopening all four slides, five correct checks, wrong-answer explanation, saved concept resume, a 2x/$1 paper plan, required unchecked consent, stale review lock, quote refresh, actual successful paper confirmation and a preserved open position after reload. Tested all eight walkthrough targets, lower personal cap + manual FX persistence, guest account/save labels, all nine routes at 360px with no horizontal overflow, and expanded chart tools. Clean final-candidate console. Unit-controlled clocks verify exact loss cooldown and 72h recovery. The full build now runs 62 tests plus the analysis suite and syntax checks.

Authenticated cross-device POST was not repeated using the user's credentials. Owner/session checks are unchanged; additive cloud validation/merge and historical preference changes have automated coverage. Production smoke verification follows deployment. No production trades, balance resets, account changes, new paid resource or model API were created by QA.

## Defaults and open questions handled

All numeric policies are in `dist/tradingRules.config.js`; text and examples are in `dist/app-copy.js`.

| Decision | Default / handling | Config |
| --- | --- | --- |
| Level 0 leverage | Maximum 3x; slider starts at 1x; only market-reference entry | `LEVEL_RULES[0]`, `leverage.default` |
| Levels 1–2 | Maximum 5x, market + basic limit | `LEVEL_RULES[1]`, `[2]` |
| Higher tier | Level 3, maximum 10x, breakout + retest and funding explanation | `LEVEL_RULES[3]` |
| Stop Loss | Required for every order and level, preserving the existing sizing/ledger invariant | `risk.requireStopAllLevels` documents this invariant; the sizing engine always needs a stop |
| Risk | Warn strictly above 2%; hard block at or above 5%; start at $1 on the existing $200 paper wallet | `risk`, `wallet` |
| Post-loss cooldown | 5 minutes at Level 0; no additional cooldown at higher tiers | `LEVEL_RULES[*].cooldownMinutes` |
| HP | 100 HP; net loss / balance at entry × 500 = damage, capped per loss at 100. Remaining HP cannot be negative. Each loss damage expires exactly after 72h; wins never heal HP | `health` |
| Research | Locked through Level 1; optional at Level 2 onward | `LEVEL_RULES[*].research` |
| Funding | Hidden in the beginner planner; explanation at Level 3. No live funding feed or funding execution model | `LEVEL_RULES[*].funding` |
| Progression | Zero-based levels, 100 EXP per tier, top rule tier currently 3. Stored EXP/rewards are unchanged | `progression`, `rewards` |
| Five concepts | Exactly five checks before a first new trade, no EXP bonus/HP penalty. Existing trade histories can recap without a retrospective lock | `concepts`, `progression.conceptReward` |
| First liquidation lesson | One compact concept card + one question; roughly a minute, self-paced; related lesson link | `app-copy.js` concept content |
| Practice-only toggle | No extra toggle: the entire app remains simulated; there is no real execution mode to switch into | Global paper reminder / existing execution model |
| Liquidation | Approximate isolated linear model: 0.5% maintenance + 0.05% closing fee; SL precedes estimate with 1% of entry-to-liquidation distance as buffer. 1x Long has no positive model price; this is not a safety guarantee | `liquidation` |
| Review/quotes | Read without pressure, refresh when ready; market review quote valid for 30s, engine guard 35s (network allowance), full plan review 120s. Refresh clears consent; changed plans/balance require a new review | `execution` |
| Costs/expiry | User-chosen round-trip cost defaults to 0.2%; default pending expiry 4h, maximum 24h. One open mission | `execution` |
| PHP | USD ledger; daily Frankfurter reference no more than 7 days old, labelled source/date; optional labelled manual rate; USD-only when unavailable | `fx`, `preferences.phpRate` |
| Availability/timing | Trade anytime, Asia/Manila display. Timing suggestions need 60 closed trades across 20 PH dates, with 15 trades in each of at least 2 four-hour bins | `timing` |
| Welcome | Seen per browser/origin; separate preference key; existing browser saves are treated as returning visits | `uxStorageKey`, `welcome.js` |
| Existing saves | Keep version 3, append minor schema fields. Preserve trades, balance, EXP, HP, studies and user reflections. Legacy open trades are not re-sized. Cloud preferences use newest timestamp; concept completions merge by union | `version`, `legacyCutoverAt`, migration / cloud record module |
| Five-item fold | Five primary information groups rather than five individual field labels; secondary material remains expandable | beginner layout |

Resolved wording conflicts: leverage is contract exposure relative to margin, not necessarily a literal cash loan; a leveraged price move's effect depends on margin/size/stop/costs. Planned SL loss and liquidation estimates are not guarantees. The old Level 1 label starts at Level 0 now, without subtracting EXP. Historic above-cap plans remain intact; new plans use the current level/personal cap. The $10 risk previously discussed would reach the new 5% hard block on a $200 balance.

Model references: [OKX forced-liquidation FAQ](https://www.okx.com/en-gb/help/forced-liquidation-faq), [Frankfurter daily FX documentation](https://frankfurter.dev/). No exchange-accurate liquidation execution, real order routing or automatic paid AI was added; those are outside this UX task. The existing rule-based visual tutor and manual ChatGPT workflow remain available.

Production follow-up: the simplified player strip keeps its existing renderer bindings; the expandable Home details now explicitly show the current simulated balance and total EXP, so these original values remain accessible. Production deploy succeeded; guest progress was retained on reload.
