# PaperPit UI guide analysis

Reviewed all 21 PNGs in UIUX SS.zip and all 12 PNGs in CurrentUI.zip on 2026-10-30. Guide filenames below use `Screenshot 2026-10-30 {id}.png`. Reference artwork is not shipped.

| ID | Screen / problem | Principle and decision |
|---|---|---|
|115116|Generic search placeholder|Examples help discovery; retain explicit labels. No unnecessary search added.|
|115151|Same search illustration, different crop|Duplicate principle, counted as a separate reviewed file.|
|115221|Photo confirmation jargon|Natural, specific verbs. Trading confirmations must still explicitly say paper entry. No photo upload added.|
|115252|Purple destructive action|Separate danger, neutral and primary actions; profit/loss needs sign and text too. Color psychology is not universal evidence.|
|115308|Heading says button padding, illustration shows password validation|Use comfortable tap targets and inline actionable errors. Keep the actual 12-character provider rule, not the example's invented requirements.|
|115312|Single verification-code field versus separate digits|Use input affordances appropriate to data; keep one accessible paste/autofill-friendly code input rather than six focus stops.|
|115316|Pure black/white versus softer surfaces|Use established navy and theme surfaces, while checking contrast. This is not a ban on high-contrast text.|
|115321|Over-saturated dark buttons|Quiet surfaces, existing amber primary actions, restrained teal brand accents.|
|115325|Spinner versus skeleton|Reserve content geometry; skeleton only while loading, explicit retry on failure. Never invent prices.|
|115330|Long form versus steps and progress|Four-screen introduction with dots; existing mandatory risk review remains a separate deliberate step.|
|115334|Long country dropdown versus searchable list|Useful for large option sets, unnecessary for three coins. Keep simple visible choices.|
|115337|Two choices hidden in dropdown|Keep Long/Short visible in Trade, never Home.|
|115341|Onboarding without skip|Skip remains accessible; Escape does not opt out permanently.|
|115346|Nested radii identical|Smaller interior radii and coherent spacing rather than arbitrary nested tiles.|
|115351|Single versus multiple choice|Preserve native single-choice controls and checkbox opt-out semantics.|
|115355|Empty date/phone field versus format hints|Use correct input modes, units and labels. Avoid masks that break financial decimals or code paste.|
|115359|Yes/No versus Submit/Cancel|Specific action verbs, especially risk confirmation and retry.|
|115404|Competing primary buttons|One dominant action per group, secondary learning/navigation actions.|
|115409|Push-to-click subscription copy|Reject pressure/FOMO for trading. Describe learning benefits without urgency.|
|115419|Uniform gaps versus related groups|Small label-to-input gaps, larger group/action gaps via shared tokens.|
|115423|Heading emphasized over earnings|Money and signed changes are readable first; chart remains subordinate and truthful.|

## Synthesis

Layout/hierarchy: five major Home items; compact market selector; consistent alignment. Typography/data: tabular prices, legible chart labels, labels before abbreviations. Color: theme tokens, semantic loss/gain independent of logo palette. Cards/navigation: reuse four primary destinations and existing Settings drill-downs. States: reserved skeletons, explicit no-history states, stale chips and retry. Motion: subtle or none; reduced-motion supported. Accessibility: native dialogs/details, 44px actions, keyboard navigation, visible focus, text/signs alongside color. Copy: plain bilingual descriptions, progressive disclosure without hiding safety.

## Conflicts / assumptions

The guide is advice, not a replacement specification. No new photo uploads, country picker, search, trading urgency or invented gains. Single verification input favors paste/autofill. Password rules come from configuration. Gold actions remain despite purple examples. Exact SVGs in the task override the much larger outlined SVG exports in PaperPit.zip. Numeric leverage examples omit costs and use margin exposure; liquidation occurs at insufficient maintenance margin, not necessarily zero. Current screenshots precede the latest HP relocation; v4 explicitly moves HP into training progress. All original reference images were readable; 115308 has a heading/example mismatch, and 115151 duplicates 115116.
