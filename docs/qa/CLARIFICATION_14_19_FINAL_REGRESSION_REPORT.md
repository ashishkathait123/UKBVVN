# UKBVVN — Clarification 14–19 Final Regression QA Report

**Date:** 21 December 2026  
**Browser:** Google Chrome (`PW_CHANNEL=chrome`) via `@playwright/test`  
**Server Tested:** Clean production build (`next start -p 3005`)

## 1. Test Execution Summary

| Check | Result | Details |
|---|---|---|
| **TypeScript (`tsc --noEmit`)** | **PASS** | 0 errors |
| **ESLint (6 modified/new files)** | **PASS** | 0 errors, 0 warnings |
| **Production Build (`next build`)** | **PASS** | **44 static routes** (incl. `/admin/data-migration`, `/icon.png`, `/apple-icon.png`) + **4 dynamic routes** |
| **Playwright Chrome Regression Suite** | **8 / 8 PASS (54.0s)** | All **44** page routes HTTP `< 400`, zero `pageerror`s |

## 2. Playwright Regression Breakdown

| # | Test Scenario | Duration | Status |
|---|---|---|---|
| 1 | Public homepage (`hi` & `en`), photographic carousel & cookie banner | 7.2s | **PASS** |
| 2 | Schemes listing, detail (`PMAJAYLOANFORM.pdf`) & eligibility pre-check | 4.7s | **PASS** |
| 3 | Applicant journey: dashboard, conditional fields, mid-form language switch & ack | 6.7s | **PASS** |
| 4 | RoleGuard direct URL enforcement (Applicant, Auditor read-only, Super Admin) | 6.7s | **PASS** |
| 5 | Officer, District, State, Finance & Training dashboards | 6.3s | **PASS** |
| 6 | All **44** routes render cleanly without `pageerror` | 13.3s | **PASS** |
| 7 | Mobile `390×844` homepage & applicant form (no horizontal overflow) | 2.5s | **PASS** |
| 8 | **Clarifications 14–19:** `/admin` capacity baseline (`26` / `95` / `10`*), `/admin/data-migration` (mapping, validation, duplicate, dry-run `BATCH-DEMO-002`), `/applicant/notifications` bilingual templates preview (`sms_mock`), and `/finance/disbursements` PG/H2H status placeholders (`PG-DEMO-XXXX-2026`, `UTR-DEMO-XXXX`) | 3.9s | **PASS** |

## 3. Scope & Production Readiness Disclaimer

- No backend development, live payment gateway, bank H2H API, real SMS/email delivery, or actual 50,000-record production migration was performed.
- All frontend RoleGuard checks are prototype demonstrations only.
- CERT-In empanelled security audit, remediation, Safe-to-Host certification, and ITDA hybrid deployment remain production-phase requirements.
