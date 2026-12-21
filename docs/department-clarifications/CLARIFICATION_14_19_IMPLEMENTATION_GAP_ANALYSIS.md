# UKBVVN — Department Clarification (Serial Nos. 14–19) Implementation Gap Analysis

**Date:** 21 December 2026  
**Project:** `C:\Users\ashish kathait\Downloads\UKBVVN\`  
**Baseline:** Version 5.0 Technical Architecture + Clarifications Serial Nos. 14–19

## Gap Classification Matrix

| # | Confirmed Department Requirement | Previous State | Classification | Prototype Action / Production Dependency |
|---|---|---|---|---|
| 1 | Bilingual English (`en`) and Hindi (`hi`) portal & admin modules | Implemented (`251/251` keys before update; dynamic `<html lang>`, Devanagari fonts) | **Already implemented** | Added `nav.dataMigration` (`252/252` keys parity). |
| 2 | Applicants can submit and track applications | Implemented (`/applicant/*`, `DynamicFormEngine`, timeline, ack receipt) | **Already implemented** | Preserved intact; added bilingual SMS/email templates preview on `/applicant/notifications`. |
| 3 | District & State officials review, verify, forward, approve or raise objections | Implemented (`/officer`, `/district`, `/district/committee`, `/state/approvals`) | **Already implemented** | Backend DRF permission enforcement required in production. |
| 4 | Administrative user distribution: 26 District (`13×2`), 95 Block ASWO, 10 HQ (subject to change); ~2,000 annual applicants | Demo personas existed (`12` accounts), capacity counts not formalized in UI/config | **Partially implemented → Enhanced** | Created `src/data/mock/capacity.ts` & added confirmed capacity baseline panel on `/admin`. |
| 5 | ~50,000 historical individual records (2001–2026) to be cleaned, mapped & migrated | No migration UI module existed | **Missing in prototype → Added** | Built `/admin/data-migration` (CSV upload, XLSX stub notice, column mapping, validation, duplicates, invalid report, dry-run history). Actual 50k migration is **Production-only**. |
| 6 | SMS/email alerts, acknowledgement numbers, secure uploads, tracking | Acknowledgement, mock SMS/email log, and upload validation existed | **Partially implemented → Enhanced** | Added bilingual SMS/email template previews clearly marked **Demo/Simulated**. Live gateway credentials are **Production-only**. |
| 7 | Payment gateway & bank host-to-host (H2H) loan disbursement integrations | Basic tranche recorder & UTR placeholder existed | **Partially implemented → Enhanced** | Added Payment Gateway & Bank H2H integration status panel on `/finance/disbursements` (simulated only). Live MoU/APIs are **Production-only**. |
| 8 | CERT-In empanelled security audit, remediation & Safe to Host certification | Mentioned in V5.0 docs only | **Production-only** | Created `docs/security/SECURITY_AUDIT_READINESS.md`. No certification claimed. |
| 9 | Hybrid deployment model (GeM bid) with ITDA deployment | Mentioned in V5.0 docs only | **Production-only** | Created `docs/deployment/ITDA_HYBRID_DEPLOYMENT_REQUIREMENTS.md`. |
