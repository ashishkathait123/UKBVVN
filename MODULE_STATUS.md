# UKBVVN Government Portal — Module Status Tracker

**Last Updated:** 21 December 2026  
**Status:** Clarification 14–19 Prototype Enhancements Complete (**44** routes — preserved original **43** + added `/admin/data-migration`)

| Module | Route(s) | Status | RoleGuard | Bilingual (`hi`/`en`) | Verification |
|---|---|---|---|---|---|
| Requirement Audit & Clarifications 14–19 | `*.md`, `docs/department-clarifications/*`, `docs/deployment/*`, `docs/security/*` | Done | N/A | N/A | V5.0 + Clarifications 14–19 mapped |
| Uttarakhand Govt Branding & Public UI | `src/components/public-site/*`, `uttarakhand-govt-logo.png`, CM & Minister portraits, 3 banner photos, `icon.png` | Done | Public | Yes | Frozen `#112169 / #0B1648 / #C8102E / #EEF2FB / #E4EAF8` |
| App Shell, Breadcrumbs & Hydration | `GovShell.tsx`, `not-found.tsx`, `error.tsx` | Done | Yes | Yes | `useSyncExternalStore` + `<html lang>` sync |
| Bilingual i18n System | `messages/hi.json`, `messages/en.json`, `i18n.ts` | Done | N/A | Yes | **252/252** key parity (`diff=0`) |
| Mock Data, Capacity & Store Layer | `src/data/mock/*` (incl. `capacity.ts`), `dashboard.service.ts`, `usePortalStore.ts` | Done | N/A | Yes | `15/15` actions, `131` planned admin baseline |
| Public Portal Pages | 10 routes | Done | Public | Yes | Live Chrome E2E verified |
| Dynamic Form Engine | `DynamicFormEngine.tsx`, `forms.ts` | Done | Applicant | Yes | `111` unique interactive source IDs |
| Applicant Portal + Notification Templates | `/applicant/*` (9 pages; enhanced `/applicant/notifications`) | Done | Yes | Yes | Bilingual SMS/email templates preview (demo) |
| Officer Portal | `/officer`, `/officer/cases/[id]` | Done | Yes | Yes | Rural BDO routing, doc verification |
| District & Committee Portal | `/district/*` (4 pages) | Done | Yes | Yes | Assignment, quorum guard, CSV export |
| State Administration Portal | `/state/*` (5 pages) | Done | Yes | Yes | Recharts Bar + Pie (`isAnimationActive={false}`), budget hold |
| Finance, Payment Gateway & Bank H2H | `/finance/*` (4 pages; enhanced `/finance/disbursements`) | Done | Yes | Yes | Partial sanction gap + simulated PG/H2H status panel |
| Training & Provider Portal | `/training/*` (3 pages) | Done | Yes | Yes | Separate beneficiary & historical provider workflows |
| Super Admin & Auditor | `/admin/*` (6 pages; added capacity panel) | Done | Yes | Yes | D-12 rule versioning, auditor read-only `/admin/audit`, reset |
| **Legacy Data Migration Demo (2001–2026)** | `/admin/data-migration` *(new)* | Done | Yes (`super_admin`) | Yes | CSV upload, XLSX stub notice, mapping, duplicates, invalid rows, dry-run history |
