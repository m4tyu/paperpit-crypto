# PaperPit: Trading Academy

Current UI release: v0.4.1. See [v4 release and QA](docs/PAPERPIT_V4_RELEASE.md), [guide analysis](docs/UI_GUIDE_ANALYSIS.md), and [UI audit](docs/UI_AUDIT.md). Infrastructure names remain unchanged.

# PaperPit Academy

The current account-required application, navigation, cloud model and verification notes are documented in [ACCOUNT-REQUIRED-V3.md](ACCOUNT-REQUIRED-V3.md). That document supersedes earlier interface behavior.

Run `npm run build` for regression checks and the browser bundle.

PaperPit address: https://paperpit.vercel.app/ (same Vercel project; the original https://bantay-crypto.vercel.app/ remains available). Each origin has its own sign-in cookie. Both origins are now trusted by Neon. Google sign-in initialization works on the new address; GitHub still needs its own OAuth application credentials.

See [auth recovery and provider setup](docs/AUTH-RECOVERY.md) for the login changes, verification flow and remaining provider configuration.
