# Tagalog / English language preference

The same app now offers Tagalog and English from the header, Settings and welcome dialog. Tagalog retains the existing plain Taglish trading vocabulary. English covers the interface, 18 lessons, quizzes, five prerequisite concepts, risk explanations, chart coach and walkthrough. No translation service or paid API is used. Both content sets live in `dist/app-copy.js`.

The default stays Tagalog. The HTML language and document title follow the selection. Existing routes, lesson IDs, quiz answer positions, numeric rules and ledger identities do not change. User-authored notes and historical trade events retain their original wording.

## Storage and switching

- Browser UX preferences keep `locale: {language, updatedAt}` under the existing UX preference key.
- An optional, independently timestamped `state.locale` field saves the choice with training progress and cloud sync. It does not share the risk-settings timestamp, so changing language cannot replace leverage or FX settings.
- Older version-3 records without this field remain valid. Cloud merge selects the newest valid language preference; the browser’s newer explicit choice wins over an older cloud value. Backups include the field and imports merge it.
- If cloud saving is unavailable, the browser preference remains usable. Settings explains the fallback and lets the user save it again later. Actual signed-in cross-device verification was not performed with the user's credentials; validation and merge have automated coverage.
- Switching reloads the localized content to initialize lesson and tutorial text consistently. Session-only state preserves the practice-plan fields, pending personal-risk settings, chart options, replay exercise, journal drafts, welcome slide and walkthrough step. It never stores sign-in passwords or verification codes. Risk consent is cleared, and confirmation still requires a fresh quote/review.

## Verification

The build passes 70 tests plus the analysis suite and browser-script syntax checks. New coverage checks matching language keys and quiz metadata, unchanged control IDs, language selection/fallback, legacy migration, independent cloud merge, all 18 lesson IDs/answer positions and the language requested by manual AI prompts.

Browser checks verified Tagalog → English → Tagalog through header, welcome and Settings; the welcome stayed on its current slide, and the walkthrough resumed at step 3 in English. Existing $200 balance, 100 HP and 20 EXP were preserved. An unsaved ETH draft retained its SL, TP, dollar risk and exact thesis text. English quizzes and incorrect-answer feedback were verified. All nine English routes fit at 360px with no horizontal overflow; the console stayed clean. Production smoke checks follow deployment.
