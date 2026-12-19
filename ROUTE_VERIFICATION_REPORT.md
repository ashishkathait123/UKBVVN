# UKBVVN Government Portal — Route Verification Report

**Audit Date:** 19 December 2026  
**Framework:** Next.js 16.5.3 (App Router, Turbopack)  
**Total Application Pages:** **43** (`40` static + `3` dynamic routes) plus custom bilingual `not-found.tsx` (404) and `error.tsx` boundary.  
**Broken Internal Static Links Found:** **0**

---

## Route Inventory & Role Access Matrix

| # | Route | Type | Portal Mode | Demo Role Guard | Breadcrumbs | Status |
|---|---|---|---|---|---|---|
| 1 | `/` | Static | Public | Public | Hidden (home) | Verified |
| 2 | `/about` | Static | Public | Public | Yes | Verified |
| 3 | `/schemes` | Static | Public | Public | Yes | Verified |
| 4 | `/schemes/[code]` | Dynamic | Public | Public | Yes | Verified |
| 5 | `/eligibility` | Static | Public | Public | Yes | Verified |
| 6 | `/notices` | Static | Public | Public | Yes | Verified |
| 7 | `/faqs` | Static | Public | Public | Yes | Verified |
| 8 | `/contact` | Static | Public | Public | Yes | Verified |
| 9 | `/login` | Static | Public | Public | Yes | Verified |
| 10 | `/register` | Static | Public | Public | Yes | Verified |
| 11 | `/applicant` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 12 | `/applicant/applications` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 13 | `/applicant/applications/new` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 14 | `/applicant/applications/[id]` | Dynamic | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 15 | `/applicant/applications/[id]/edit` | Dynamic | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 16 | `/applicant/documents` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 17 | `/applicant/grievances` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 18 | `/applicant/notifications` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 19 | `/applicant/profile` | Static | Applicant | `applicant`, `assisted_operator`, `super_admin` | Yes | Verified |
| 20 | `/officer` | Static | Officer | `block_officer`, `district_officer`, `committee_member`, `state_officer`, `super_admin` | Yes | Verified |
| 21 | `/officer/cases/[id]` | Dynamic | Officer | `block_officer`, `district_officer`, `committee_member`, `state_officer`, `super_admin` | Yes | Verified |
| 22 | `/district` | Static | District | `district_officer`, `committee_member`, `state_officer`, `super_admin` | Yes | Verified |
| 23 | `/district/applications` | Static | District | `district_officer`, `committee_member`, `state_officer`, `super_admin` | Yes | Verified |
| 24 | `/district/committee` | Static | District | `district_officer`, `committee_member`, `state_officer`, `super_admin` | Yes | Verified |
| 25 | `/district/reports` | Static | District | `district_officer`, `committee_member`, `state_officer`, `super_admin` | Yes | Verified |
| 26 | `/state` | Static | State | `state_officer`, `super_admin` | Yes | Verified |
| 27 | `/state/schemes` | Static | State | `state_officer`, `super_admin` | Yes | Verified |
| 28 | `/state/districts` | Static | State | `state_officer`, `super_admin` | Yes | Verified |
| 29 | `/state/approvals` | Static | State | `state_officer`, `super_admin` | Yes | Verified |
| 30 | `/state/reports` | Static | State | `state_officer`, `super_admin` | Yes | Verified |
| 31 | `/finance` | Static | Finance | `bank_officer`, `finance_officer`, `state_officer`, `super_admin` | Yes | Verified |
| 32 | `/finance/bank-queue` | Static | Finance | `bank_officer`, `finance_officer`, `state_officer`, `super_admin` | Yes | Verified |
| 33 | `/finance/sanctions` | Static | Finance | `bank_officer`, `finance_officer`, `state_officer`, `super_admin` | Yes | Verified |
| 34 | `/finance/disbursements` | Static | Finance | `bank_officer`, `finance_officer`, `state_officer`, `super_admin` | Yes | Verified |
| 35 | `/training` | Static | Training | `training_officer`, `training_provider`, `state_officer`, `super_admin` | Yes | Verified |
| 36 | `/training/batches` | Static | Training | `training_officer`, `training_provider`, `state_officer`, `super_admin` | Yes | Verified |
| 37 | `/training/provider` | Static | Training | `training_officer`, `training_provider`, `state_officer`, `super_admin` | Yes | Verified |
| 38 | `/admin` | Static | Admin | `super_admin`, `auditor` | Yes | Verified |
| 39 | `/admin/users` | Static | Admin | `super_admin` | Yes | Verified |
| 40 | `/admin/schemes` | Static | Admin | `super_admin` | Yes | Verified |
| 41 | `/admin/masters` | Static | Admin | `super_admin` | Yes | Verified |
| 42 | `/admin/audit` | Static | Admin | `super_admin`, `auditor` (read-only) | Yes | Verified |
| 43 | `/admin/settings` | Static | Admin | `super_admin` | Yes | Verified |

> **Security Disclaimer:** Frontend role guards inside `GovShell.tsx` are strictly for prototype demonstration. Production authorization **must** be enforced server-side (Django REST Framework permissions + jurisdiction scoping).
