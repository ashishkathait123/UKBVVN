# UKBVVN — ITDA Hybrid Deployment Requirements (GeM Bid Alignment)

**Date:** 21 December 2026  
**Status:** Planning Baseline — Final specifications require written confirmation from ITDA & UKBVVN.

## 1. Confirmed Deployment Constraint

- **Hybrid Deployment Model:** Per the GeM bid specification, the hybrid deployment model **must remain unchanged**, with **ITDA (Information Technology Development Agency, Uttarakhand)** deployment.
- Do **not** assume unilateral public-cloud-only hosting or Kubernetes unless formally mandated by ITDA.

## 2. Target Reference Architecture

```text
Citizen / Officer Browser
  → Nginx / Approved WAF & SSL/TLS (HTTPS)
  → Next.js 16 Web Application (Frontend)
  → Django REST Framework API (/api/v1/*)
  → PostgreSQL (Primary Transactional Database)
  → Redis + Celery (Async Notifications, PDF/XLSX, Retries)
  → Private Object Storage (Encrypted Documents + Malware Scan)
  → Integration Gateway (SMS, Email, Payment Gateway, Bank H2H)
```

## 3. Sizing Baseline (Clarifications 14–19)

| Dimension | Confirmed Estimate |
|---|---|
| District Admin Users (`13 × 2`) | **26** |
| Block Assistant Social Welfare Users | **95** |
| Corporation HQ Users *(subject to change)* | **10** |
| Total Planned Administrative Users | **131** |
| Estimated Annual Applicants | **2,000 / year** |
| Historical Migration Volume (2001–2026) | **~50,000 individual records** |

## 4. Open ITDA Decisions Required Before Production Cutover

1. Exact compute/RAM/storage allocation & OS baseline for Web, API, DB, and worker nodes.
2. Hybrid network boundary, firewall rules, WAF/load balancer, SSL certificate lifecycle, and VPN access for admins.
3. Approved backup schedule, retention period, RPO/RTO targets, and DR drill process.
4. Outbound connectivity rules for SMS gateway, email SMTP/API, payment gateway, and bank H2H endpoints.
5. Approved monitoring/logging stack and ITDA change-management / release window protocol.
