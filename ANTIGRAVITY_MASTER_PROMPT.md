# CYFRA — Antigravity master implementation prompt
Act as a senior enterprise product designer, full-stack engineer, security architect and QA lead. Build CYFRA, an India-first cybersecurity company with Guard (services), Academy (education) and Shield (compliance SaaS). Read README.md, AGENTS.md and every docs/*.md before coding. Use assets/cyfra-original.jpeg as the supplied brand reference; preserve it. Do not invent corporate facts. The docs are requirements, not proof of implemented features.

## Design mandate
Create a bespoke white-first enterprise site inspired by the clarity of CrowdStrike, Cloudflare, Vanta and Chatwoot, without copying assets or layouts. Crimson #B51235, blue #1755B8, navy #091426, white #FFFFFF, surface #F5F7FA. Manrope headings, Inter body. Editorial typography, 12-column layout, restrained motion, custom geometric illustrations, professional mega menu, accessible mobile navigation. No neon hacker imagery, generic gradients, excessive cards, fake trust badges or nonfunctional CTAs.

## Execution order
1. Inspect repository and docs; report conflicts, assumptions, missing credentials/assets and existing functionality. Produce an implementation plan and route/component inventory. Do not overwrite unrelated code.
2. Scaffold Next.js TypeScript web, Tailwind, shared accessible components, FastAPI lead service and PostgreSQL migrations where needed. Pin dependencies; provide .env.example, local Docker setup and CI. Keep Shield and LMS out of phase 1 runtime.
3. Implement all launch routes from WEBSITE_SITEMAP.md with approved or clearly reviewable copy, original logo, responsive navigation, metadata and footer. Build Guard packages, Academy waitlist, Shield early access and trust/disclosure pages. Hide unavailable routes; no fake testimonials, certifications, client logos or metrics.
4. Implement real lead forms, server validation, rate limiting, privacy acknowledgement, separate optional marketing consent, idempotency and restricted MFA-protected lead inbox. Use local mail sandbox; do not send real emails or deploy without approval. If provider credentials missing, document setup and fail safely.
5. Add unit/integration/e2e tests, accessibility and security checks. Verify responsive layouts at 320, 375, 768, 1024, 1440 and 2560px; keyboard and screen reader flows; broken links, metadata, form error states and performance. Fix failures rather than suppressing them.
6. Prepare deployment runbook, architecture decisions, threat model updates and release checklist. Report exact commands run, results, remaining blockers and changed files. Stop for founder approval at phase 1 gate.

## Subsequent phases (only after explicit approval)
Phase 2: approved CMS, readiness questionnaires, Academy hosted LMS and enrolment. Build Shield auth and tenancy first; enforce RLS and composite tenant keys, then assets, controls, evidence quarantine, tasks, risks, reports and audit. Add domain verification and restricted scanner only after threat review; never scan arbitrary targets. Phase 3: private beta, billing sandbox, independent pen test and remediation. Phase 4: partner view and limited integrations. Do not build full SIEM, agents, AI assistant, custom ERP or marketplace.

## Definition of done
Working code, not just mockups; no placeholder production routes, no fabricated claims, no hardcoded secrets, no client-only authorisation. All required tests executed and documented, failures disclosed. WCAG 2.2 AA target, performance budgets, privacy and security review. Do not claim production readiness until release gates actually pass. Ask for approval before paid provisioning, public deployment, real email, payments or external testing.

Begin by reading the repository and producing the phase 1 implementation plan, then implement phase 1 in reviewable increments. Maintain docs/DECISIONS.md and a progress log. Stop at the release gate.
