# Decisions and open questions

## Recorded Phase 1 Decisions
| ID | Decision | Owner | Date | Rationale | Alternatives |
|---|---|---|---|---|---|
| DEC-001 | Monorepo layout (`apps/web`, `packages/ui`, `services/api`, `infra`) | Architecture | 2026-12-18 | Matches `README.md` and `ARCHITECTURE.md` modular monolith while keeping `apps/shield` and `services/worker` out of Phase 1 runtime. | Separate repos per service (higher overhead in Phase 1). |
| DEC-002 | Use `assets/cyfra-original.jpeg` with `mix-blend-multiply` on `#FFFFFF` and light `#F5F7FA` footer | Design | 2026-12-18 | Preserves the supplied logo without redrawing or distortion (`BRAND_GUIDELINES.md`) while avoiding a textured grey box or dark-background mismatch until official transparent/monochrome vectors are supplied. | Dark navy footer (would require a monochrome/light logo variant not yet approved). |
| DEC-003 | Map top-level `Solutions` nav item to Phase 1 Guard/Shield capabilities instead of unpublished `/solutions/*` routes | Product / UX | 2026-12-18 | Satisfies `WEBSITE_SITEMAP.md` navigation labels while honouring "Hide unpublished routes from navigation and sitemap" and avoiding broken/placeholder links. | Omit `Solutions` from header or create stub pages (rejected per no-placeholder rule). |
| DEC-004 | FastAPI lead service with PostgreSQL Alembic migrations + SQLite local dev/test fallback | Engineering | 2026-12-18 | Enables full automated API, RBAC, MFA, rate-limit, and idempotency testing locally without Docker/Postgres running, while keeping PostgreSQL migrations (`0001_phase1_leads`) ready for staging/prod. | Require Docker Postgres locally (blocked in environments without Docker daemon). |
| DEC-005 | Local file/Mailpit mail sandbox (`MAIL_MODE=sandbox`) for Phase 1 acknowledgements | Security / DevSecOps | 2026-12-18 | Prevents accidental external emails prior to domain, SPF/DKIM/DMARC, and vendor approval. | Wire live SMTP/SES immediately (prohibited before founder approval). |
| DEC-006 | Upgrade Next.js from `15.1.6` to `^15.5.0` | Security | 2026-12-18 | Remediates `CVE-2025-66478` flagged during dependency audit. | Pin `15.1.6` (unacceptable known critical/high CVE). |
| DEC-007 | Separate `apps/shield` Next.js origin + PostgreSQL RLS migration `0002` | Architecture / Security | 2026-12-18 | Isolates Shield tenant workspace from public marketing site; enforces `FORCE ROW LEVEL SECURITY` and composite tenant FKs (`org_id, id`). | Combine Shield into `apps/web` (rejected per `ARCHITECTURE.md` boundary rules). |
| DEC-008 | Restrict Shield scan targets to verified domains with private/metadata IP blocking (`app/ssrf.py`) | Security | 2026-12-18 | Prevents SSRF and DNS rebinding against loopback, RFC1918, link-local, and cloud metadata IPs (`169.254.169.254`). | Allow arbitrary hostnames/IPs (prohibited by `THREAT_MODEL.md`). |
| DEC-009 | Primary domain set to `cyfra.abarjun.online` (`api.cyfra.abarjun.online`, `shield.cyfra.abarjun.online`) | Founder | 2026-12-18 | Explicit founder domain selection for initial release (`SITE_URL`, CSP, CORS, and `security@cyfra.abarjun.online`). DNS, TLS, and SPF/DKIM/DMARC records still require provisioning. | Hold at localhost-only defaults. |

## Pending Founder Approvals (Required Before Production Launch)
- Legal entity name, registration details, and grievance officer contact (`legal/privacy`, `legal/terms`, footer).
- Official domain ownership (`cyfra.*`), DNS, and SPF/DKIM/DMARC records.
- Official vector logo (`.svg`), horizontal lockup, transparent/monochrome variants, and simplified favicon (`BRAND_GUIDELINES.md`).
- Hosting region (India region recommended for DPDP alignment), cloud vendor, managed PostgreSQL, and email provider contracts.
- OIDC identity provider configuration (`OIDC_ISSUER`, `OIDC_AUDIENCE`, `OIDC_JWKS_URL`) for `/admin/leads`.
- Guard pricing, service delivery capacity, Academy pilot dates/fees/refund policy, and Shield design-partner terms.
- Official brand colour hex verification against final vector guidelines (currently using proposed `#B51235`, `#1755B8`, `#091426`).
