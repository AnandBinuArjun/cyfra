# Threat model
Assets: leads, identity tokens, customer evidence, risk records, reports, payment events, source code. Actors: anonymous visitor, malicious tenant, compromised admin, external attacker, insider. Boundaries: public edge/API, identity provider, tenant DB, storage, worker, LMS/labs.
| Threat | Mitigation | Verification |
|---|---|---|
| Cross-tenant IDOR | membership + RLS + composite FK | two-tenant negative tests |
| Credential theft | MFA, short sessions, revoke | session tests |
| SSRF via scan | verified targets, DNS/IP checks, egress deny | private IP/rebinding tests |
| Malicious upload | quarantine, scan, no execution | unsafe fixture tests |
| Lead spam | rate limit, bot checks | burst tests |
| Stored XSS in CMS | sanitise and CSP | payload tests |
| Privilege abuse | scoped roles, audit, approvals | role matrix tests |
| Lab escape | isolated network and quotas | network isolation tests |
| Data loss | encrypted backups and restores | restore drill |
Review per feature and release; record residual risks and owners. Do not release unresolved critical/high findings.
