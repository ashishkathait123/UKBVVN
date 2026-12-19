# UKBVVN — Visual Regression Report

Screenshots stored in `docs/qa/screenshots/` captured via **Google Chrome** (`@playwright/test`):
- `01-home-hi-desktop.png`, `02-home-en-desktop.png`
- `03-schemes-list.png`, `04-scheme-detail.png`
- `05-applicant-dashboard.png`, `06-new-application-form.png`, `07-application-acknowledgement.png`
- `08-officer-dashboard.png`, `09-district-dashboard.png`, `10-state-dashboard.png`, `11-finance-dashboard.png`, `11b-training-dashboard.png`
- `12-admin-dashboard.png`, `13-audit-log.png`
- `14-mobile-home.png`, `15-mobile-applicant-form.png`

**Fix Confirmed:** `10-state-dashboard.png` re-verified after setting `isAnimationActive={false}` — both BarChart and PieChart (`8 / 2 / 1 / 1 / 1 / 1`) render immediately and crisply in `#112169`, `#0B1648`, `#C8102E`, `#15803D`, and `#D97706`.
