# UKBVVN Government Portal — Bilingual QA Report (`hi` / `en`)

**Audit Date:** 19 December 2026  
**Default Locale:** Hindi (`hi`)  
**Switchable Locale:** English (`en`)

---

## 1. Translation Dictionary Parity

| Metric | Hindi (`messages/hi.json`) | English (`messages/en.json`) | Parity |
|---|---|---|---|
| Flattened leaf keys | **251** | **251** | **100%** |
| Missing in `hi.json` | 0 | — | Clean |
| Missing in `en.json` | — | 0 | Clean |

## 2. Hardcoded String Audit & Fixes Applied

During Phase 1 QA, the following hardcoded English strings were identified and converted to bilingual `hi` / `en` rendering:
1. `src/app/admin/users/page.tsx`: `"Email (Demo)"`, `"HQ / State"`, `"Active"` / `"Inactive"` badge.
2. `src/app/finance/disbursements/page.tsx`: Component select options (`"Bank Loan"`, `"Margin Money"`, `"Grant / Subsidy"`) and `"Amount (INR)"` placeholder.
3. `src/app/state/approvals/page.tsx`: `"Margin Money: Budget Hold"` badge.
4. `src/app/not-found.tsx` & `src/app/error.tsx`: Created with bilingual Hindi/English copy.
5. `src/components/layout/GovShell.tsx`: Added dynamic `document.documentElement.lang = locale` sync so `<html lang="hi">` / `<html lang="en">` stays accurate for screen readers and Devanagari line-height styling (`:lang(hi) { line-height: 1.6 }`).

## 3. Language Switching State Preservation

- Language state (`locale`) lives inside Zustand (`usePortalStore`).
- Dynamic form inputs (`DynamicFormEngine.tsx`) live in local React component state (`values`, `docs`, `errors`).
- Switching between **हिन्दी** and **English** updates labels, placeholders, validation messages, breadcrumbs, navigation, and status badges **without unmounting the form or losing entered data**.

## 4. Font Rendering Verification

- Stack configured in `src/app/globals.css`: `"Inter", "Noto Sans Devanagari", "Nirmala UI", "Mangal", system-ui, -apple-system, sans-serif`.
- Online environments fetch `Inter` & `Noto Sans Devanagari` via `<link>`; offline/air-gapped government ITDA environments fall back cleanly to Windows `Nirmala UI` / `Mangal` without blocking `next build`.
- **Remaining Low Item:** `@next/next/no-page-custom-font` ESLint warning on `layout.tsx` (intentional to avoid offline build failure from `next/font/google`).
