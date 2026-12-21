# UKBVVN — Department Clarification (Serial Nos. 14–19) Scope Mapping

**Date:** 21 December 2026

| Requirement Area | Prototype Scope (Current Frontend) | Production Scope (Post-Award Backend / ITDA) |
|---|---|---|
| **Bilingual Portal (`hi`/`en`)** | Full UI dictionary parity (`252/252` keys), `अ / A` switcher, preserved form state, Devanagari fonts | Server-rendered bilingual PDFs (`WeasyPrint`), localized SMS/email templates |
| **Role Hierarchy & Capacity** | `12` demo personas + `capacity.ts` baseline (`26` District + `95` Block ASWO + `10` HQ = `131` planned admin accounts vs `2,000` annual applicants) | Django RBAC + office jurisdiction scoping + MFA for privileged officers |
| **Legacy Migration (2001–2026)** | `/admin/data-migration` interactive CSV dry-run demo with mapping, duplicates & invalid row report | Full profiling, cleansing, deduplication & idempotent ETL of ~50,000 records with source-owner sign-off |
| **Notifications & Ack** | Unique `UKBVVN-*` demo refs, printable receipt, portal inbox, bilingual template previews (`sms_mock`/`email_mock`) | Department-approved SMS/email gateway, sender ID, DLT templates & delivery callbacks |
| **Payment & Bank H2H** | Simulated Payment Gateway & Bank H2H status panel, partial sanction gap alert, manual UTR tranche recorder | Payment gateway checkout, bank MoU, signed H2H/API adapters, idempotent webhooks & ledger reconciliation |
| **Security & Safe to Host** | Frontend demo RoleGuard, masked Aadhaar (`XXXX-XXXX-NNNN`), upload MIME/size checks, read-only audit view | VAPT via CERT-In empanelled auditor, finding remediation, retest & Safe-to-Host certificate |
| **Hosting & Deployment** | Local Next.js prototype (Node 24) | Hybrid deployment model per GeM bid with ITDA State Data Centre provisioning |
