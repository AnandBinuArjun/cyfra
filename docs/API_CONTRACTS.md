# API contracts
Base /api/v1; JSON, OpenAPI, UUID IDs, UTC timestamps, cursor pagination. Errors: {code,message,request_id,field_errors}. 400 validation, 401 auth, 403 forbidden, 404 inaccessible resource, 409 conflict, 429 rate limit.
| Method/path | Input / output | Access |
|---|---|---|
| POST /leads | name,email,organisation,interest,privacy_version -> 202 receipt | public rate-limited |
| POST /academy/waitlist | email,course_interest,privacy_version -> 202 | public |
| POST /shield/early-access | business contact,needs -> 202 | public |
| GET /admin/leads | cursor,status -> page | sales |
| PATCH /admin/leads/{id} | status,assignee -> record | sales |
| GET/POST /orgs/{org}/assets | filters or asset fields -> page/record | member/editor |
| GET/PATCH /orgs/{org}/assessments/{id} | status,rationale -> record | member/editor |
| POST /orgs/{org}/evidence/uploads | metadata -> short-lived upload grant | editor |
| POST /orgs/{org}/evidence/{id}/complete | checksum -> quarantine status | editor |
| GET/POST /orgs/{org}/risks | filters or risk fields -> page/record | member/editor |
| POST /orgs/{org}/reports | report_type -> 202 job | editor |
| POST /orgs/{org}/domains | hostname -> DNS challenge | admin |
| POST /orgs/{org}/scans | verified domain ID -> 202 job | admin |
All org endpoints enforce membership and RLS. Mutating jobs use idempotency keys; validate payloads and audit. Never expose stack traces. Webhooks verify signatures and replay protection. Later endpoints disabled until phase approval.
