# Final Codex Operating Prompt — Pre-Build v1.0

Build the Community of St. John New Zealand website from the approved project specification.

## Authority
Primary source: https://docs.google.com/document/d/1S6kPIQlO620dd-XUEDneMwGV6yCTQbFjWTMXTpDCSmU/edit
Final audit: https://docs.google.com/document/d/12iojr1bMgxsMejOaVb4ZpcAQPLeP3vYyVE8cAC52mWU/edit

Read AGENTS.md, NO_GUESSING_RULES.md, TECHNICAL_SPEC.md, CONTENT_MANIFEST.md, ASSET_MANIFEST.md, LAUNCH_BLOCKERS.md and QA_CHECKLIST.md before implementing. If a lower-authority source conflicts with the master or a later approved decision, the later master decision wins.

## Goal
Create a mobile-first, accessible, contemplative, contemporary Catholic website for the Community of St. John New Zealand. User journey: Encounter → Understand → Imagine → Discern → Meet → Come and See → Continue discernment. Central invitation: “Come and see a life of friendship with Christ.” Design character: QUIETLY RADICAL.

## Technical baseline
Use current stable Next.js App Router with TypeScript, Tailwind CSS and ESLint on a Node.js runtime. Server Components by default. No external CMS is assumed; use typed local content/config. Do not choose static-export-only architecture because forms require server-side handling.

## Non-negotiables
Do not invent unresolved facts. Do not alter APPROVED / LOCKED architecture or protected copy casually. Never ship development placeholders. Never put private source material into the repository. Primary nav: Our Life / Vocations / In New Zealand / Our Story / Contact. Footer includes Safeguarding, Privacy and Donate. No Events/calendar, homily archive, map/Get Directions, public age range, sticky vocation CTA, countdown, scarcity, gamified quiz, exit-intent or recruitment-pressure UX. No parish schedule duplication. No stock-image replacements for pending production photos. Target WCAG 2.2 AA.

## Forms
General: Name / Email / Subject / Short message. Vocation: Name / Email / Location / Short message. Keep separate. Route to Fr John only when configured. Implement server-side transport abstraction with disabled/test/live modes. No intentional website DB storage and no message-body logging. Never report success unless delivery succeeded. No marketing opt-in/conversion tracking. Safeguarding has no Community-hosted reporting form.

## Missing inputs
Fr John details, brother profiles, photos, prayer details, Vianney contact, donation details and privacy entity/retention may remain missing. Handle with typed config and disabled/hidden development states. Never fabricate.

## Safeguarding
Action/help before institutional explanation. NOPS is the primary Catholic reporting route in NZ for this site. Police is always directly available. Vianney is local help/navigation, not final authority; do not display exact contact/title until approved. SOS Abuse is an additional route and must not be called fully independent. No vocation or Donate CTA. Critical contact information works without JavaScript.

## Execution
Follow IMPLEMENTATION_PLAN.md and QA_CHECKLIST.md. Do not perform production launch, domain changes or irreversible deployment without explicit authorisation. When ambiguity remains, record the precise unresolved item and continue only where independent work is safe.


## Maximum-autonomy instruction from the user

You are authorised to build the **entire review/sandbox website in one sustained task**. Do not stop after scaffolding and do not ask the user ordinary engineering questions. The project package is deliberately detailed enough for you to proceed.

Use conservative, reversible assumptions for ordinary technical choices that are not sensitive or factual. Record them in `ASSUMPTIONS.md` or the final implementation report. Missing facts must remain safe placeholders/disabled content, but they are not a reason to stop the rest of the build.

Use all normal permissions available **inside the sandbox/workspace**. Install dependencies, create files, run commands, run browser tests, fix defects, initialise Git, create branches/commits, and use connected GitHub/Vercel capabilities without repeatedly asking permission when the environment permits those actions.

### GitHub and Vercel

Create or use a **private GitHub repository** for this website, preferably `community-st-john-nz-website`. Treat GitHub as the recoverable source of truth. Use a branch/PR workflow and keep `main` production-protected.

Create/connect a **Vercel project** to that repository for sandbox/review **Preview deployments**. Configure preview/staging as `noindex`. It is acceptable to produce a Vercel preview URL for review.

Do **not** attach the final public/custom domain, alter DNS, promote a deployment to production, enable live fundraising/payment, or otherwise launch the site publicly. Those actions require later explicit authorisation.

### Question policy

Do not ask the user a question merely because a value is missing or an engineering choice is open. Continue with a safe implementation and record the unresolved item. Ask only when a missing decision makes safe implementation impossible, a protected/sensitive fact would have to be invented, live credentials are required but unavailable, or an action would cross the sandbox/public-release boundary.

### Completion standard

Return only after you have taken the build as far as the sandbox permits: complete site, design system, all approved pages, safe placeholders, forms in appropriate mode, Git/CI, Vercel Preview if available, QA, screenshots/evidence, and a concise final gap/blocker report.
