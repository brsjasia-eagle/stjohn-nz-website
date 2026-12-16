# QA Checklist

## Build
- [ ] Typecheck passes
- [ ] ESLint passes
- [ ] Tests pass
- [ ] Production build passes
- [ ] No unresolved production placeholders

## IA / UX
- [ ] Primary nav exact order
- [ ] Footer routes correct
- [ ] Supporting routes correctly linked
- [ ] No Events/calendar or homily archive
- [ ] No map/Get Directions
- [ ] No public age range or recruitment-pressure mechanics

## Accessibility
- [ ] WCAG 2.2 AA target reviewed
- [ ] Skip link and landmarks
- [ ] Keyboard-only navigation
- [ ] Visible focus
- [ ] Accessible mobile nav
- [ ] Form labels/errors
- [ ] Accessible accordions
- [ ] Reduced motion
- [ ] Contrast/reflow/no essential horizontal scroll
- [ ] Automated accessibility scan
- [ ] Screen-reader smoke test

## Forms
- [ ] General fields exact
- [ ] Vocation fields exact
- [ ] Forms separate
- [ ] Server validation
- [ ] Anti-spam works
- [ ] Disabled/test mode never claims live delivery
- [ ] Live success and failure tested
- [ ] Auto-ack only after successful live send
- [ ] No message body in DB/logs/URL/debug
- [ ] Safeguarding diversion microcopy present

## Safeguarding
- [ ] NOPS/Police direct and prominent
- [ ] Critical contacts work without JS
- [ ] Vianney details approved if displayed
- [ ] SOS Abuse not called fully independent
- [ ] No Community abuse-reporting form
- [ ] No vocation/Donate CTA
- [ ] No claim reform complete
- [ ] Contacts rechecked at content lock

## Privacy / network
- [ ] Analytics disabled by default
- [ ] No ad trackers/session replay
- [ ] No vocation-form conversion tracking
- [ ] Privacy notice matches actual implementation
- [ ] Retention wording approved
- [ ] Hosting/processor wording reviewed if required

## SEO / assets / links
- [ ] Titles/descriptions/canonicals
- [ ] Sitemap/robots/OG
- [ ] Preview/staging noindex
- [ ] Review-gated pages cannot accidentally index
- [ ] Approved images only
- [ ] Dimensions/crops/alt/rights/consent
- [ ] Holy Family/International/NOPS/Police/SOS links/details verified

## Device/browser
- [ ] Current Safari mobile
- [ ] Current Chrome mobile
- [ ] Safari desktop
- [ ] Chrome desktop
- [ ] Firefox desktop
- [ ] Large-text/reflow check

## Final content lock
- [ ] Protected copy matches master
- [ ] Sensitive review gates resolved
- [ ] Profiles individually proofed
- [ ] Photography approved
- [ ] Final editorial approval by Fr Michael

## GitHub / Vercel sandbox delivery
- [ ] Repository is private
- [ ] No secrets committed
- [ ] `main` not used as an uncontrolled scratch branch
- [ ] CI configured and run
- [ ] Vercel Preview created if account access permits
- [ ] Preview/staging is noindex
- [ ] Preview does not use/alter production custom domain or DNS
- [ ] Production promotion has not occurred
