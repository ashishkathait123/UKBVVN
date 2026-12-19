# UKBVVN Government Portal — End-to-End Workflow Verification Report

**Audit Date:** 19 December 2026  
**Verification Method:** Static code & store state-transition audit (Playwright browser automation unavailable in offline sandbox — marked clearly below).

---

## Workflow Audit Matrix (A–Q)

| ID | Workflow | Implementation Path | Data / State Verification | Status |
|---|---|---|---|---|
| **A** | Applicant registration & login | `/register`, `/login` (role cards + simulated OTP `123456`) | `registerDemoApplicant` creates user, appends `DEMO_REGISTER` audit log, signs in | Code Verified |
| **B** | Scheme discovery & eligibility check | `/schemes`, `/schemes/[code]`, `/eligibility` | Checks residence, category, age, income + period unit separately; displays draft-rule warning | Code Verified |
| **C** | Application creation & draft saving | `/applicant/applications/new`, `[id]/edit` | `saveDraftApplication` persists `draft` status with `DRAFT-2026-*` reference | Code Verified |
| **D** | Form completion & conditional fields | `DynamicFormEngine.tsx` + `src/data/mock/forms.ts` | Conditional `isBpl` (rural), `PA-D5` (vehicle DL), `NC-36/37/39` (prior benefit), `JT-30/31/32` (disability) | Code Verified |
| **E** | Document upload & preview | `DynamicFormEngine.tsx`, `/applicant/documents` | Validates MIME (`pdf/jpeg/png`) & max size (5MB); tracks version; remove button works | Code Verified |
| **F** | Submission & acknowledgement | `submitApplication` + `/applicant/applications/[id]` | Assigns `UKBVVN-*` ref, routes rural+BPL to `block_verification`, urban to `under_scrutiny`, printable receipt | Code Verified |
| **G** | Officer scrutiny & document verification | `/officer`, `/officer/cases/[id]` | `verifyDocument` updates doc status (`verified`/`deficiency`) with remarks | Code Verified |
| **H** | Deficiency raising & applicant correction | `/officer/cases/[id]` → `/applicant/applications/[id]` | Creates open `DeficiencyRecord`, increments `returnCount`, notifies applicant, adds audit entry | Code Verified |
| **I** | Resubmission & forwarding | `respondToDeficiency` → `/officer/cases/[id]` | Marks deficiency `resolved`, transitions to `correction_submitted`, preserves full timeline history | Code Verified |
| **J** | District verification & committee decision | `/district`, `/district/applications`, `/district/committee` | Officer assignment persists; quorum checkbox blocks selection when quorum is unchecked | Code Verified |
| **K** | State approval & budget hold | `/state/approvals` | Transitions between `sanctioned` and `budget_hold` (D-10 case `app-006`) | Code Verified |
| **L** | Finance sanction & partial sanction | `/finance/bank-queue`, `/finance/sanctions` | Computes funding gap (`calculateFundingGap`); flags ₹20,000 shortfall on `app-004` | Code Verified |
| **M** | Disbursement & UTR ledger | `/finance/disbursements` | Records simulated tranches; transitions to `disbursed` when released ≥ approved cost | Code Verified |
| **N** | Training beneficiary & batch completion | `/training`, `/training/batches` | Strictly separate `FORM_TRAINING` queue; attendance updates & batch completion status | Code Verified |
| **O** | Provider empanelment | `/training/provider` | Historical June 2024 warning banner; mandatory criteria gate disables selection if failed (`prov-3`) | Code Verified |
| **P** | Super Admin scheme rule versioning | `/admin/schemes` | `addSchemeRuleVersion` appends new draft version while submitted applications keep original `schemeVersion` (D-12) | Code Verified |
| **Q** | Audit log inspection | `/admin/audit` | Append-only view; auditor role scoped read-only via `GovShell` RoleGuard | Code Verified |

---

## Financial Data Consistency Reconciliation

| Case | Approved Cost (₹) | Bank Loan | Margin Money | Grant | Beneficiary | Sum (₹) | Status |
|---|---|---|---|---|---|---|---|
| `UKBVVN-PMJ-2026-0001` | 2,00,000 | 1,20,000 | 40,000 | 40,000 | 0 | **2,00,000** | Reconciled (3 tranches = ₹2,00,000 released) |
| `UKBVVN-JV-2026-0004` | 1,50,000 | 70,000 *(req 90k)* | 45,000 | 10,000 | 5,000 | **1,30,000** | Intentional ₹20,000 Gap (D-08 partial sanction) |
| `UKBVVN-SES-2026-0006` | 2,50,000 | 1,62,500 | 62,500 *(hold)* | 10,000 | 15,000 | **2,50,000** | Reconciled (D-10 margin money budget hold) |
| `UKBVVN-SHP-2026-0001` | 85,000 | 0 | 75,000 | 10,000 | 0 | **85,000** | Reconciled (₹42,500 released so far) |

> **Browser E2E Note:** Playwright could not be downloaded in this offline sandbox (`E403 Forbidden` to `registry.npmjs.org`). Run interactive walkthroughs locally via `npm run dev`.
