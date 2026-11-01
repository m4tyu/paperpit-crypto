# PaperPit: Trading Academy

Current UI release: v0.4.1. See [v4 release and QA](docs/PAPERPIT_V4_RELEASE.md), [guide analysis](docs/UI_GUIDE_ANALYSIS.md), and [UI audit](docs/UI_AUDIT.md).

Repository: [m4tyu/paperpit-crypto](https://github.com/m4tyu/paperpit-crypto). Renamed from `bantay-crypto` on November 1, 2026; the same repository ID, history and private visibility are retained. Vercel is connected to the renamed repository.

# PaperPit Academy

The current account-required application, navigation, cloud model and verification notes are documented in [ACCOUNT-REQUIRED-V3.md](ACCOUNT-REQUIRED-V3.md). That document supersedes earlier interface behavior.

Run `npm run build` for regression checks and the browser bundle.

Main app address: https://paperpit.vercel.app/#lobby (same Vercel project; the original https://bantay-crypto.vercel.app/ remains available). Each origin has its own sign-in cookie. Both origins are trusted by Neon. Google and GitHub sign-in initialization have been verified on the PaperPit address.

See [auth recovery and provider setup](docs/AUTH-RECOVERY.md) for the login changes, verification flow and remaining provider configuration.
