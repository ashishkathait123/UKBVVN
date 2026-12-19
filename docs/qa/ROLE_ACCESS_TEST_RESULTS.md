# UKBVVN — Role Access Test Results

**Automated Matrix Check:** `84/84` role-mode checks **PASS** (`auditor_readonly=True`)  
**Live Browser Direct-URL Check:** **PASS** (Playwright Chrome)

- `applicant` → `/admin/users`: **Blocked** (bilingual *Access Restricted* card displayed)
- `auditor` → `/admin/audit`: **Allowed Read-Only** (`13-audit-log.png`)
- `auditor` → `/admin/users`: **Blocked** (bilingual *Access Restricted* card displayed)
- `super_admin` → `/admin`: **Allowed** (`12-admin-dashboard.png`)

> Disclaimer: Frontend RoleGuard is strictly for prototype demonstration, not production security.
