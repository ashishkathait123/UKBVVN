# UKBVVN — Official Uttarakhand Government Branding Consistency Report

**Audit Date:** 19 December 2026  
**Logo Reference:** `public/images/uttarakhand-govt-logo.png` (user-supplied Uttarakhand Government emblem)

## 1. Approved Palette Tokens (`src/app/globals.css`)

| Role | Token | Hex Value | Usage |
|---|---|---|---|
| Primary Navy | `--gov-navy` | `#112169` | Headings, active nav underline, primary buttons, sidebar headers, hero band, chart primary |
| Dark Navy | `--gov-navy-dark` | `#0B1648` | Button hover states, footer deep base, dark scrims |
| Crimson Accent | `--gov-crimson` | `#C8102E` | Top/bottom divider bars, *"उत्तराखण्ड शासन | समाज कल्याण विभाग"* eyebrow, Alert/Notice pill, focus ring in High-Contrast mode |
| Light Background | `--gov-bg-light` | `#EEF2FB` | Page canvas, subtle card hover states, scrollbar track |
| Secondary Background | `--gov-bg-secondary` | `#E4EAF8` | Service icon circles, persona emblem circle, cookie action buttons |
| White | `--gov-white` | `#FFFFFF` | Header, navigation bar, cards, tables, modals |

## 2. Audit & Unification Summary

- **Legacy files detected:** `40` files contained conflicting legacy colors (`#0f2c59`, `#0e2d5c`, `#091d3d`, `#1e4b8f`, `#1a4f96`, `#f5f7fa`, `#f8f6f6`, `#f4f6fb`, `gov-maroon`).
- **Files updated:** **42 TSX files + `src/app/globals.css`**.
- **Button hover & chart palette polished:** Fixed `primitives.tsx` primary button hover (`hover:bg-[#0b1648]`) and updated `state/page.tsx` Recharts colors to include `#112169`, `#0b1648`, `#c8102e`, `#15803d`, `#d97706`.
- **Legacy colors remaining across `src/`:** **`0` files**.
- **Business logic, workflows, source field IDs, mock data, and routes changed:** **`0`**.
- **Active `.next` cache:** **Preserved untouched** (did not run `next build` while `npm run dev` may be running).

## 3. Verification Status & Remaining Visual Notes

- **TypeScript (`tsc --noEmit`):** Verified cleanly (0 errors).
- **Automated browser screenshots:** Not captured inside this offline sandbox (`Playwright` unavailable — `E403 Forbidden`). Inspect `http://localhost:3000` locally across desktop, tablet, and mobile viewports.
- **Minor CSS class alias:** `.maroon-scroll` class name is kept alongside `.gov-scroll` in `globals.css` as a non-breaking alias styled in `#112169` / `#eef2fb`.
