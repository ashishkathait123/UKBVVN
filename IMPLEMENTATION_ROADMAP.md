# UKBVVN Government Portal — Implementation Roadmap

This roadmap governs the frontend-only prototype implementation using Next.js 16 (App Router), React 19, TypeScript 5, Tailwind CSS 4, Shadcn UI, React Hook Form, Zod, TanStack Table, Recharts, Zustand, and structured bilingual (`hi` / `en`) dictionaries.

---

## Phase Overview

| Phase | Milestone | Scope & Deliverables | Validation Gate |
|---|---|---|---|
| **Phase 0** | Project Audit & Requirement Mapping | Read `AGENTS.md` + full V5.0 DOCX; produce `PROJECT_REQUIREMENTS_AUDIT.md`, `IMPLEMENTATION_ROADMAP.md`, `MODULE_STATUS.md`, `ASSUMPTIONS_AND_OPEN_QUESTIONS.md`. | All 391 source fields, 8 programmes, 12 roles, conflicts, and edge cases mapped. |
| **Phase 1** | Project Foundation | Initialize Next.js 16 + TS + Tailwind v4 + Shadcn-style UI primitives; `Noto Sans Devanagari` + `Inter` fonts; design tokens; centralized `messages/hi.json` & `messages/en.json`; Zustand store with language + demo auth + localStorage persistence + Reset Demo Data; complete mock data & service layers; role-aware App Shell. | `tsc --noEmit`, `npm run lint`, `npm run build` pass. Language toggle preserves state. |
| **Phase 2** | Public Website | Home page, About UKBVVN, Schemes catalogue & detail pages (with draft/unconfirmed badges), Eligibility pre-check wizard, Process & Required Documents, Notices & Announcements, FAQs, Contact/Helpdesk/Grievance info, Demo Login & Register page. | Full bilingual public discovery & eligibility pre-check working. |
| **Phase 3** | Applicant Portal | Applicant dashboard, Profile management, Dynamic Form Engine supporting all 5 applicant forms (`PA-`, `SES-`, `NC-`, `AV-`, `JT-`) with conditional fields, repeatable rows, validation, save draft, document upload/preview, review & declaration, submit & acknowledgement receipt, tracking timeline, deficiency correction & resubmission, grievance submission, notifications. | Complete end-to-end applicant submission, tracking, and correction flow in `hi` & `en`. |
| **Phase 4** | Officer, District & Committee Portals | Officer work queue (`/officer`), District Administration dashboard (`/district`), Case scrutiny & document verification workspace, deficiency marking, return/forward/recommend actions, Officer assignment, District Committee meeting & decision view (`/district/committee`). | Rural BDO routing vs urban bypass demonstrable; status transitions update shared store & audit log. |
| **Phase 5** | State Administration & Finance | State-level executive dashboard (`/state`) with Recharts analytics, district comparison, scheme performance, filters & CSV export; Finance & Bank workflow (`/finance`) with bank appraisal, partial sanction gap detection, component-level sanction & disbursement tranches, repayment schedule simulation. | Dashboard numbers dynamically computed from mock records; zero contradictory KPIs. |
| **Phase 6** | Training & Provider Management | Separate Beneficiary Training workflow (`/training`) with courses, eligibility certificates, training orders, batches, attendance & completion; Training Provider Empanelment workflow (`/training/provider`) derived from `TP-01..TP-46` with historical notice warning, mandatory eligibility gate, EMD simulation, scoring & agreement status. | Distinct separation between beneficiary training, loan apps, and provider procurement. |
| **Phase 7** | Super Admin & Auditor | Super Admin console (`/admin`): User & Role management, Scheme & Form Config viewer/versioning simulation (D-12 demo), District & Officer masters, Notices management, Master Data, Audit Log viewer (`/admin/audit` read-only for auditor), System Settings & Demo Data Reset. | Rule version change updates new applications while preserving submitted snapshot. |
| **Phase 8** | End-to-End QA & Hardening | TypeScript strict check, ESLint check, production build, Playwright E2E tests covering bilingual switching, demo auth, dynamic conditional forms, submission, officer scrutiny, deficiency correction, finance/training navigation, dashboard consistency. Fix all critical/high issues. | All checks pass; zero critical console errors. |
| **Phase 9** | Presentation Readiness | Finalize demo accounts table, 14 demo cases (`D-01..D-14`), reset button, known limitations summary, and complete handoff report. | Ready for live department demonstration. |

---

## Proposed Route Structure

```text
/                                  Public Home
/about                             About UKBVVN
/schemes                           Scheme Catalogue
/schemes/[code]                    Scheme Details, Eligibility & Docs
/eligibility                       Interactive Eligibility Pre-Check Wizard
/notices                           Notices & Announcements
/faqs                              Frequently Asked Questions
/contact                           Contact, Helpdesk & Grievance Info
/login                             Demo Login & Role Switcher
/register                          Demo Applicant Registration

/applicant                         Applicant Dashboard
/applicant/applications            My Applications
/applicant/applications/new        Start New Application (select scheme/form)
/applicant/applications/[id]       Application Detail, Timeline & Deficiency Correction
/applicant/applications/[id]/edit  Resume Draft in Dynamic Form Engine
/applicant/documents               Document Vault / Upload Centre
/applicant/grievances              Submit & Track Grievances
/applicant/notifications           Notifications Inbox
/applicant/profile                 Applicant Profile & Preferences

/officer                           Officer Scrutiny Queue (BDO / Block / Desk)
/officer/cases/[id]                Case Scrutiny & Verification Workspace

/district                          District Administration Dashboard
/district/applications             District Applications & Officer Assignment
/district/committee                District Selection Committee & Minutes
/district/reports                  District Reports & CSV Export

/state                             State Administration Executive Dashboard
/state/schemes                     Scheme Performance Analytics
/state/districts                   District Comparison
/state/approvals                   Head Office Sanction Queue
/state/reports                     Consolidated MIS & Export

/finance                           Finance & Bank Portal Dashboard
/finance/bank-queue                Partner Bank Appraisal Workspace
/finance/sanctions                 Sanction & Component Reconciliation
/finance/disbursements             Disbursement Tranches & Repayment

/training                          Training Officer & Beneficiary Management
/training/batches                  Batches, Attendance & Completion
/training/provider                 Training Provider Portal & Empanelment

/admin                             Super Admin Overview
/admin/users                       Users, Roles & Permissions
/admin/schemes                     Scheme & Versioned Form Configuration
/admin/masters                     Districts, Officers, Banks & Notices
/admin/audit                       Immutable Audit Log Viewer (Auditor read-only)
/admin/data-migration              Legacy Data Migration Dry-Run Demo (2001–2026)
/admin/settings                    System Settings & Demo Data Reset
```
