# PaperPit v4.1 implementation plan

Scope: exact rebrand, shared visual refinement, existing-flow fixes, four-screen introduction and replacement Home. Preserve account-required access, four primary destinations, trade engine, manual close, lesson retry, bubble persistence and all level/risk gates.

## Phase 0 — brand
Files: src/assets/brand, scripts/build.cjs and asset generator, package metadata, index/manifest, app-copy, brand component, docs/tests. Generate raster assets at build from exact SVG; keep infrastructure and cache identifiers. Validate brand grep, manifest, asset dimensions and accessible theme-aware wordmark. Manual: auth/title/icon/footer both themes. Risk: avoid replacing internal module names or external URLs.

## Phase 1 — review
Files: docs/UI_GUIDE_ANALYSIS.md, docs/UI_AUDIT.md, this plan. All 21 guide and 12 app images reviewed. Record evidence and exceptions before product code. Manual: trace each numbered issue to screenshot/code. No product behavior change.

## Phase 2 — shared system
Files: tokens.css, shared UI/brand CSS and helpers, config/copy. Semantic colors, spacing, typography, chevrons, focus, skeleton, sparkline, disclosure. Manual: light/dark, 360px, reduced-motion, keyboard. Risk: CSS specificity in existing layers; scope selectors and retain DOM IDs.

## Phase 3 — flow refinement
Files: arena/layout/chart/beginner/account/header/welcome scripts and scoped CSS/copy. Reuse plan source/handlers; compact chart and balanced form; native disclosure; four-screen intro. Tests: sentiment, plural, onboarding navigation/opt-out math, layout source regressions and existing safety suite. Manual: first-screen chart/Continue, forced SL/risk review, quiz Retry/Next, intro swipe/keys/Escape. No new data calls.

## Phase 4 — Home
Files: home-model.js, account-ui.js, home UI/copy/config/CSS/tests. Five ordered items and below-fold disclosures. Derive cash history and 24h reference from existing data; state honest about missing/stale data. Tests: no/closed/open trades, stale/loading/error, watchlist navigation and slot swap. Manual: 360/412/512/768/desktop, both locales/themes, empty and populated fixtures. Risk: keep required legacy DOM nodes in preserved container.

## Phase 5 — verify and publish
Run full suite/build and isolated synthetic account browser matrix; update audit with evidence. Small phase commits via exact file whitelist, never stage unrelated workspace or secrets. Final summary includes unresolved physical-device checks, provider email branding, unchanged infra and optional features not added. Verify production deployment and title/static assets after final publication.

Decisions: default avatar remains separate diamond; no new brand item in header. Source-of-truth SVGs are the prompt, not archive export. Cash sparkline (not fabricated historical equity), BTC/ETH/SOL hourly Kraken references, fixed existing bubble logic, no extra AI API, no FOMO extras. HP relocation follows this v4 Home specification.
