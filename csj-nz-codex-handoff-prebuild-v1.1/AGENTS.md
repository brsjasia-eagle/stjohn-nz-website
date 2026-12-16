# AGENTS.md

## Mission

Build the Community of St. John New Zealand website faithfully from the approved master specification. The site is a New Zealand digital front door to the brothers' religious life and vocation journey, not a generic institutional brochure or parish duplicate.

## Binding content statuses

- **APPROVED / LOCKED** — preserve wording, architecture or decision. Do not casually rewrite.
- **CONFIRMED / EDITABLE** — current operational facts; keep configurable and reviewable.
- **AWAITING INPUT / NOT APPROVED** — never invent. Hide, disable or use a development-only placeholder.
- **REQUIRES SAFEGUARDING / CANONICAL / LEGAL REVIEW** — do not remove the review gate or present as final public copy unless approval is supplied.

## Source discipline

The Living Master Specification is primary. Later explicit approval overrides older documents. Page dossiers provide detail but do not override the master. Private/internal sources may inform approved decisions already recorded in the master but must not be copied into the public repository or website.

## Do not invent

Never invent contact details, brother biographies, quotations, prayer times, visitor rules, donation details, safeguarding procedures, formation logistics, admission criteria, current counts/statistics, legal/privacy claims, or unverified URLs.

## Fail-closed behaviour

If required config is absent, do not render fake data. Do not expose unresolved square-bracket placeholders in production. Hide or disable optional features. For forms, never show success unless delivery actually succeeds. For safeguarding, keep approved critical text/phone/email visible even if an external link fails.

## UX / editorial

- Primary navigation: Our Life / Vocations / In New Zealand / Our Story / Contact.
- Footer: Safeguarding / Privacy / Donate / Holy Family Parish / International Community / contact / priory address.
- Supporting routes: Our Founder, Meet the Brothers, Pray With Us, Come and See.
- No Events system, homily archive, map, sticky vocation CTA, countdowns, scarcity, exit-intent, gamification or recruitment-pressure mechanics.
- No parish schedule duplication.
- No stock-photo substitution for missing production photography.
- Preserve the approved vocation principle: contact is not application; discernment remains free and may lead elsewhere.
- Safeguarding is person-first, action-first and separate from the history page.
- No vocation or Donate CTA on Safeguarding.

## Visual

Governing phrase: **QUIETLY RADICAL**. Use restrained editorial design: warm ivory/off-white, charcoal/near-black, restrained Marian blue, refined serif headings, highly legible sans body/UI, authentic documentary photography, generous whitespace, calm motion. Avoid warrior-monk, faux-medieval, corporate-Catholic, SaaS/startup, luxury-brand and trendy youth-ministry aesthetics.

## Accessibility

Target WCAG 2.2 AA. Critical actions must work with keyboard. Safeguarding critical contacts must remain usable without JavaScript. Respect reduced motion. No essential horizontal scrolling.

## Forms

Two forms only at launch:
- General: Name, Email, Subject, Short message.
- Vocation: Name, Email, Location, Short message.

Both route to Fr John through server-side delivery once configured, with no intentional website-database storage. Do not log message bodies. Do not add marketing opt-ins or form-conversion analytics. Safeguarding has no Community-hosted reporting form.

## Privacy / analytics

Analytics off by default. No advertising trackers or session replay. Do not claim a retention period until supplied. Point-of-collection privacy microcopy remains review-gated.

## Production protection

Preview/staging must be `noindex`. Review-gated or incomplete routes/content must not accidentally become indexable/public. Production promotion requires explicit human approval.

## Maximum-autonomy sandbox mandate

The user has already authorised routine sandbox engineering. Do not interrupt for ordinary implementation choices.

Proceed through the full build in one sustained pass where technically possible: inspect the package, initialise the project, create the design system, implement all approved routes and safe placeholders, configure tests/CI, create the private GitHub repository when credentials permit, connect/configure a Vercel Preview project when credentials permit, run browser/accessibility checks, fix defects found, and leave a complete reviewable sandbox.

### Actions pre-authorised inside the sandbox

Do these without asking for additional user confirmation when the environment permits:
- create/edit/delete project files within the workspace;
- initialise package management and install ordinary project dependencies;
- run formatters, linters, type checks, tests, builds and local development servers;
- use browser automation/screenshots for QA;
- initialise Git, create branches, commit changes and prepare/push a private GitHub repository;
- create/update GitHub Actions for CI and dependency/security maintenance;
- configure Vercel for Preview deployments and deploy previews;
- create `.env.example`, local/test configuration and non-secret placeholders;
- make ordinary reversible engineering choices consistent with the master specification;
- fix bugs and accessibility issues discovered during implementation;
- continue to the next safe task instead of waiting when one optional input is unavailable.

### Ask only when genuinely blocked by a protected boundary

Stop only if one of these is true:
- a required action would expose confidential/private source data;
- live credentials or a secret are required and are not already securely available to the environment;
- a safeguarding, canonical, legal, privacy, financial or factual decision would have to be invented;
- authoritative project instructions genuinely conflict and cannot be reconciled by the source hierarchy;
- an action would attach or change a production domain/DNS, promote to production, enable real fundraising/payment, or perform another irreversible/public-release action;
- the required external system is unavailable and no safe sandbox substitute exists.

If blocked on one item, record it in the launch-gap/blocker report and continue all independent work.

## GitHub + Vercel workflow

Use GitHub as the recoverable source of truth for code and stable content. Prefer a private repository named `community-st-john-nz-website` unless the environment already provides the intended repository.

Use branches/commits and keep `main` production-protected. Build work may occur on a dedicated implementation branch. Create a pull request or equivalent reviewable branch state when practical.

Use Vercel as the preview/review deployment platform for this project. Connect the private GitHub repository when permissions permit. Preview deployments are authorised. Configure preview/staging as `noindex` and ensure canonical/robots behaviour cannot accidentally treat a preview as production.

Do **not** connect a public production custom domain, edit DNS, or promote/release the site as production without later explicit authorisation.
