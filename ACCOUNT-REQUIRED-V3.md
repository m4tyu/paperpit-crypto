# PaperPit Academy: account-required v3

This release implements the owner's v3 specification. Authentication precedes training. Neon Auth remains the provider; there are no new paid services.

## Decisions and open questions

1. Existing methods are email/password, email OTP verification and OTP password reset. Signup requires email and password only; the initial display name comes from the email prefix. Google is not configured, so no nonfunctional Google button is shown.
2. The provider and progress endpoint already require verified email. This requirement is retained. The auth screen supports code resend, verification and password recovery.
3. The authenticated progress API reads/writes only the session user's versioned record key. Cloud records are authoritative; local storage holds an isolated account cache and pending updates. Initial records use INSERT ON CONFLICT DO NOTHING. A schemaVersion field identifies the current schema; previous browser records are not imported.
4. Revision compare-and-swap rejects stale writes. Compatible append-only trade updates and unique study event IDs are reconciled; closed history cannot be rewritten or deleted. Conflicting trade histories retain the server version and preserve the local candidate in that account's recovery cache. Preferences use last-write-wins independently per field. Balance/EXP/HP are derived from the accepted ledger, not separately merged counters.
5. Habit score uses the existing Academy.discipline(state).score. It measures recorded process, independently of profit/win rate. No scored history displays a dash rather than an invented score.
6. Main navigation is exactly Trading Ground, Trade, Learn, Settings. Missions, Journal, Skill Tree/Glossary and Replay are Settings subpages with deep links and Back links. Research is an optional collapsed Trading Ground entry. Charts & Tutor remains under the Trade chart.
7. Drag shifts came from bubble-dependent header and content padding/grid changes. These classes and CSS rules are removed. Bubble paint changes only its own translate3d coordinates. Bounds exclude the compact header, safe areas and actual bottom dock. Quiz delay came from awaiting cloud GET/POST before painting feedback. Feedback now paints first; validated local updates are cached immediately, with background sync/retry.
8. Build your foundations opens the next unfinished lesson. How training works is a four-line Home disclosure covering EXP, HP, levels and habits. Full existing transparent rules and HP are preserved in Home > Learn more.
9. Light/dark theme support is added through CSS variables; the existing glossary/tooltips supply the Settings glossary page. Language changes in place with no reload. Before login, language and theme use device/system preferences; after login, account preferences apply.
10. The default avatar is the existing geometric trader icon. profile.avatarId is set to the configured default. No upload, crop or file storage is introduced.

## Phase notes and manual checks

| Phase | Main files | Manual check / assumption |
|---|---|---|
| 1 Auth gate | src/cloud.js, lib/neon-auth.cjs, api/auth.js, dist/index.html | Open any deep link signed out: only auth is visible and app nodes are inert. Verify signup/login/logout/refresh and password visibility. Existing verification is retained. |
| 2 Account-mode cleanup | dist/app-copy.js, header model/UI, tests/docs | Search runtime source and copy for removed modes. Browser-only save prompts and account merge CTAs are removed. |
| 3 Cloud-first state | api/progress.js, lib/cloud-record.cjs, lib/account-model.cjs, training-engine/config | Use two accounts and two browsers; compare balances/events/preferences. Disconnect after login, earn lesson progress, reconnect and retry. Initial records are idempotent. |
| 4 Header | dist/header-ui.js, header-model.js, account-ui.css | Avatar/habit left, paper money/level right. No clock, language, account name/email or sync text. Paper money is USD realized cash, not equity. |
| 5 Bubble | dist/bubble-drag.js, arena-layout.css, mission-ui.js | Record header/content/dock bounds, drag toward header and through Trade, then scroll/tab/refresh. Only bubble coordinates may change. Tap opens Settings/Missions; dragging does not. |
| 6 Preferences | account model/UI, cloud reconcile, language-ui.js | Change theme/language/bubble position and introduction opt-out, then sign into another browser. Preferences are per-account timestamped fields. |
| 7 Settings/nav | dist/account-ui.js, account-ui.css | Open all eight cards in order; only one stays open. Open each subpage, browser Back and explicit Back. Glossary has its own page. Risk settings remain under Account. |
| 8 Home/Learn | account-ui.js, academy-upgrade.js, learning.js, beginner-ux.js | Home order: money, total EXP, record, Learn the market; optional research and full rules below. Answer questions with a slow/offline connection; immediate feedback, disabled choices and Next Lesson must work through 18/18. |
| 9 Introduction | dist/welcome.js, copy, walkthrough config | After account login, introduction appears unless the explicit checkbox is saved. Skip and Proceed both persist the checkbox value. Help reopens it. On 360px the primary Proceed button stacks above Skip to avoid overflow. |
| 10 QA | account/header/API tests and existing rule suites | Run npm run build; then follow the device and account checklist below. |

Implementation commits separate the auth, cleanup, data, header, bubble, preferences, Settings, Home/quiz, introduction and QA changes. Shared integrations depend on the completed release; the branch is published after final regression checks.

## Verification performed

- Full build: 115 passing tests plus analysis fixtures, browser-script syntax and cloud bundle build.
- Added API tests execute the actual progress handler with synthetic sessions/storage: isolated user IDs, idempotent initialization, missing/unverified session rejection, revision conflicts and schema checks.
- Actual cloud-commit tests cover immediate cache persistence and an offline failure/retry without duplicate EXP. Schema tests reject malformed preferences and non-default avatars. Actual header component tests cover existing selectors and stable nodes. Actual quiz-handler test confirms feedback before an unresolved save and under 100ms locally.
- Synthetic browser server deliberately delayed writes by two seconds. Feedback and Next Lesson appeared without waiting; browser click/observation round trip was 123ms. That includes automation overhead and is not a sub-100ms browser measurement.
- Two synthetic accounts in one browser: first account retained 10 EXP; the other started at 0 EXP and $200. Introduction choices remained separate. Logout hid all app routes.
- Thirty route/width combinations at 360, 768 and 1440 pixels: one visible page, one shared header, no horizontal overflow.
- After market loading settled, dragging the bubble produced identical header, Arena, market panel and dock bounding boxes. Bubble bounds stayed identical through scroll and tab change. Tap opened Settings/Missions and hid the bubble there; Back returned to Settings.
- Introduction, Settings accordions, wallet/level controls, first/next lesson, English/Tagalog and theme switching were exercised locally. Real production trades were not modified.

## Remaining limits and manual QA

- Actual Neon email delivery, signup verification, password-reset completion, expired real sessions and two physical devices require the user's own account interaction. Automated tests use synthetic accounts; they do not prove live email delivery. Never share passwords or codes with the agent.
- No physical iOS Safari/Android Chrome devices were available. Check 360px, landscape, browser bar expansion, open keyboard, safe areas, scroll, drag, touch targets and reduced motion on those devices.
- Database access is through the authenticated server endpoint with a session-derived user filter. Separate database RLS policies were not added. The database credential remains server-only.
- Server validation checks schema, revision, locked trade fields, risk policy and accounting math. Newly submitted unversioned trades are always rejected. Market candles/quote provenance and lesson responses still originate from the simulation client; this is not a secure real-money execution engine.
- Account deletion is deferred because a coordinated auth-plus-training-data deletion flow does not exist. No partially destructive deletion button is provided.
- Initial sign-in needs the provider and cloud profile to be reachable. A previously restored session can queue updates through a temporary outage. On a confirmed 401, the auth gate returns while preserving the account cache and current route.
- Final live checklist: signup → verification → introduction → optional walkthrough; login/logout/refresh; wrong password; offline retry; expiry/login return; two accounts on one browser; two browsers syncing trades/preferences; each Settings card, Back and browser Back; optional research; bubble tap/drag/refresh; trading SL/leverage/risk/liquidation/cooldown locks; 18 lessons; both languages and themes; mobile browsers.
