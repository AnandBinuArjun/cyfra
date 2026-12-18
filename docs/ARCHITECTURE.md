# Architecture
## Boundaries
Public Next.js website serves static/SSR content through CDN/WAF. FastAPI handles lead submission and authenticated APIs. Shield app is separate origin and deployment; PostgreSQL with tenant RLS, encrypted evidence object store, Redis worker queue. Academy uses separately hosted Moodle and isolated disposable labs; no routes to corporate or customer networks. Guard evidence portal is a later independent security boundary.
## Flow
Browser -> Cloudflare -> web/app -> API -> PostgreSQL. API -> queue -> worker -> storage/mail. Identity via OIDC provider; API validates issuer, audience, expiry and membership. Separate production/staging accounts, DB credentials and storage. No shared wildcard session cookies. Use signed short-lived object access after authorisation.
## Decisions
Start with modular monolith, not microservices or Kubernetes. Public site can launch without Redis or Shield infrastructure. Use migrations, OpenAPI, structured logs, health checks, backups and IaC. Document actual hosting region and processors before release.
