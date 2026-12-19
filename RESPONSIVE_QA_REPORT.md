# UKBVVN Government Portal — Responsive QA Report

**Audit Date:** 19 December 2026  
**Approach:** Tailwind CSS 4 responsive breakpoint audit (`sm`, `md`, `lg`, `xl`). Live browser screenshot capture pending outside offline sandbox.

| Viewport | Layout Behaviour Audited | Status |
|---|---|---|
| **Desktop (1280px–1440px+)** | Two-level white header with inline search, full horizontal maroon-underlined nav with dark dropdowns, edge-to-edge hero carousel, 3-column MSME section (`5 / 3 / 4` grid), deep maroon 6-tile services band, 4-column footer | Code Verified |
| **Tablet (768px–1023px)** | Compact identity bar, collapsible portal sidebar drawer, responsive 2–3 column card grids, horizontal scroll wrappers on data tables (`overflow-x-auto`) | Code Verified |
| **Mobile (375px–639px)** | Stacked identity header with hamburger menu containing search & nav links, stacked hero carousel controls, single-column forms & cards, wrapped cookie consent buttons (`flex-wrap`), bottom padding (`pb-16`) so cookie bar doesn't overlap footer content | Code Verified |
