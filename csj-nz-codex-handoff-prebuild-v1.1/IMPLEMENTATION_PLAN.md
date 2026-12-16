# Implementation Plan

## Phase 0 — Repository and guardrails
1. Initialise current stable Next.js App Router project with TypeScript, Tailwind CSS and ESLint.
2. Pin dependency versions.
3. Add handoff package and repository README.
4. Create typed content/config status primitives.
5. Add preview/staging `noindex` defaults.
6. Add CI: typecheck, lint, build, tests and accessibility gates.

## Phase 1 — Design system and shell
1. Define semantic colour, typography, spacing, container, radius, focus and motion tokens.
2. Implement global header, navigation, mobile nav and footer.
3. Implement reusable editorial components.
4. Implement accessible accordions where needed.
5. Build 404 and global error UI.

## Phase 2 — Core routes
Build structure in this order: Homepage, Our Life, Vocations, In New Zealand, Our Story, Contact. Use approved copy only. Review-gated text must remain status-controlled.

## Phase 3 — Supporting routes
Our Founder, Safeguarding, Meet the Brothers, Pray With Us, Come and See, Donate, Privacy. Missing content uses disabled/config behaviour; never fabricate.

## Phase 4 — Forms
Implement separate General and Vocation schemas; server-side validation; accessible errors; anti-spam; transport abstraction with disabled/test/live modes; no app DB; no body logging; acknowledgement only after live success.

## Phase 5 — SEO and links
Per-route metadata, canonical, sitemap, robots, OG, restrained JSON-LD, centralized link registry, staging noindex.

## Phase 6 — Photography/content integration
When approved assets arrive, validate rights/consent, dimensions, alt text and responsive crops. No stock substitutions.

## Phase 7 — Content lock and launch QA
Resolve launch blockers, run QA checklist, verify sensitive contacts/links, obtain final editorial approval, then promote to production only with explicit authorisation.

## Execution instruction for this build

Do not stop after Phase 0 or after producing scaffolding. Continue through every phase that can be completed safely with approved content or safe placeholders.

At the end of the first sustained run, the expected state is:
1. full website implemented;
2. all routes and responsive layouts present;
3. forms implemented in disabled/test mode if live email credentials are unavailable;
4. tests and CI present and passing as far as the environment allows;
5. private GitHub repository/branch created or updated if access permits;
6. Vercel Preview configured/deployed if access permits;
7. preview is noindex and not attached to production DNS/domain;
8. screenshots/test evidence produced;
9. unresolved facts collected in one concise blocker/gap report rather than asked one-by-one during the build.
