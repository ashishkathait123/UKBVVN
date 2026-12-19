# UKBVVN — Bilingual Final QA Report (`hi` / `en`)

**Audit Date:** 19 December 2026

| Check | Result | Evidence |
|---|---|---|
| Dictionary leaf-key parity | **PASS** | `messages/hi.json` = **251**, `messages/en.json` = **251**, difference = **0** |
| Default language | **PASS** | Hindi (`hi`), switchable via **अ / A** header control |
| `<html lang>` dynamic sync | **PASS** | `document.documentElement.lang = activeLocale` in `PublicHeader.tsx` |
| State preservation on switch | **PASS** | Form values stored in React state independent of Zustand `locale` |
| Devanagari font stack | **PASS** | `Inter`, `Noto Sans Devanagari`, `Nirmala UI`, `Mangal` with `:lang(hi) { line-height: 1.6 }` |
| Header, Nav, Carousel, Footer & Cookie Banner | **PASS** | All bilingual with zero hardcoded single-language labels in core navigation |
| Print receipt CSS | **PASS** | `.no-print` hides header/sidebar/cookie bar for clean printable acknowledgement |
| Live Devanagari clipping check | **Local Check Pending** | Inspect `http://localhost:3000` on desktop/mobile (Playwright blocked offline) |
