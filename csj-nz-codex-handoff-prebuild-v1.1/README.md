# Community of St. John New Zealand Website — Codex Pre-Build Handoff v1.1

**Status:** Prepared for a controlled Codex build. This package does not itself authorise production coding or production launch.

## Authority order

1. Living Master Specification: https://docs.google.com/document/d/1S6kPIQlO620dd-XUEDneMwGV6yCTQbFjWTMXTpDCSmU/edit
2. Explicit later approvals recorded in the master.
3. Approved page dossiers referenced by the master.
4. Final Pre-Codex Audit & Technical Handoff: https://docs.google.com/document/d/12iojr1bMgxsMejOaVb4ZpcAQPLeP3vYyVE8cAC52mWU/edit
5. Earlier strategy/UX documents only where they do not conflict with later decisions.

If sources conflict, do not improvise. Apply the authority order and surface unresolved ambiguity.

## Core build rule

Never invent missing facts. Missing operational, biographical, safeguarding, financial, privacy, formation, contact or asset values must remain disabled, hidden, or clearly development-only until supplied and approved.

## Important exclusions

Do not import or expose private Chapter papers, candidate material, personnel information, formation evaluations, safeguarding cases, private assignments, voting material or other confidential institutional content.

## Package contents

- `AGENTS.md` — binding operating rules.
- `IMPLEMENTATION_PLAN.md` — phased build sequence.
- `TECHNICAL_SPEC.md` — implementation architecture.
- `CONTENT_MANIFEST.md` — route/status inventory.
- `ASSET_MANIFEST.md` — expected photography/assets.
- `LAUNCH_BLOCKERS.md` — build-safe placeholders vs launch blockers.
- `NO_GUESSING_RULES.md` — prohibited invention/fail-closed rules.
- `QA_CHECKLIST.md` — acceptance and launch checks.
- `CODEX_PROMPT.md` — operating prompt for Codex.

The Living Master Specification remains the source of truth; this package is a concise implementation interface to it.

## v1.1 execution posture — maximum sandbox autonomy

The user explicitly authorises Codex to complete the entire sandbox/review build in one sustained task without stopping for minor questions.

Use the available sandbox and connected development systems as fully as permitted. Make conservative, reversible implementation decisions where the specification leaves ordinary engineering details open. Record those decisions rather than asking the user.

Target workflow:
- private GitHub repository: `community-st-john-nz-website`;
- Git branches and pull-request/review workflow;
- Vercel project connected to the GitHub repository;
- Vercel Preview deployments for review;
- preview/staging must be `noindex`;
- do not attach a production custom domain, alter DNS, promote a deployment to production, or otherwise launch publicly without explicit later authorisation.

The user wants a complete sandbox website, not a scaffold or partial Phase 0 result.
