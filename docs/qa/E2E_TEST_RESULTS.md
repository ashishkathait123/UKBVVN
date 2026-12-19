# UKBVVN — E2E Live Browser Test Results

**Executed Command:** `$env:PW_CHANNEL='chrome'; npx playwright test`  
**Result:** **7 passed (1.8m)** — exit code `0`

| # | Test Scenario | Duration | Status | Evidence |
|---|---|---|---|---|
| 1 | Public homepage in Hindi & English + photographic carousel + cookie banner | 11.5s | **PASS** | `01-home-hi-desktop.png`, `02-home-en-desktop.png` |
| 2 | Schemes listing, detail (`PMAJAYLOANFORM.pdf`) & eligibility pre-check | 5.6s | **PASS** | `03-schemes-list.png`, `04-scheme-detail.png` |
| 3 | Applicant journey: dashboard, conditional rural/BPL fields, mid-form language preservation & acknowledgement | 16.0s | **PASS** | `05-applicant-dashboard.png`, `06-new-application-form.png`, `07-application-acknowledgement.png` |
| 4 | RoleGuard direct URL enforcement across Applicant, Auditor (read-only) & Super Admin | 14.3s | **PASS** | `12-admin-dashboard.png`, `13-audit-log.png` |
| 5 | Officer, District, State, Finance & Training portal dashboard screenshots | 10.5s | **PASS** | `08`–`11b` screenshots |
| 6 | All 43 static/dynamic routes render HTTP `< 400` without `pageerror` | 27.9s | **PASS** | Zero uncaught exceptions |
| 7 | Mobile `390×844` homepage & applicant form horizontal overflow check | 3.8s | **PASS** | `14-mobile-home.png`, `15-mobile-applicant-form.png` |
