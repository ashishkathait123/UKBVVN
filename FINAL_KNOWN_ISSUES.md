# UKBVVN — Final Known Issues & Pending Clarifications

**Last Updated:** 19 December 2026

## Technical / Environment Items

| ID | Severity | Status | Description |
|---|---|---|---|
| `FKI-01` | Medium | Env Blocked | Playwright / Chromium cannot be installed inside this offline sandbox (`E403 Forbidden`). Live UI walkthrough & screenshots must be checked locally via `npm run dev`. |
| `FKI-02` | Low | Accepted | `@next/next/no-page-custom-font` ESLint warning in `src/app/layout.tsx` (intentional so builds succeed in offline/air-gapped ITDA environments). |
| `FKI-03` | Low | By Design | Prototype uses `localStorage` persistence; uploaded file binaries are not stored permanently across reloads. |
| `FKI-04` | Low | Cosmetic Alias | `.maroon-scroll` CSS alias remains in `globals.css` alongside `.gov-scroll` (both styled in `#112169` / `#eef2fb`). |

## Pending Department Clarifications (From Version 5.0)

- Full 6-page RFP/tender extract (`Q-01`).
- Jeevika Avsar income period (`monthly` vs `annual`, `WQ-01`) and `60/30/10` funding arithmetic (`WQ-03`).
- SES form title mismatch (`Divyang` vs `SC/ST`, `FQ-02`).
- PM-AJAY `₹10,000` vs `₹50,000` grant ceiling (`WQ-04`).
- Rural-only BDO gate scope (`WQ-05`).
- National Corp legacy values (`18–55`, `4%`, `₹10` affidavit, `FQ-05`).
- June 2024 `TrainingAdvertisementAdd.pdf` archival status (`FQ-09`).
- ITDA hosting specs, CERT-In VAPT scope, bank APIs, and `ubvvn.in` legacy migration (`Q-10..Q-13`, `WQ-07`).

**Critical technical issues remaining:** `0` | **High technical issues remaining:** `0`.
