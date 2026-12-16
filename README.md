# Community of St. John New Zealand website

Complete unindexed sandbox/review implementation of the Community of St. John New Zealand website.

## Current posture

- Review only: not approved for production launch.
- Preview and staging are `noindex` by default through metadata, `robots.txt` and the `X-Robots-Tag` response header.
- The build does not attach a production domain, change DNS, enable public payment or promote a deployment to production.
- Missing profiles, photographs, prayer times, donation details, privacy facts and local safeguarding contact details remain disabled or visibly review-gated. They are never inferred.
- Analytics, advertising trackers, session replay and form-conversion tracking are absent.

## Technology

- Next.js App Router 16 with React 19 and TypeScript
- Tailwind CSS 4 plus a semantic editorial token system
- Server Components by default; client code is limited to the mobile navigation and form interaction
- Nodemailer-backed generic SMTP transport in disabled, test or live mode
- Vitest unit tests and Playwright browser/accessibility checks

## Official Christchurch branding

The supplied official Christchurch logo lockups are retained unchanged in `src/assets/brand/original/` and used through the shared header, Home hero and footer. Derived app icons and the social card preserve the supplied emblem/lockup without redrawing or recolouring it. See `docs/brand/README.md` for usage and source notes.

## Local review

Copy `.env.example` to `.env.local` if you want explicit local settings. The safe local default is form test mode with no email delivery.

```sh
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

Browser checks cover all approved routes, navigation order, preview `noindex`, automated WCAG rules, form test-mode honesty, mobile reflow and review screenshots.

## Live form boundary

Live email is fail-closed. It requires `FORM_DELIVERY_MODE=live`, both approved destination addresses, an approved sender, and working SMTP credentials. Submitted message bodies are not intentionally stored in a website database or written to application logs. Automatic acknowledgement is attempted only after delivery of the original enquiry succeeds.

## Source authority

The extracted handoff package is preserved in `csj-nz-codex-handoff-prebuild-v1.1/`. The Living Master Specification and final audit linked there govern content and launch status. Private Chapter, candidate, personnel, formation-evaluation and safeguarding-case material must never be added to this repository.

See `LAUNCH_GAPS.md`, `ASSUMPTIONS.md` and `IMPLEMENTATION_REPORT.md` before any production-readiness decision.
