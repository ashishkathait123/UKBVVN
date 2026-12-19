# UKBVVN — Bilingual Test Results (`hi` / `en`)

- **Dictionary Parity:** `messages/hi.json` = **251**, `messages/en.json` = **251** (`diff = 0`)
- **Live Browser Switch (`अ / A`):** Verified on `/` (`01-home-hi-desktop.png` ↔ `02-home-en-desktop.png`) — `<html lang>` updates cleanly (`hi` ↔ `en`).
- **Mid-Form State Preservation (Live Browser):** Typed `"Test Enterprise Demo"` into `/applicant/applications/new?scheme=PM_AJAY_IND`, toggled language `en → hi`, verified exact input value preserved (`PASS`).
- **Devanagari Typography:** Visually verified in Chrome screenshots — crisp rendering, no clipped glyphs.
