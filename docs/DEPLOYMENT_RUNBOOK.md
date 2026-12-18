# Phase 1 Deployment Runbook

This runbook covers deploying the CYFRA Phase 1 public website (`apps/web`) and lead API (`services/api`) to staging or production **after** founder approval of pending decisions in `docs/DECISIONS.md`.

## 1. Pre-Deployment Prerequisites
1. Confirm domain ownership, TLS certificates, and CDN/WAF configuration (Cloudflare).
2. Provision managed PostgreSQL (`cyfra_public` database) with TLS required and encrypted automated backups.
3. Configure OIDC identity provider for admin users (`sales`, `security_admin`) with mandatory MFA (`amr` claim).
4. Configure approved transactional email relay (SPF, DKIM, DMARC verified) or keep `MAIL_MODE=sandbox` in staging.
5. Store all secrets in a managed secret store (never commit `.env`).

## 2. Database Migration
```bash
cd services/api
export DATABASE_URL="postgresql+asyncpg://<user>:<password>@<host>:5432/cyfra_public"
alembic upgrade head
```

## 3. Container Build & Verification
Dockerfiles are provided at:
- `infra/docker/api.Dockerfile` (non-root `cyfra` user, port `8000`)
- `infra/docker/web.Dockerfile` (non-root `nextjs` user, Next.js standalone output, port `3000`)
- `infra/docker-compose.yml` (local Postgres 16 + Mailpit + API + Web)

## 4. Production Environment Checklist
- `APP_ENV=production` (disables `DEV_ADMIN_BYPASS_TOKEN` in `services/api/app/security.py`)
- `REQUIRE_MFA=true`
- `CORS_ALLOWED_ORIGINS=https://cyfra.abarjun.online,https://shield.cyfra.abarjun.online`
- `NEXT_PUBLIC_SITE_URL=https://cyfra.abarjun.online`
- `NEXT_PUBLIC_API_BASE_URL=https://api.cyfra.abarjun.online/api/v1`

## 5. Post-Deploy Smoke Tests & Rollback
1. Verify `GET /api/v1/health` returns `200 {"status": "ok"}`.
2. Verify `GET /robots.txt` and `GET /sitemap.xml` return only Phase 1 launch routes and disallow `/admin/`.
3. Verify `GET /api/v1/admin/leads` without Bearer token returns `401`.
4. Submit one test lead in staging and verify receipt + sandbox mail output.
5. Rollback: redeploy prior immutable container image tag and, if schema-incompatible, restore pre-migration PostgreSQL snapshot.
