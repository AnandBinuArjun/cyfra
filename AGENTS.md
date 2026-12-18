# Agent operating contract
- Read all docs before editing; reconcile conflicts by prioritising security, launch scope and explicit user decisions. Record unresolved decisions in docs/DECISIONS.md.
- Inspect existing files; never overwrite working code or secrets. Work in small reviewable commits. Do not claim tests passed unless executed.
- Build phase 1 only by default. Do not provision paid services, publish, send emails to real recipients or scan external targets without approval.
- Never invent customer logos, testimonials, credentials, metrics, certifications or legal status. Label demo data and planned features. No placeholder links in production.
- Use typed interfaces, server validation, accessible components, migrations and least privilege. Never trust client tenant IDs or roles. No secrets in browser bundles.
- For every change: lint, typecheck, unit tests, relevant integration/e2e tests, security checks; report failures and remaining risks. Stop at phase gates for approval.
