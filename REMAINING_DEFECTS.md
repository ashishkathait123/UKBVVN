# UKBVVN Government Portal — Remaining Defects

**Last Updated:** 19 December 2026

| ID | Severity | Area | Summary | Impact | Resolution Path |
|---|---|---|---|---|---|
| **DEF-01** | **Medium** | Automated Browser QA / Screenshots | Playwright & Chromium cannot be installed in this offline sandbox (`E403 Forbidden`). | Automated desktop/mobile screenshots and live DOM assertions were not captured in-session. | Run `npm run dev` locally to inspect and capture desktop/mobile screenshots. |
| **DEF-02** | **Low** | Font Loading Warning | `@next/next/no-page-custom-font` ESLint warning in `src/app/layout.tsx`. | Non-blocking warning only. | Intentional so `next build` succeeds offline; replace with self-hosted `next/font/local` woff2 files before production. |
| **DEF-03** | **Low** | File Preview Binaries | Document uploads validate MIME/size and record metadata in `localStorage`, not full binary previews across reloads. | Demo file uploads reset binary blobs on refresh. | Wire to ITDA object storage / Django API in backend phase. |

**Critical remaining:** `0`  
**High remaining:** `0`
