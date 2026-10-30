# UI audit — v4.1

Baseline: 12 CurrentUI screenshots (121428, 121448, 121459, 121507, 121513, 121519, 121536, 121544, 121608, 121616, 121626, 121636), verified against current vanilla JS / CSS source. No React or component framework is installed. Theme variables exist across CSS layers; v4 consolidates new values in tokens without rewriting trading logic.

|#|Severity|Verified evidence|Planned correction|After QA|
|---|---|---|---|---|
|1|High|Coin `.trend` and market badge use green irrespective of trend|Semantic icon + text + colors|Fixed; see release QA|
|2|High|Tall cards/heading/selector; fixed wide SVG shrinks labels|Compact row and responsive chart geometry|Fixed; see release QA|
|3|High|Long exposure/cap copy, undefined abbreviations|Short margin explanation + details; expand SL/TP labels|Fixed; see release QA|
|4|High|app-copy shell/footer/Help contain old brand|Shared PaperPit brand/footer + bilingual copy|Fixed; see release QA|
|5|Medium|buildHome creates tiles and learning card|Five-item portfolio/watchlist/progress Home|Fixed; see release QA|
|6|Medium|How details summary lacks text-link style|Consistent link disclosure|Fixed; see release QA|
|7|Medium|Header check/dash is habit, not sync|Habit icon with accessible explanatory popup; sync on avatar|Fixed; see release QA|
|8|Medium|paper-note + header chip + portfolio chip|Remove top banner on Home/Learn/Settings; small caption|Fixed; see release QA|
|9|Medium|Two `.progression-note` elements before Learn hero|One compact progress note|Fixed; see release QA|
|10|Medium|`.lesson-node:nth-child(2)` align-self and reduced width|Remove intentional stagger in list|Fixed; see release QA|
|11|Medium|scenarioLock appended before suggestions|Existing deterministic brief first, lock after|Fixed; see release QA|
|12|Medium|Three children in two-column form grid|Full-width coin, paired SL/TP|Fixed; see release QA|
|13|Low|arenaContext holds only paper-note; YOUR LOADOUT eyebrow|Reminder near confirm, remove empty disclosure/eyebrow|Fixed; see release QA|
|14|Low|Settings concatenates count + skills string|Intl.PluralRules-based copy|Fixed; see release QA|
|15|Low|Literal chevron glyphs from several details styles|Shared CSS chevron geometry|Fixed; see release QA|
|16|Low|Mission briefing and planner copy|Plain trade terminology; preserve feature name Live Training Mission|Fixed; see release QA|

## Rebrand inventory and exclusions

User-visible occurrences: dist/app-copy.js (both locale content, legacy translated strings, shell, tutorials, export prompts, footer, Help); dist/index.html (title/auth placeholder/apple title); dist/manifest.webmanifest; src/cloud.js and dist/language-ui.js (fallback labels where present); README and historical project documents; package.json/package-lock.json metadata and brand expectations in tests. Source asset/icon and branding placement are updated separately.

Intentional non-user-copy exclusions: global `Bantay*` module interfaces across scripts/tests; `bantay-account:` cache namespace, `bantay-academy-v3` legacy key and session disclosure keys; `bantay_progress` SQL table; GitHub m4tyu/bantay-crypto; Vercel bantay-crypto project/domain; existing API origins, auth provider integration settings and environment variable names. No keys/credentials renamed or exposed. Namespace and schemaVersion remain to preserve local/cloud identity. Email sender/template branding is provider-dashboard managed and cannot be changed in repository code.

## Risks and QA scope

Existing classic-script load order and preserved hidden DOM IDs are required by trading/profile renderers. Reparent existing HP/rules nodes; do not delete them. Home uses cash E.balance, closed-trade realized P/L, and fresh-only indicative net unrealized P/L. Watchlist reuses Kraken hourly history; no new feed or AI calls. Device Safari/Chrome and installed PWA testing require physical devices and will be listed as manual follow-up if unavailable. Automated source/model tests supplement browser checks; they do not prove physical-device behavior.

## After comparison

16/16 recorded UI issues addressed in code and synthetic browser checks. No removed safety gates. Remaining physical-device/PWA and provider-dashboard checks are explicitly listed in PAPERPIT_V4_RELEASE.md; they are not counted as completed device tests.
