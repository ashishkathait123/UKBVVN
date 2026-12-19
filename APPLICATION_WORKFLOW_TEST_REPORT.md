# UKBVVN — Application Workflow Test Report

**Audit Date:** 19 December 2026  
**Status Machine Verified:** `usePortalStore.ts` + `dashboard.service.ts`

## Verified Workflow Transitions

| Journey | Triggered Store Action | Resulting Status | Dashboard / Audit Side-Effect |
|---|---|---|---|
| Save draft | `saveDraftApplication` | `draft` | Increments draft KPI on `/applicant` |
| Submit (Urban) | `submitApplication` | `under_scrutiny` | Generates `UKBVVN-*` ref, mock SMS notification, `APPLICATION_SUBMITTED` audit log |
| Submit (Rural + BPL) | `submitApplication` | `block_verification` | Routes to `block_officer` queue (`/officer`) |
| Raise deficiency | `updateApplicationStatus(..., 'deficiency_raised')` | `deficiency_raised` | Increments `returnCount`, creates open `DeficiencyRecord`, notifies applicant |
| Applicant correction | `respondToDeficiency` | `correction_submitted` | Resolves deficiency, preserves history, routes back to `district_officer` |
| Committee decision | `updateApplicationStatus` (requires `quorumMet` for select) | `forwarded_to_bank` / `committee_deferred` / `rejected` | Stores `committeeDecision` with meeting ref & minutes ref |
| Partial bank sanction | `updateApplicationStatus(..., 'partially_approved')` | `partially_approved` | `calculateFundingGap` displays exact shortfall (`₹20,000` on `app-004`) |
| State budget hold | `updateApplicationStatus(..., 'budget_hold')` | `budget_hold` | Preserves approved grant while holding margin money (`app-006`) |
| Disbursement tranche | `recordDisbursement` | `disbursement_in_progress` / `disbursed` | Updates KPI disbursed total automatically; writes `DISBURSEMENT_RECORDED` audit log |
| Scheme rule version | `addSchemeRuleVersion` | `draft` (new version) | Submitted apps keep original `schemeVersion` snapshot (`D-12`) |
| Reset demo data | `resetDemoData` | Initial seed | Restores 14 connected cases, users, notices, grievances & audit logs |

## Active Source Field IDs Confirmed (`src/data/mock/forms.ts`)

- `PA-` (PM-AJAY): **25** unique IDs
- `SES-` (Self-Employment): **21** unique IDs
- `NC-` (National Corp): **26** unique IDs
- `AV-` (Generic Avedan): **16** unique IDs
- `JT-` (Jeevika/Shilpi Training): **16** unique IDs
- `TP-` (Training Provider notice-derived): **7** unique IDs
