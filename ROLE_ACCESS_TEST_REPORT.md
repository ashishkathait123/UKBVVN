# UKBVVN — Role Access Test Report

**Audit Date:** 19 December 2026  
**Mechanism:** Frontend demo guard (`MODE_ALLOWED_ROLES` in `src/components/layout/GovShell.tsx`) + role-filtered sidebar quick links.

> **Security Disclaimer:** Frontend restrictions are strictly for prototype demonstration. Real RBAC and jurisdiction scoping will be enforced server-side in Django REST Framework during backend development.

## Access Matrix Verified Against `GovShell.tsx`

| Demo Role | `/applicant/*` | `/officer/*` | `/district/*` | `/state/*` | `/finance/*` | `/training/*` | `/admin` & `/admin/audit` | `/admin/users,schemes,masters,settings` |
|---|---|---|---|---|---|---|---|---|
| `applicant` | Allow | Deny | Deny | Deny | Deny | Deny | Deny | Deny |
| `assisted_operator` | Allow | Deny | Deny | Deny | Deny | Deny | Deny | Deny |
| `block_officer` | Deny | Allow | Deny | Deny | Deny | Deny | Deny | Deny |
| `district_officer` | Deny | Allow | Allow | Deny | Deny | Deny | Deny | Deny |
| `committee_member` | Deny | Allow | Allow | Deny | Deny | Deny | Deny | Deny |
| `bank_officer` | Deny | Deny | Deny | Deny | Allow | Deny | Deny | Deny |
| `finance_officer` | Deny | Deny | Deny | Deny | Allow | Deny | Deny | Deny |
| `state_officer` | Deny | Allow | Allow | Allow | Allow | Allow | Deny | Deny |
| `training_officer` | Deny | Deny | Deny | Deny | Deny | Allow | Deny | Deny |
| `training_provider` | Deny | Deny | Deny | Deny | Deny | Allow | Deny | Deny |
| `auditor` | Deny | Deny | Deny | Deny | Deny | Deny | **Allow (Read-Only)** | Deny |
| `super_admin` | Allow | Allow | Allow | Allow | Allow | Allow | Allow | Allow |

**Denied state UX:** Displays a clear bilingual *"Access Restricted for Current Demo Role"* card with button to return to the user's home portal (`ROLE_HOME_ROUTE`) or switch roles on `/login`.
