# Authentication recovery

The existing Neon integration and account data format are retained. Trading rules and EXP calculations are unchanged.

## Changes

- Read a fresh session after password sign-in and OTP verification, bypassing both the SDK memory cache and proxy session-data cache.
- Missing sessions remain at login with an actionable message. Only an actual unverified account enters verification.
- A failed profile load has a separate Retry screen; it does not request another password or another verification.
- Keep the signup email throughout verification. Six accessible digit fields support full-code paste, numeric keyboards, arrows and backspace. Passwords and verification codes remain in temporary form controls only.
- Proxy cookies are host-only, retaining upstream expiry, Secure, HttpOnly and SameSite attributes. Progress writes still require a real verified server session and use the existing account ID and revision checks.
- Google and GitHub buttons use Neon social sign-in and a fixed same-origin callback. No client secret belongs in browser code.

## Deployment configuration

Neon Auth now trusts both `https://bantay-crypto.vercel.app` and `https://paperpit.vercel.app`. Origin validation remains enabled.

Enable the desired social providers in Neon. GitHub requires an OAuth application client ID/secret; production Google OAuth should use the owner's credentials. Register the callback shown by Neon (the Neon Auth base URL followed by `/callback/github` or `/callback/google`), not the PaperPit landing route. Store provider secrets only in the provider dashboard. The app return route is `/api/auth/callback` on the chosen trusted PaperPit origin.

Provider configuration and a real-account production login must be verified separately. Local mocked OAuth success does not prove the external provider is configured.

Production authorization-init probes: Google returns 200 and a Neon OAuth initialization URL on both app domains. The new domain's initial `INVALID_CALLBACKURL` error was resolved by trusting its exact origin. GitHub returns `PROVIDER_NOT_SUPPORTED` until its credentials are configured. These checks do not create accounts or complete provider login.

## Validation

`npm run build`: 140 passing regression tests, including retained signup email, fresh verified sessions, null session behavior, invalid OTP, resend suppression, duplicate submission, session shapes, provider allowlist, callback origin and cookie security flags.

Browser protocol fixture (synthetic accounts, no email or real OAuth): signup, incorrect code, correct code, refresh persistence, existing password login, missing session, profile failure followed by Retry, Google and GitHub navigation all exercised successfully. Desktop and measured 360px verification layouts inspected with no horizontal overflow. The mobile flow also retained the email across a language switch. Physical iOS/Android keyboard and email autofill checks remain manual.

Manual release checks:

1. At 360px, open signup, verify email is retained, paste a full code into any box, and check no horizontal overflow.
2. Test keyboard arrows/backspace and correcting an existing digit. Switch language after entering an email.
3. Verify a new real account, sign in, refresh, log out and sign in again on each trusted origin.
4. Check expired/incorrect codes and resend without exposing codes or passwords in logs.
5. With providers configured, complete Google and GitHub callbacks and confirm the same account's cloud progress loads.
6. Simulate a temporary profile failure; Retry should restore without resubmitting credentials.

References: https://neon.com/docs/auth/guides/setup-oauth and https://neon.com/docs/auth/guides/configure-domains

## Dashboard configuration follow-up (2026-10-30 PHT)

The existing Neon account was verified and linked to VercelMarketplace. This identity verification does not require Gmail inbox access. Added the exact new PaperPit domain while retaining the original. Found Verify at Sign-up disabled despite the app requiring verified users; enabled it with the Verification code method and confirmed the setting persisted after reload. Google remains on the existing shared keys. No OAuth client secret was created, read or stored in the repository. GitHub requires an owner-created OAuth app; callback: https://ep-damp-star-a1yy7cri.neonauth.ap-southeast-1.aws.neon.tech/neondb/auth/callback/github. Enter its Client ID and Client Secret directly in Neon Auth settings, never chat.
