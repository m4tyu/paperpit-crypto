# PaperPit: Trading Academy

An interactive learning workspace for cryptocurrency futures concepts, risk management, and simulated paper trading — built so beginners can practice decision-making without real capital.

**Live App:** https://paperpit.vercel.app/#lobby

> **Educational Simulator Only:** PaperPit uses simulated funds and market-reference snapshots for learning. It does not execute real-money trades or provide financial advice.

## Key Features

- **Structured Lessons & Progression:** Interactive futures and risk-management modules with quiz retries, EXP, and account-scoped progress.
- **Paper-Trading Arena:** Simulated positions, manual close, sizing checks, and explicit rules validation without real capital.
- **Cloud Sync & Auth:** Account-based progress persistence via Neon PostgreSQL and Neon Auth with optimistic updates and revision checks.
- **Same-Origin Market Feed:** Bounded Vercel API proxy (`/api/market`) with stale-quote rejection.
- **Automated Verification:** Regression suites covering trading math, cloud transitions, auth proxies, routing, language parity, and browser scripts.

## Tech Stack

- **Frontend:** Plain HTML, CSS, and JavaScript (`dist/` served directly on Vercel, with `src/cloud.js` bundled into `dist/cloud.bundle.js` via `esbuild`).
- **Backend / API:** Node.js 24 serverless functions on Vercel (`api/`, `lib/`).
- **Database & Auth:** Neon PostgreSQL (`@neondatabase/serverless`) and Neon Auth (`@neondatabase/auth`).
- **Validation & Tooling:** `zod`, `acorn`, Node.js test runner (`node:test`).

## Project Structure

```text
api/        Vercel serverless routes (auth, cloud-status, market, progress)
dist/       Static frontend source files served by Vercel (do not delete)
docs/       Release notes, architecture, auth recovery, and UI audit records
lib/        Shared server helpers (auth flow/proxy, cloud record, market proxy)
scripts/    Build, local dev server, brand assets, and DB helper scripts
src/        Bundled client source (cloud sync and auth UI)
tests/      Regression test suites and trade-math fixture
```

## Local Development & Verification

```bash
npm ci
npm test      # Runs all unit/integration test suites and JS syntax checks
npm run build # Generates brand assets, runs tests, and bundles dist/cloud.bundle.js
npm run dev   # Local dev server (requires .env.local with Neon configuration)
```

## Documentation

- [Current account-required model (v3)](docs/ACCOUNT-REQUIRED-V3.md)
- [v4 UI release & QA](docs/PAPERPIT_V4_RELEASE.md)
- [Auth recovery & provider setup](docs/AUTH-RECOVERY.md)
- [UI guide analysis](docs/UI_GUIDE_ANALYSIS.md) & [UI audit](docs/UI_AUDIT.md)
- [Startup & market proxy notes](docs/STARTUP-AND-MARKET.md)

## Repository History

Renamed from `bantay-crypto` to `paperpit-crypto` on November 1, 2026; repository ID and history are preserved. Both `https://paperpit.vercel.app/` and `https://bantay-crypto.vercel.app/` are trusted origins with separate origin cookies.

## License

MIT — see [LICENSE](LICENSE).
