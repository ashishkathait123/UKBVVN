# UKBVVN — Phase 4 Bugs & Fixes Log

| ID | Severity | Finding | Fix Applied | Re-Test Result |
|---|---|---|---|---|
| **BUG-P4-01** | Low | Recharts `PieChart` on `/state` appeared mid-animation during fast load/screenshot capture. | Added `isAnimationActive={false}` to `<Bar>` and `<Pie>` in `src/app/state/page.tsx`. | **FIXED** (`10-state-dashboard.png` verified) |
| **BUG-P4-02** | Low (Test) | Playwright strict-mode locator collisions and 30s timeout on 43-route loop. | Scoped assertions with `.first()` and set `test.setTimeout(120_000)` in `tests/e2e/ukbvvn.spec.ts`. | **FIXED** (`7/7 PASS`) |
