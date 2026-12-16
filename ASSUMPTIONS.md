# Reversible implementation assumptions

These are ordinary engineering choices made for the controlled sandbox build. They do not resolve factual, financial, canonical, safeguarding, legal, privacy or editorial questions.

1. **Runtime:** Next.js 16.3.0 on a supported Node.js runtime, with exact dependency versions recorded in `package-lock.json`.
2. **Content source:** approved stable copy is local and typed; changeable facts and external links live in `src/config/site.ts` so a future CMS can replace the configuration layer without changing page structure.
3. **Preview posture:** `PREVIEW_NOINDEX` defaults to `true`. Turning it off is treated as a separate production-readiness action.
4. **Forms:** generic SMTP through Nodemailer is the provider-neutral live adapter. Without complete approved live configuration, forms run in explicit test mode locally and fail closed in production builds.
5. **Anti-spam:** an invisible honeypot plus a minimum completion time provides a simple accessible first layer without CAPTCHA or persistent visitor profiling. A production security review may add provider-level rate limiting without collecting more public form fields.
6. **Imagery:** no stock image or generated imitation of the brothers is used. Neutral editorial fields reserve composition and disappear when approved, consented documentary photographs are supplied. The generated social card is typographic only.
7. **Fonts:** privacy-preserving local system font stacks avoid third-party font requests and keep the build independent of remote font downloads.
8. **External links:** only destinations explicitly named in the master specification’s official-source registry are enabled. Links marked for content-lock recheck remain typed as such.
9. **Sensitive pages:** Our Story, Our Founder, Safeguarding, Donate and Privacy carry a route-level indexing lock even if global preview `noindex` is later removed. Releasing them requires a deliberate code/content-status change after competent review.
10. **Browser QA:** Chromium desktop and mobile are automated locally and in CI. Safari and Firefox remain manual content-lock checks because those engines are not guaranteed in every sandbox.
