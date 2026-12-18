# RBAC matrix
| Capability | Org viewer | Org editor | Org admin | Platform support |
|---|---|---|---|---|
| Read own tenant | yes | yes | yes | no by default |
| Edit assets/tasks/risks | no | yes | yes | no |
| Upload evidence | no | yes | yes | no |
| Manage members | no | no | yes | no |
| Verify domain / request scan | no | no | yes | no |
| Export reports | policy | yes | yes | no |
| Billing | no | no | yes | limited metadata |
Platform roles are separate: sales sees leads, editor drafts CMS, reviewer publishes, security admin manages platform policy. Emergency access time-limited, approved and audited. Default deny. Tests cover every action and tenant boundary.
