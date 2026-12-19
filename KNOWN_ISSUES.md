# UKBVVN Government Portal — Known Issues Register

**Last Updated:** 19 December 2026

| ID | Severity | Area | Description | Status | Mitigation / Next Step |
|---|---|---|---|---|---|
| **ISS-01** | **High** | Security / RBAC | Portal pages previously had no role-based access guard for demo role switching. | **FIXED** | Added `MODE_ALLOWED_ROLES` demo guard in `src/components/layout/GovShell.tsx` across all 7 portals (frontend-only disclaimer included). |
| **ISS-02** | **High** | SSR / Hydration | Zustand `localStorage` persistence could trigger React hydration warnings when persisted locale/role differed from SSR defaults. | **FIXED** | Added `mounted` guard + `document.documentElement.lang` sync in `GovShell.tsx`. |
| **ISS-03** | **Medium** | Error & 404 Handling | Missing custom bilingual `not-found.tsx` and `error.tsx`. | **FIXED** | Added `src/app/not-found.tsx` and `src/app/error.tsx`. |
| **ISS-04** | **Medium** | Navigation UX | Portal subpages lacked breadcrumb trails. | **FIXED** | Added automatic bilingual `<nav aria-label="Breadcrumb">` in `GovShell.tsx`. |
| **ISS-05** | **Medium** | Bilingual Polish | Minor hardcoded English strings remained in `admin/users`, `finance/disbursements`, and `state/approvals`. | **FIXED** | Replaced with localized strings / dictionary references. |
| **ISS-06** | **Medium** | Automated Browser QA | Playwright cannot be installed inside this offline sandbox (`403 Forbidden`). | **Open (Env)** | Run Playwright locally once online, or test interactively via `npm run dev`. |
| **ISS-07** | **Low** | ESLint Font Warning | `@next/next/no-page-custom-font` warning in `src/app/layout.tsx`. | **Accepted** | Intentional so production builds succeed in offline/air-gapped environments without `next/font/google` fetch failures. |
| **ISS-08** | **Low** | Demo Persistence | All data lives in browser `localStorage`; real file binaries are not persisted across full page reloads (metadata only). | **By Design** | Backend object storage & PostgreSQL will be introduced in production phase. |
