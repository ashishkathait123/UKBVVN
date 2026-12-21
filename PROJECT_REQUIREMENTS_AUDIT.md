# UKBVVN Government Portal — Project Requirements Audit

**Baseline Document:** `UKBVVN_Master_Discovery_and_Prototype_Development_Plan_v5_Technical_Architecture.docx`  
**Audit Date:** 19 December 2026  
**Current Scope:** Frontend-only interactive prototype (Next.js 16 + React 19 + TypeScript 5 + Tailwind CSS 4 + Shadcn UI + Mock Services). No backend (Django/PostgreSQL/Redis/Celery) or live external integrations.

> **Path Discrepancy Note:** `AGENTS.md` references `docs/source-of-truth/UKBVVN_Master_Discovery_and_Prototype_Development_Plan_v5_Technical_Architecture.docx`. In this workspace, the DOCX is located directly at the repository root: `UKBVVN_Master_Discovery_and_Prototype_Development_Plan_v5_Technical_Architecture.docx`.

---

## 1. Evidence & Governance Classification

Every requirement in Version 5.0 falls into one of four categories:
1. **Tender-visible requirements** (scanned pages 2–4 of 6): online applications, document uploads, acknowledgement/SMS/email alerts, tracking, district/state scrutiny/approval/objection, MIS PDF/Excel export, role-based dashboards, ITDA hosting, CERT-In/Safe-to-Host, 3-year O&M, legacy migration 2001–2026, QCBS 70:30 with 20-mark dashboard prototype demonstration.
2. **Source-form & workbook evidence**: 6 PDF forms/notices (`PMAJAYLOANFORM.pdf`, `SES_loan_form.pdf`, `National_Corp_Loan_Form.pdf`, `AvedanFormFormat.pdf`, `ApplicationFormFormatJeevika.pdf`, `TrainingAdvertisementAdd.pdf`) + `UKBVVN flowchart(1).xlsx`.
3. **Published official website content** (with freshness caveats — footer dated 10-06-2022 on downloads page; FY 2024–25 references; newer FY 2026–27 notices).
4. **Recommended product/architecture baseline** (subject to department confirmation).

---

## 2. Complete Form & Field Catalogue Summary (Version 5.0 Appendix A)

| Form ID | Source File | Pages | Process Classification | Source Field IDs | Supporting Docs |
|---|---|---|---|---|---|
| `FORM_PMAJAY` | `PMAJAYLOANFORM.pdf` | 2 | LoanApplication (PM-AJAY bank-financed) | `PA-01` – `PA-60` (Applicant: `PA-01..28`, Office/Committee: `PA-29..42`, Bank: `PA-43..60`) | `PA-D1` – `PA-D6` |
| `FORM_SES` | `SES_loan_form.pdf` | 2 | LoanApplication (SES bank-financed; **title/scheme mismatch flagged**) | `SES-01` – `SES-57` (Applicant: `SES-01..29`, Office/Committee: `SES-30..44`, Bank: `SES-45..57`) | BPL/ration/income alternatives |
| `FORM_NC` | `National_Corp_Loan_Form.pdf` | 3 | LoanApplication (National Corporation product) | `NC-01` – `NC-97` (Applicant: `NC-01..45`, Office: `NC-46..60`, District/State Committee: `NC-61..73`, Register: `NC-74..83`, Bank: `NC-84..97`) | `NC-D1` – `NC-D9` |
| `FORM_AVEDAN` | `AvedanFormFormat.pdf` | 2 | Shared/Legacy Generic Financing Intake | `AV-01` – `AV-58` (Applicant: `AV-01..25`, Office/Committee: `AV-26..37`, Bank: `AV-38..52`, DCC: `AV-53..58`) | Ration card, DL, training cert |
| `FORM_TRAINING` | `ApplicationFormFormatJeevika.pdf` | 2 | TrainingApplication (Beneficiary enrolment — **separate from loans**) | `JT-01` – `JT-58` (Applicant: `JT-01..38`, District Eligibility Cert: `JT-39..52`, Training Order: `JT-53..58`) | Photo, ID, disability/UDID (cond.) |
| `FORM_PROVIDER` | `TrainingAdvertisementAdd.pdf` | 2 | TrainingProviderProcurement / Empanelment (**notice-derived, historical June 2024**) | `TP-01` – `TP-46` | Reg, PAN, 3-yr financials, EMD, work orders, affidavit |

**Total catalogued fields:** 376 structured source fields + 15 explicit supporting-document slots = **391 traceable identifiers**.

---

## 3. Programme / Scheme Inventory

| Scheme Code | Programme Name | Process Model | Prototype Status |
|---|---|---|---|
| `PM_AJAY_IND` | PM-AJAY Bank-Financed Individual Loan | Individual bank-financed loan | Primary vertical slice (full end-to-end) |
| `PM_AJAY_CLUSTER` | PM-AJAY District Cluster / Project Plan | Project/cluster selection & central portal upload | Distinct record view (simulated) |
| `JEEVIKA_AVSAR` | Jeevika Avsar Protsahan Yojana (SC/ST) | Eligibility + Financing (draft rules) + Training | Dynamic rule demo with conflict badges |
| `SCST_SES` | Self-Employment Scheme (SC/ST / Divyang conflict) | Rural/Urban selection + bank-financed loan | SES form & mismatch notice |
| `NAT_CORP` | National Corporation Financing Schemes | Detailed asset/guarantor + State Committee + Bank | National Corp form & workflow |
| `URBAN_SHOP` | Urban Shop Construction Scheme | Land verification + construction milestones + repayment | Milestone demo case |
| `SHILPI_GRAM` | Shilpi Gram Artisan & Cluster Development | Survey + 3-stage training + quality review + extension | Artisan/training workflow |
| `SMILE_REHAB` | Safai Karamchari Rehabilitation (SMILE-related) | Confidential survey + counselling + alternative livelihood | Restricted-view demo |

---

## 4. Role Matrix (Version 5.0 Section 7 & Demo Roles)

| Role Key | Display Title | Primary Portal | Key Prototype Actions |
|---|---|---|---|
| `applicant` | Applicant / Beneficiary | `/applicant` | Discover schemes, pre-check, dynamic forms, save draft, upload docs, submit, track, respond to deficiency, file grievance |
| `assisted_operator` | Assisted Operator / CSC (conditional) | `/applicant` | Assisted-entry mode with recorded consent banner |
| `block_officer` | Block Officer / BDO | `/officer` | Rural/BPL verification queue, verify, return for correction, forward to district |
| `district_officer` | District Manager / DSWO | `/district` | District scrutiny, document verification, officer assignment, deficiency marking, recommendation, committee agenda |
| `committee_member` | District / State Selection Committee | `/district/committee` | Agenda review, quorum indicator, select/defer/not-select, minutes reference |
| `bank_officer` | Partner Bank Branch Officer | `/finance` | Bank appraisal, query, approve full/partial/reject, rate/tenure, sanction terms |
| `state_officer` | State Admin / GM / DGM / MD | `/state` | State dashboard, scheme performance, district comparison, HO sanction approval |
| `finance_officer` | Finance & Accounts Officer | `/finance` | Budget check, funding reconciliation, disbursement tranches, repayment/recovery simulation |
| `training_officer` | Training Nodal Officer | `/training` | Courses, beneficiary eligibility cert, training orders, batches, attendance, provider empanelment |
| `training_provider` | Training Provider / Agency | `/training/provider` | Provider profile, documents, proposal submission (clearly marked historical notice), batch view |
| `auditor` | Auditor (Read-Only) | `/admin/audit` | Read-only immutable audit trail, document access logs, rule version history |
| `super_admin` | System / Super Admin | `/admin` | Users, roles, schemes, form configuration, districts, notices, master data, audit logs, demo reset |

---

## 5. Application Lifecycle & Workflow States

Explicit state machine (illustrative until department confirms official vocabulary):

`draft` → `submitted` → `under_scrutiny` → (`deficiency_raised` ↔ `correction_submitted`) → `block_verification` *(conditional rural/BPL)* → `under_verification` → `committee_pending` *(selected / deferred / not_selected)* → `recommended` → `forwarded_to_bank` → `bank_appraisal` → `approved` / `rejected` / `partially_approved` → `sanctioned` *(component-level: bank loan, margin money, grant, beneficiary share)* → `disbursement_in_progress` → `disbursed` → `closed`

Additional states supported: `budget_hold`, `withdrawn`, `duplicate_flagged`.

---

## 6. Mandatory Bilingual Requirement (`hi` / `en`)

- **Default language:** Hindi (`hi`), switchable to English (`en`) via persistent selector without losing form data, filters, session, or workflow context.
- **Typography:** `Noto Sans Devanagari` + `Inter` loaded via `next/font/google`.
- **Dictionaries:** Centralized `messages/hi.json` and `messages/en.json` covering navigation, public portal, applicant forms, field labels, validation messages, workflow statuses, dashboards, tables, dialogs, empty/error states, and toasts.
- **Data layer:** Business logic operates on language-independent codes (`schemeCode`, `status`, `districtCode`, `fieldId`). Display strings are resolved from dictionaries or bilingual `{ hi, en }` mock data objects.

---

## 7. Non-Functional & Prototype Security/Accessibility Baseline

- Strict TypeScript (`strict: true`, no unnecessary `any`).
- Clean mock service abstraction (`src/services/mock/*.service.ts`) ready to swap with Django REST Framework `/api/v1/*` later.
- Local persistence in `localStorage` with one-click **Reset Demo Data**.
- Masked identifiers (`XXXX-XXXX-4821`), clearly labeled `DEMO / SIMULATED` badges on OTP, Aadhaar, bank, and disbursement screens.
- Semantic HTML, keyboard navigation, ARIA labels, accessible contrast, and `aria-live` status messages.
- Responsive layouts across desktop, laptop, tablet, and mobile.

---

## 8. Key Missing / Conflicting Requirements Identified

1. **Full tender missing:** Only pages 2–4 of 6 were supplied.
2. **PM-AJAY dual level:** National guidelines (cluster/project grant) vs individual bank-financed loan form.
3. **Jeevika Avsar income unit conflict:** HTML says "monthly" with annual-looking figures (₹55,000 urban / ₹40,000 rural) while older GO says "annual".
4. **Jeevika Avsar funding math ambiguity:** 60% bank + 30% margin money + residual 10% vs "no beneficiary share up to ₹1L" and "up to ₹10,000 grant".
5. **SES form title mismatch:** Top heading mentions Divyang while scheme-name line says SC/ST.
6. **SC/ST Self-Employment mismatch:** Page title says SC/ST, body eligibility says SC only; older income thresholds unclear.
7. **Grant ceiling difference:** Older self-employment page states ₹10,000; Sep 2022 PM-AJAY GO allows up to ₹50,000 (50% of non-recurring cost).
8. **Rural-only BDO gate:** Must be configurable per scheme, not universal.
9. **Historical 2024 training notice:** Deadlines (July 2024) and bank account details must NOT be reused as active.
10. **Existing software `ubvvn.in`:** Needs technical audit/migration discovery prior to production.

---

## 9. Department Clarification Addendum (Serial Numbers 14–19)

- **Confirmed user distribution:** `26` District users (`13 × 2`), `95` Block Assistant Social Welfare users, `10` Corporation HQ users *(subject to change)* = **`131` planned admin accounts**; **`~2,000` estimated annual applicants** (separate from admin accounts).
- **Historical migration target:** Approximately **`50,000` individual records (2001–2026)** to be cleaned, mapped, and migrated (demonstrated via dry-run UI at `/admin/data-migration`; NOT actually migrated in prototype).
- **Integrations confirmed for production:** SMS/email alerts, acknowledgement numbers, secure uploads, tracking, **payment gateway**, and **bank host-to-host (H2H)** loan disbursement integrations.
- **Security & hosting confirmed:** **CERT-In empanelled audit**, remediation, and **Safe to Host** certification; **Hybrid deployment model (GeM bid) with ITDA deployment**.
- See [CLARIFICATION_14_19_IMPLEMENTATION_GAP_ANALYSIS.md](docs/department-clarifications/CLARIFICATION_14_19_IMPLEMENTATION_GAP_ANALYSIS.md).
