# Logical PostgreSQL schema
Use UUID PKs, timestamptz, migrations and foreign keys. Public DB separate from Shield DB.
| Table | Core fields |
|---|---|
| leads | id, email, name, organisation, interest, status, privacy_version, created_at |
| marketing_consents | id, lead_id, granted_at, withdrawn_at, source |
| organisations | id, name, status |
| users | id, oidc_subject, email |
| memberships | org_id, user_id, role, status; unique(org_id,user_id) |
| assets | id, org_id, name, type, owner_id, classification |
| controls | id, framework, version, reference, licensed_summary |
| assessments | id, org_id, control_id, status, rationale, reviewer_id |
| tasks | id, org_id, assessment_id, owner_id, due_at, status |
| evidence | id, org_id, object_key, sha256, classification, review_at, status |
| evidence_links | org_id, evidence_id, assessment_id |
| risks | id, org_id, title, likelihood, impact, treatment, residual_score, owner_id, review_at |
| domains | id, org_id, hostname, verification_status, verified_at |
| scan_jobs | id, org_id, domain_id, status, scope, created_at |
| audit_events | id, org_id, actor_id, action, target_id, outcome, created_at |
## Constraints
Composite tenant foreign keys prevent cross-tenant links. Enable and force RLS on tenant tables; runtime role cannot bypass RLS. Set tenant context transaction-locally after membership check. Index org_id and status/due_at. Append-only audit permissions. Validate status enums, scores and file metadata. Retention and deletion policies approved before production. Never store passwords or raw tokens.
