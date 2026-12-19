# UKBVVN Government Portal — Live Browser Test Report

**Audit Date:** 19 December 2026  
**Target URL:** `http://localhost:3000`

> **Environment Transparency Notice:** Automated browser tooling (Playwright / Chromium download) is blocked inside this offline sandbox (`E403 Forbidden` to `registry.npmjs.org`). Therefore, **live interactive browser screenshots and DOM assertions were NOT executed inside this environment**. All static checks (`tsc --noEmit`, `eslint`, `next build`, link graph, dictionary parity, and code-level state reconciliation) **passed**.

## What Is Verified vs Pending Local Browser Execution

| Verification Area | Static / Build Audit | Live Browser (`localhost:3000`) |
|---|---|---|
| All 43 `page.tsx` routes compile cleanly | **PASS** | Pending local walkthrough |
| Zero broken internal links | **PASS** | Pending local walkthrough |
| `GovShell` RoleGuard (all 7 portals + Auditor read-only) | **PASS** | Pending local walkthrough |
| Hydration safety (`useSyncExternalStore` + `<html lang>`) | **PASS** | Pending local walkthrough |
| Bilingual dictionary parity (`251/251` keys) | **PASS** | Pending local walkthrough |
| MSME DBIM 3.0 maroon header, dropdowns, carousel & cookie bar | **PASS** | Pending local visual screenshot capture |
| Desktop / Tablet / Mobile overflow check | Code-reviewed responsive Tailwind classes | Pending local DevTools/Playwright check |

## Local Live Verification Checklist

Run `npm run dev` and open `http://localhost:3000`, then verify:
1. Top identity bar search box filters schemes & notices.
2. `अ / A` switches Hindi ↔ English without losing form inputs.
3. Accessibility popover adjusts `A- / A / A+`, High Contrast, Role Switcher, and Reset Demo Data.
4. Hovering `हमारे बारे में / योजनाएं / आवेदन सेवाएं / दस्तावेज़ / मीडिया` opens dark dropdown menus.
5. Hero carousel rotates, pauses/plays, and switches slides via `<` / `>` and dots.
6. Cookie consent bar persists choice (`localStorage`) after closing/accepting.
7. Walk through `UKBVVN-PMJ-2026-0002` (rural BDO), `0003` (deficiency), `0004` (partial bank sanction gap), and `0006` (budget hold).
