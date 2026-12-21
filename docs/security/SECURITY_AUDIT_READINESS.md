# UKBVVN — Security Audit & Safe-to-Host Readiness

**Date:** 21 December 2026  
**Status:** Pre-Production Readiness Checklist (**NO security certification or Safe-to-Host status is claimed for this frontend prototype.**)

## 1. Confirmed Department Requirements (Clarifications 14–19)

1. Security audit through a **CERT-In empanelled auditor**.
2. Full remediation of reported vulnerabilities and retest.
3. Formal **Safe to Host** certification prior to production go-live.

## 2. Prototype Controls Already Demonstrated

- Frontend demo **RoleGuard** restricting portal routes across 12 personas (`MODE_ALLOWED_ROLES`).
- **Auditor read-only** route scoping (`/admin` & `/admin/audit` only).
- **Masked sensitive identifiers** (`XXXX-XXXX-NNNN` format; synthetic demo values only).
- Client-side **file type & size checks** (PDF/JPG/PNG, max 5 MB).
- **Zero hardcoded secrets/credentials** in source code; `.env*` ignored in `.gitignore`.
- **Append-only audit log view** recording demo login, submissions, deficiencies, approvals, disbursements, and rule version changes.

## 3. Mandatory Production Controls (Backend Phase)

| Control Area | Production Requirement |
|---|---|
| Authentication & MFA | Server-side auth, OTP rate limiting/lockout, mandatory MFA for officer/admin/bank/finance accounts |
| Authorization | Server-side RBAC + jurisdiction scoping (district/block/branch/case) on every API & file download |
| Upload Security | Server-side MIME/magic-byte check, malware scanning, quarantine, randomized private object keys, short-lived signed URLs |
| Data Protection | TLS 1.2/1.3, encryption at rest, key rotation, no full Aadhaar/OTP/secrets in logs or exports |
| Web/API Hardening | OWASP Top 10 protections, CSRF, XSS, SQLi, SSRF, IDOR/BOLA prevention, rate limits, security headers |
| Payment & Bank H2H | Signed webhooks/mTLS, idempotency keys, replay protection, maker-checker approval before release |
| Audit & Compliance | Tamper-evident append-only audit logs, DPDP Act applicability review, CERT-In VAPT + remediation + Safe-to-Host certificate |
