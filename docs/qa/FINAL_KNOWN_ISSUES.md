# UKBVVN — Final Known Issues (Phase 4)

- **Critical defects:** `0`
- **High defects:** `0`
- **Medium defects:** `0`
- **Low defects:** `2`
  1. `L-01`: `position: fixed` cookie consent bar stitches across the middle of Playwright `fullPage: true` PNG captures (normal browser behavior, not visible overlap during normal scroll).
  2. `L-02`: `@next/next/no-page-custom-font` ESLint warning in `layout.tsx` (kept intentionally for offline/air-gapped build resilience).
- **Pending Department Decisions:** All Version 5.0 policy questions (`Q-01..Q-20`, `WQ-01..WQ-08`, `FQ-01..FQ-12`) remain documented in `ASSUMPTIONS_AND_OPEN_QUESTIONS.md`.
