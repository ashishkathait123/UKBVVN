# UKBVVN Government Portal — Presentation Readiness Report

**Prepared Date:** 19 December 2026  
**Baseline:** Version 5.0 Technical Architecture & MSME DBIM 3.0 Reference UI

## 1. Ready Demo Accounts

Switch roles instantly from the **Accessibility & Demo** popover in the top header or via `/login`:

| Role | Name (Demo) | Portal Home | Recommended Demo Action |
|---|---|---|---|
| Applicant | Ramesh Kumar Arya (Demo) | `/applicant` | Create application, test conditional fields, respond to `0003` deficiency |
| Block Officer (BDO) | Block Dev. Officer (Demo) | `/officer` | Review rural + BPL case `UKBVVN-PMJ-2026-0002` |
| District Manager / DSWO | Rajesh Nautiyal (Demo) | `/district` | Assign officer, scrutinize case, verify documents |
| Selection Committee | Dr. Seema Joshi (Demo) | `/district/committee` | Toggle quorum check, record select/defer decision |
| Bank Branch Officer | Arvind Sharma (Demo) | `/finance/bank-queue` | Record partial sanction & view ₹20k gap on `0004` |
| State Officer (GM) | Pradeep Bhandari (Demo) | `/state` | View Recharts analytics & resolve budget hold on `0006` |
| Finance Officer | Sudha Rana (Demo) | `/finance/disbursements` | Record simulated UTR tranche & verify reconciliation |
| Training Officer | Manoj Pant (Demo) | `/training` | Issue training order, update batch attendance, inspect historical provider notice |
| Auditor (Read-Only) | Anita Verma (Demo) | `/admin/audit` | Inspect read-only audit log (blocked from `/admin/users` & `/admin/schemes`) |
| Super Admin | System Administrator (Demo) | `/admin` | Create D-12 draft rule version on `/admin/schemes`, reset demo data |

## 2. Presentation Reset Protocol

Before each live department demo, open **Accessibility & Demo** icon (top right of header) or `/admin/settings` and click **डेमो डेटा रीसेट करें / Reset Demo Data**.

## 3. Scope Guardrails

- Clearly labeled **Demo Prototype — Simulated Data Only**.
- No real OTP, SMS, Aadhaar, bank API, or payment integration.
- No invented official seals or emblems (neutral geometric `UK DEMO` placeholder).
- All unresolved policy conflicts from Version 5.0 (`WQ-01..WQ-08`, `FQ-01..FQ-12`) remain flagged.
