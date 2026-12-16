# Sandbox implementation report

## Delivered

- Full mobile-first editorial design system and shared site shell
- Exact primary navigation and required footer routes
- Thirteen approved routes: Home, Our Life, Vocations, In New Zealand, Our Story, Contact, Our Founder, Safeguarding, Meet the Brothers, Pray With Us, Come and See, Donate and Privacy
- Approved narrative order for Home, Vocations, Our Life and In New Zealand
- Review-gated handling for sensitive history, safeguarding, privacy and financial content
- Separate general and vocation forms with exact field models, server validation, accessible errors, honeypot/timing checks, disabled/test/live transport modes and no intentional website database
- Direct non-JavaScript safeguarding phone/email/link actions
- Environment-aware metadata, Open Graph card, sitemap, `robots.txt`, structured organisation data and layered Preview `noindex`
- Accessible 404 and error states, skip link, focus treatments, reduced motion and reflow-safe layouts
- Automated unit, route, accessibility, navigation, form-honesty and screenshot checks
- GitHub Actions CI and monthly dependency/security maintenance configuration
- Official supplied Christchurch horizontal and vertical logo lockups integrated across the header, Home hero and footer with context-appropriate grey/white variants, preserved clear space and responsive image delivery
- Official-emblem favicon/app icons and a 1200 × 630 social card using the unchanged supplied artwork

## Content-status behaviour

Approved text is rendered. Confirmed changeable facts are centralised. Missing operational facts remain omitted, disabled or explicitly described as unresolved only in the unindexed review build. Review-gated routes cannot become indexable merely by changing the global preview flag.

## QA record

Completed on 10 August 2026 in the sandbox:

- Typecheck: passed
- ESLint with zero warnings: passed
- Unit tests: 5 passed
- Production build: passed; 19 application/metadata routes generated
- Browser checks: 19 passed across desktop and mobile Chromium; 1 desktop-only inapplicable mobile-overflow case skipped as designed
- Route integrity: all 13 approved public routes returned successfully with exactly one H1
- Automated accessibility: no serious or critical axe violations on Home, Contact or Safeguarding in desktop/mobile Chromium
- Keyboard smoke test: mobile menu and vocation FAQ accordion passed
- Official-logo checks: grey horizontal, white vertical and white horizontal lockups rendered successfully on their intended light/dark surfaces at desktop and mobile sizes
- Metadata checks: official-brand social image dimensions and app-icon links passed
- Safeguarding action checks: direct 111, NOPS phone and NOPS email actions passed
- Form test mode: server validation passed and explicitly reported that no email was sent
- Mobile reflow: Home, Vocations and Safeguarding passed with no horizontal overflow
- Screenshots: refreshed desktop/mobile Home and Safeguarding evidence saved in `artifacts/screenshots/`
- Dependency audit: 0 production vulnerabilities reported
- Placeholder/tracker guard: no unresolved bracket placeholders or tracking libraries found

The original typographic Open Graph card was replaced during the official-brand pass. The current 1200 × 630 card is a deterministic composition using the unchanged supplied Christchurch horizontal logo, approved site wording, palette and typography. It contains no people, invented photography or unapproved factual content.

## Consolidated Fr John two-email delta — 11 August 2026

One consolidated Fr John delta covering both of his emails was implemented against `codex/complete-sandbox-build`. Earlier Fr John/Vocations/Meet the Brothers delta packages were superseded and were not executed separately.

### Files changed

- `src/config/site.ts`
- `src/config/site.test.ts`
- `src/app/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/vocations/page.tsx`
- `src/app/vocations/come-and-see/page.tsx`
- `src/app/in-new-zealand/page.tsx`
- `src/app/in-new-zealand/meet-the-brothers/page.tsx`
- `src/components/enquiry-form.tsx`
- `src/app/globals.css`
- `tests/e2e/site.spec.ts`
- `artifacts/screenshots/home-desktop-chromium.png`
- `artifacts/screenshots/home-mobile-chromium.png`
- `artifacts/screenshots/vocations-desktop-chromium.png`
- `artifacts/screenshots/vocations-mobile-chromium.png`
- `artifacts/screenshots/meet-the-brothers-desktop-chromium.png`
- `artifacts/screenshots/meet-the-brothers-mobile-chromium.png`
- `IMPLEMENTATION_REPORT.md`
- `LAUNCH_GAPS.md`

### Content and configuration

- Centralised the confirmed public identity `Fr John de Pontac`, role `Vocation Director` and vocation email `fr.john@holyfamily.nz` in the typed content configuration.
- Refined first contact as an informal, non-application conversation: normally in person near Christchurch and online elsewhere in New Zealand or Oceania.
- Added the approved encounter-led discernment process, explicit outside spiritual accompaniment and the complete updated vocation FAQ while preserving the existing accessible accordion.
- Refined Come and See around ordinary prayer, Eucharist and adoration, fraternity, study, mission, conversation and responsibilities; retained the protected opening and by-arrangement model; described approximately one structured retreat each year only as a current intention with no date or registration system.
- Presented formation as whole-person, enduring formation rather than a fixed timetable; retained Brother First exactly and kept ordination distinct and only for those called.
- Preserved Formed for Mission at Home exactly and added only the approved contextual sentence. Added safe online-enquiry and missionary-openness wording for Oceania without making any future-house claim.
- Confirmed that vocation and general forms continue to divert safeguarding concerns to the unchanged NOPS, Police, Vianney and SOS architecture. Fr John is not presented as a safeguarding reporting contact.
- Added the approved 405-word first-person Fr John profile only to the Meet the Brothers sandbox proof view. It retains a stable accessible future-photo placeholder and no stock or generated portrait. No separate Fr John pull quotation was used because the approved profile and wider vocation page already contain the freedom, fraternity and adoration themes; this avoids repetition and quotation sprawl.
- Kept the confirmed phone number, current internal age policy, unverified prayer times, detailed working formation timetable, unresolved future-Oceania-house wording and raw source-email wording absent from public output and client-visible data.

### Regression QA

- TypeScript typecheck: passed.
- ESLint with zero warnings: passed.
- Unit tests: 7 passed across 2 files.
- Preview/test production build: passed; 21 static application/metadata pages generated and all 13 approved public routes retained.
- Browser suite: 23 passed across desktop and mobile Chromium; the desktop-only inapplicable mobile-overflow case skipped as designed.
- Route integrity/noindex: all 13 public routes returned successfully with one H1 and an `X-Robots-Tag` containing `noindex`.
- Accessibility: no serious or critical axe violations on Home, Vocations, Come and See, Meet the Brothers, Contact or Safeguarding in desktop and mobile Chromium.
- Keyboard: mobile navigation, first CTA order, vocation FAQ and vocation-form field order passed.
- Form test mode: validation passed and explicitly confirmed that no email was sent; field models remained exactly Name/Email/Location/Short message and Name/Email/Subject/Short message.
- Mobile reflow: Home, Vocations, Come and See, Meet the Brothers and Safeguarding passed without horizontal overflow.
- Content safety: the profile rendered only on Meet the Brothers; protected Brother First, Come and See and Formed for Mission at Home copy remained intact; prohibited/internal/unresolved values were absent from rendered and built output.
- Placeholder/tracker guard: passed; no stale Fr John placeholders or tracking libraries were found.
- Screenshots: Home refreshed and new Vocations and Meet the Brothers desktop/mobile review evidence added.
- Dependency audit: cached/offline production audit reported 0 vulnerabilities. The live advisory refresh was attempted but the local npm TLS chain rejected the registry certificate, so no unsafe certificate bypass was used.

## Sitewide editorial, visual and Fr John reconciliation — 29 August 2026

This idempotent pass began from the verified deployed-review baseline `6662d1296ada3e39ad99b4f25edb4b5fe7b307ae`. Local `HEAD` and `origin/codex/complete-sandbox-build` matched exactly after a safe fetch. Work was isolated on `codex/sitewide-editorial-visual-reconciliation`; the pre-existing untracked duplicate screenshot was preserved and excluded.

### Exact files changed

- `src/app/page.tsx`
- `src/app/vocations/page.tsx`
- `src/app/in-new-zealand/page.tsx`
- `src/app/in-new-zealand/meet-the-brothers/page.tsx`
- `src/app/in-new-zealand/pray-with-us/page.tsx`
- `src/app/our-story/page.tsx`
- `src/app/our-story/our-founder/page.tsx`
- `src/app/donate/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/globals.css`
- `src/components/editorial.tsx`
- `src/components/enquiry-form.tsx`
- `src/config/site.ts`
- `src/lib/metadata.ts`
- `tests/e2e/site.spec.ts`
- `artifacts/screenshots/home-desktop-chromium.png`
- `artifacts/screenshots/home-mobile-chromium.png`
- `artifacts/screenshots/vocations-desktop-chromium.png`
- `artifacts/screenshots/vocations-mobile-chromium.png`
- `artifacts/screenshots/meet-the-brothers-desktop-chromium.png`
- `artifacts/screenshots/meet-the-brothers-mobile-chromium.png`
- `artifacts/screenshots/safeguarding-desktop-chromium.png`
- `artifacts/screenshots/safeguarding-mobile-chromium.png`
- `IMPLEMENTATION_REPORT.md`
- `LAUNCH_GAPS.md`

### Reconciliation completed

- Replaced the Home identity sentence with the approved clarification: “We are a Catholic religious community of brothers. Some are ordained as priests; others are not. Together we live a life of prayer, fraternity, study and mission in New Zealand.” The site description was reconciled without changing the formal public brand.
- Preserved the approved Home architecture, history-before-invitation order, reform statement, Our Life architecture, Brother First, Come and See opening, Formed for Mission at Home, safeguarding hierarchy, form models and release boundary.
- Consolidated Vocations into one clean journey. `Pray / Pay attention / Meet the life` now explains discernment principles; `What happens if I contact you?` contains the single practical seven-step sequence from simple enquiry through possible later formal formation. The overlapping `How discernment may unfold` timeline and mechanically repetitive FAQ items were removed without losing unique pastoral content.
- Confirmed that the earlier consolidated two-email Fr John implementation was already present: Fr John de Pontac, Vocation Director, vocation email, informal first contact, Christchurch in-person/elsewhere online beginning, contact-not-application, outside spiritual accompaniment, free discernment, ordinary-life Come and See, annual intention without a fixed date, high-level enduring formation, New Zealand rootedness, Oceania openness, the first-person profile only on Meet the Brothers and a separate safeguarding route.
- The later Fr John change implemented in this pass is the approved Home brother/ordination clarification. Existing approved Our Life improvements were retained. No complete Fr John Home draft or Vocations/process material was copied onto Our Life.
- No final approved Johannine-prayer reconciliation was found, so it remains a pending editorial candidate rather than invented copy. November, exact Philippines/Rome/Angelicum formation details, automatic-priesthood implications and future-Oceania-house wording remain intentionally unimplemented. Fr John’s profile remains proof-gated; no separate quotation was added.
- Repaired heading wrapping systemically: balancing is now limited to short display headings; longer editorial headings use wider measures and `pretty` wrapping; extra-long heroes, cards, breadcrumbs, buttons and 320–430 px layouts have dedicated responsive treatment. No arbitrary line-break markup was added. The QA pass also corrected a low-contrast contact-panel combination and the overly narrow Home Three Wisdom cards.
- Moved sandbox implementation explanations out of intended public prose and into the established review-status component on In New Zealand, Meet the Brothers, Pray With Us, Our Story, Our Founder, Privacy and Donate. Genuine review blockers remain visible.
- Corrected form wording so Preview/test mode states that validation sends no email while separately describing intended production handling. The exact general and vocation field models and fail-closed transport remain unchanged.
- Replaced the unrelated generic social-image alt with the neutral `Community of St. John New Zealand`; page titles and descriptions remain contextual. No private values were added to metadata, structured data or client-visible configuration.
- No photography was installed. The repository contains only the four official logo sources, app icons and the approved deterministic Open Graph card; the asset manifest marks every documentary-photo candidate as awaiting a final approved asset/selection.

### Photography still required if approved and available

- Home: community/religious-life hero; prayer; fraternity/rhythm; Saint John/Scripture; study; mission; optional final Fr John/vocation bridge.
- Our Life: prayer/adoration; fraternity/common meal; vows/detail; study; Scripture/Saint John; community group; mission; daily-rhythm detail; optional final vocation bridge.
- In New Zealand: Christchurch context; Stella Maris Priory; community/group; mission/parish; university/young adults; prayer.
- Meet the Brothers: Fr John, Fr Sean Mary and Fr Michael Therese portraits; wider community/group image.
- Pray With Us: one documentary prayer/adoration/Lauds image.
- Contact: optional restrained priory/entrance image.
- Our Story: only safe historical/context/current-Community imagery if approved, never beside abuse/victim material. Our Founder and Safeguarding require no filler image.

### QA record

- TypeScript typecheck: passed.
- ESLint: passed with zero warnings.
- Unit/integration tests: 7 passed across 2 files.
- Preview/test production build: passed; 21 static application/metadata pages generated with all 13 approved routes.
- Full Playwright suite: 28 tests accounted for across desktop and mobile Chromium — 26 passed and 2 project-inapplicable checks skipped as designed; no failures.
- Route/H1/noindex: all 13 routes returned successfully with exactly one H1 and Preview `noindex`; `nofollow`/`noarchive` protection remained layered for deployment verification.
- Accessibility: no serious or critical axe violations on Home, Our Life, Vocations, Come and See, Meet the Brothers, Our Story, Contact or Safeguarding.
- Keyboard/ARIA: mobile navigation, CTA order, FAQ accordion and form field order passed.
- Forms: general and vocation test-mode validation passed; both explicitly confirmed that no email was sent.
- Reflow/typography: all 13 routes passed at 1440, 1280, 1024, 768, 430, 390 and 320 px — 91 route/viewport checks and screenshots, with no horizontal overflow or clipped heading, button or breadcrumb.
- Visual review: seven complete route contact sheets plus refreshed full-page Home, Vocations, Meet the Brothers and Safeguarding evidence were inspected; no invented imagery was introduced.
- Content safety: prohibited phone, age, fixed-November, fixed formation-itinerary, future-house and candidate-screening content remained absent from rendered public output. Protected copy remained intact and the full Fr John profile remained only on Meet the Brothers.
- Analytics/payment/email: analytics stayed off, Donate stayed disabled, and test mode did not invoke live email delivery.
- Dependencies: the production dependency tree resolved cleanly. Cached/offline `npm audit --omit=dev --audit-level=high` reported 0 vulnerabilities. The live advisory request was retried but the local npm TLS chain again rejected the registry certificate; no unsafe certificate bypass was used.

## Fr John human editorial review reconciliation — 8 September 2026

This content-lock preparation pass began from `149c08ad5f053f061c50e9eda29e99c9e363ed8b` on `codex/sitewide-editorial-visual-reconciliation`. After a safe fetch, local `HEAD` and the remote branch matched exactly. The pre-existing untracked `artifacts/screenshots/home-desktop-chromium copy.png` was preserved and excluded from the work.

### Exact files changed

- `src/config/site.ts`
- `src/config/site.test.ts`
- `src/app/in-new-zealand/page.tsx`
- `src/app/in-new-zealand/meet-the-brothers/page.tsx`
- `src/app/our-story/page.tsx`
- `src/app/safeguarding/page.tsx`
- `src/app/globals.css`
- `tests/e2e/site.spec.ts`
- `artifacts/screenshots/meet-the-brothers-desktop-chromium.png`
- `artifacts/screenshots/meet-the-brothers-mobile-chromium.png`
- `artifacts/screenshots/safeguarding-desktop-chromium.png`
- `artifacts/screenshots/safeguarding-mobile-chromium.png`
- `IMPLEMENTATION_REPORT.md`
- `LAUNCH_GAPS.md`

### Resolved by this pass

- Replaced the earlier Fr John profile in the unindexed Preview with the supplied human-reviewed six-paragraph first-person text. The presentation now identifies him as `Prior · Assistant Parish Priest`, adds the approved Favourite Scripture quotation `If you knew the gift of God...` with citation `John 4:10`, and removes the superseded Bordeaux/elevation/Blessed Mother material.
- Preserved the operational vocation identity separately: `Fr John de Pontac`, `Vocation Director` and `fr.john@holyfamily.nz` remain on Vocations. The personal profile does not over-emphasise an administrative role, and no biography is duplicated onto Vocations.
- Updated the In New Zealand bridge to describe a fraternity of brothers, some ordained and others not, and to present Fr John through his approved personal roles while retaining the explicit production review gate.
- Strengthened Our Story's opening acknowledgment, stated plainly that the founder committed serious sexual and spiritual abuse, acknowledged abuse by other members and systemic weaknesses, added a direct acknowledgment of victims' suffering and lasting harm, recognised the courage and cost of victims speaking up, and added the 2025 Constitutions-renewal milestone. Public-facing implementation commentary was removed; safeguarding/ecclesiastical/legal review status remains visibly separated.
- Reconciled Safeguarding routing so NOPS is described precisely as a national Catholic reporting route for sexual abuse or misconduct involving clergy or religious, alongside direct Police access. Other safeguarding matters and non-sexual complaints now point to the appropriate diocesan/civil process in principle. Because no current approved diocesan destination exists in the repository, no URL or contact was invented; the omission is explicitly review-gated.
- Kept local Christchurch support generic until a verified name, title and contact are approved. SOS Abuse remains clearly additional and does not displace Police, NOPS or another competent process. No Community-first gate or reporting form was introduced.
- Updated route metadata descriptions only where the reconciled content made the old descriptions inaccurate: Meet the Brothers and Safeguarding. No private or review-gated information entered metadata or client-visible configuration.
- Confirmed cross-page continuity: the brother/ordination clarification, Brother First, vocation journey, Come and See boundary, enduring formation wording, New Zealand rootedness, Oceania openness, separate safeguarding route, fail-closed forms and Preview noindex controls remain intact.
- No new photography was installed. Existing approved logo and generated social assets remain unchanged; profile and documentary photo gaps remain explicitly tracked.

### Still human-gated

- Fr John's revised profile and Favourite Scripture remain Preview-only pending his final personal proof and final editorial approval.
- Fr John's portrait still requires an approved file, rights/consent confirmation, crop and alt-text decision.
- Fr Sean Mary and Fr Michael Therese still require interviews, edited copy, personal proof and approved portraits before their profiles can be enabled.
- The exact local Christchurch safeguarding support person's public name, title and contact remain omitted pending verification and approval.
- The exact diocesan safeguarding and non-sexual-complaint destination remains omitted pending safeguarding/ecclesiastical verification.
- Final safeguarding, founder/history, legal and editorial approval remain required. No November date, exact formation itinerary, prayer times, future-Oceania-house claim, private phone, public age range or candidate-screening detail was introduced.

### QA record

- TypeScript typecheck: passed.
- ESLint: passed with zero warnings.
- Unit/integration tests: 7 passed across 2 files.
- Correctly configured Preview/test production build: passed; 21 static application/metadata pages generated with all 13 approved routes.
- Full Playwright suite: 28 tests accounted for across desktop and mobile Chromium — 26 passed and 2 project-inapplicable checks skipped as designed; no failures.
- Routes/H1/noindex: all 13 routes returned successfully with exactly one H1 and Preview noindex protection.
- Accessibility: no serious or critical axe violations on Home, Our Life, Vocations, Come and See, Meet the Brothers, Our Story, Contact or Safeguarding.
- Keyboard/ARIA: mobile navigation, CTA order, FAQ accordion and form field order passed.
- Forms: both field models and test-mode validation passed and explicitly confirmed that no email was sent.
- Reflow/typography: all 13 routes passed at 1440, 1280, 1024, 768, 430, 390 and 320 px — 91 route/viewport checks, with no horizontal overflow or clipped heading, button or breadcrumb.
- Visual review: the refreshed Meet the Brothers and Safeguarding desktop/mobile reference captures and the 320 px Our Story/Safeguarding matrix captures were inspected; the longer revised profile remains readable and responsive.
- Content safety: superseded profile wording and the over-broad NOPS claim were absent; prohibited phone, age, fixed-November, exact formation-itinerary, prayer-time, future-house and candidate-screening content remained absent from source and built output.
- Analytics/payment/email: analytics stayed off, Donate stayed disabled, and test mode did not invoke live email delivery.

## Delivery record

- Private GitHub repository created and verified: `https://github.com/holyfamilynz/community-st-john-nz-website`
- Completed implementation pushed to `codex/complete-sandbox-build` at commit `dd5db55`
- Official-brand and visual-refinement pass pushed to `codex/complete-sandbox-build` at commit `4c59508`
- Vercel project `project-e7x5h` created and connected to the private GitHub repository.
- A working Vercel Preview was verified at `https://project-e7x5h-exqdsozx7-holyfamilynzs-projects.vercel.app` before the final report-only commit.
- Preview-only environment safeguards are configured: `PREVIEW_NOINDEX=true`, `FORM_DELIVERY_MODE=test` and `ANALYTICS_ENABLED=false`.
- Live Preview checks passed for Home, Our Life, Vocations, Safeguarding and Contact. Each returned the expected H1, the sandbox banner and `robots` metadata of `noindex, nofollow`; the HTTP response also returned `X-Robots-Tag: noindex, nofollow, noarchive`.
- The Contact form reported review mode and confirmed that validation sends no email. Vercel Web Analytics and Speed Insights remain disabled.
- The reserved `production-disabled` branch and Vercel's “Only build pre-production” rule prevent ordinary work on `codex/complete-sandbox-build` from becoming a Production deployment. Automatic production-domain assignment is disabled.
- The Vercel production hostname returned `404 DEPLOYMENT_NOT_FOUND`; no Production deployment, custom domain, DNS change or production promotion was made.

## Release boundary

No production domain, DNS record, public payment workflow or production promotion is part of this implementation.

## Photographic audit and editorial simplification — 11–12 September 2026

Starting commit `0ad23199c01cabd030e7248c7d7fb756b194564b` exactly matched the supplied READY Vercel Preview and remote reconciliation branch. Work is on `codex/photo-curation-content-pruning` in the verified private repository. User originals and the untracked duplicate screenshot are preserved.

Read all 13 routes and governing sources, then compressed repeated public prose while protecting Brother First, the Home identity clarification, free/local/online discernment, whole-person formation, qualified NZ/Oceania context, safeguarding honesty and Fr John's unchanged personal testimony. Full report and word counts: `docs/EDITORIAL_PHOTO_PASS.md`.

Visually inspected 114 source photos, grouped seven near-duplicate pairs and prepared four private WebP candidates. **No new photo was published:** public-use/consent and local identity/location evidence are missing. `docs/IMAGE_MANIFEST.md` records the shortlist, proposed crops/alt/placement, review requirements and deliberately empty slots. The photographic integration is not represented as complete.

TypeScript, zero-warning ESLint, seven unit tests, Preview production build, existing 26-pass/two-skip Playwright suite, all 13 routes at seven widths, all-route axe checks, keyboard/mobile-menu/FAQ/form test-mode checks and original-file hashes passed. Existing logos and all release safeguards remain unchanged. No production merge/promotion, domains/DNS, live email, analytics or payments changed.

## Approved photographic integration — 12 September 2026

Following the initial editorial-only Preview at commit `69a054c`, the user approved the shortlisted photographs (“Approve everything for me”). Four optimised WebP derivatives now appear in ten placements: Home 3, Our Life 4, Vocations 1, Come and See 2. All captions identify the wider Community. No name, Christchurch location or local assignment is inferred. The original 114 images remain intact and excluded from deployment.

Next/Image static imports reserve image dimensions, use responsive sizes and preserve the complete composition. The Home hero is eager/high priority; all other photographs are lazy. A tablet card-width issue on Come and See was corrected without changing the established typography. The complete browser suite passes; the detailed matrix, performance, manifest and remaining gaps are recorded in `docs/EDITORIAL_PHOTO_PASS.md` and `docs/IMAGE_MANIFEST.md`.

This supersedes the initial selected-photo publication gate above. It does not remove personal proof, factual/specialist review or the Preview-only boundary. Production, DNS, analytics, donations and live email remain untouched.
