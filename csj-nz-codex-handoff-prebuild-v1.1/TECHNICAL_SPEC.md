# Technical Specification

## Runtime
- Current stable Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint
- Node.js runtime
- Not static-export-only because approved forms require server-side handling
- Deployment target for review: Vercel, connected to GitHub. Keep code broadly Node-compatible and avoid unnecessary provider lock-in.

## Rendering and boundaries
Server Components by default; Client Components only when interaction requires them.

```text
src/app        routes, layouts, metadata, errors
src/components reusable UI/editorial components
src/content    stable approved structured copy
src/config     editable facts, contacts, links, feature flags
src/lib        validation, forms, transport, schema/metadata helpers
public/images  approved web-ready assets
```

## Content/config
No external CMS assumed. Use typed local config with `status`, `enabled`, `lastReviewed`, and `sourceNote` where useful. Production must never show unresolved development placeholders.

## Forms
General: name/email/subject/message. Vocation: name/email/location/message. Server validation, accessible errors, anti-spam, delivery abstraction, no intentional DB retention, no message-body logs, no marketing opt-in/tracking. Auto-ack only after successful live delivery.

Conceptual environment variables:
```text
SITE_URL
FORM_DELIVERY_MODE=disabled|test|live
GENERAL_FORM_TO_EMAIL
VOCATION_FORM_TO_EMAIL
FORM_FROM_EMAIL
FORM_REPLY_TO_EMAIL
ANALYTICS_ENABLED=false
PREVIEW_NOINDEX=true
```
Provider-specific mail credentials are added only after provider selection. Public operational facts belong in config, not secrets.

## Privacy
Collect approved fields only. Analytics off by default. No ad trackers/session replay. Security logs must not contain form messages. Point-of-collection notice required. Retention policy unresolved: do not invent.

## Safeguarding
Critical information usable without JS. Mobile opening prioritises title, immediate danger and NOPS. NOPS/Police not subordinated to internal contacts. No Community abuse-reporting form. No vocation/Donate CTA. SOS Abuse not described as fully independent. Vianney details disabled until approved. Quick Exit off unless separately authorised.

## Accessibility
WCAG 2.2 AA target: semantic landmarks/headings, skip link, visible focus, accessible nav/forms/accordions, reduced-motion support, meaningful alt text, adequate contrast, readable measure, no essential horizontal scroll. Automated scan plus keyboard/screen-reader smoke testing.

## SEO
Unique metadata/canonicals, sitemap, robots, OG; WebSite + Organization JSON-LD where accurate; BreadcrumbList where useful; no volatile counts or unapproved contacts; preview/staging noindex; review-gated content protected from accidental indexing.

## Images
Use Next.js image optimisation. Preserve naming. Production images need dimensions, rights/consent and alt/decorative decision. No stock substitutes. Archival images require provenance/rights.

## External links
Central registry with label/url/status/source/lastReviewed. Automated checks where reliable plus manual content-lock check. Critical safeguarding phone/email remains visible independently of link state.

## Errors
Accessible 404/global error. Form delivery failure must be honest. Never expose message body in URL/log/debug. Missing sensitive config fails closed.

## Deployment
- Private GitHub repository, preferably `community-st-john-nz-website`.
- Protected `main`; implementation work on branch/PR.
- GitHub Actions CI: typecheck, lint, tests, production build, accessibility checks, link checks and dependency/security checks.
- Vercel project connected to GitHub for Preview deployments.
- Preview/staging `noindex`; environment-aware canonical/robots guards.
- Vercel Preview deployment is authorised for sandbox review.
- Production custom domain, DNS changes and production promotion are explicitly forbidden until later authorisation.
- Keep rollback/revert path through Git history and Vercel deployment history.
