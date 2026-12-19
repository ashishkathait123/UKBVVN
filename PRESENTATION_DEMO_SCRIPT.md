# UKBVVN — Live Presentation Demo Script (10-Step Walkthrough)

**URL:** `http://localhost:3000`  
**Pre-Demo Step:** Open **Accessibility & Demo** icon (top right of header) → click **डेमो डेटा रीसेट करें / Reset Demo Data**.

| Step | Portal / Route | Demo Role | Talking Point / Live Action |
|---|---|---|---|
| **1** | `/` (Home) | Public | Show official Uttarakhand Govt logo & royal navy/crimson identity, search bar, **अ / A** Hindi↔English toggle, photographic hero carousel (3 real Uttarakhand scenes), Recent Documents, Explore Persona, and deep-navy Citizen Services band. |
| **2** | `/eligibility` | Public | Run pre-check; highlight separated **income amount + period** and draft-rule caveat banner (`WQ-01`). |
| **3** | `/applicant/applications/new` | Applicant | Select `PM-AJAY`, switch Rural → show conditional **BPL / BDO** field, switch Vehicle = Yes → show conditional **Commercial DL (`PA-D5`)**, toggle **अ / A** mid-form without losing inputs! |
| **4** | `/applicant/applications/app-003` | Applicant | Show open deficiency raised by officer (`DOC_UNREADABLE`), submit correction response, and click **Print Receipt**. |
| **5** | `/officer` → `/officer/cases/app-002` | BDO / Officer | Show rural+BPL case routed to BDO vs urban bypass, verify/reject document, raise deficiency or forward to committee. |
| **6** | `/district/committee` | Committee Member | Uncheck **Quorum Met** to show selection guard blocking approval; re-check quorum and forward case to bank. |
| **7** | `/finance/bank-queue` & `/finance/sanctions` | Bank Officer | Show `UKBVVN-JV-2026-0004` partial sanction with automatic **₹20,000 Funding Gap** alert. |
| **8** | `/state` & `/state/approvals` | State Officer | Show live Recharts analytics derived from the same mock records, and `UKBVVN-SES-2026-0006` **Budget Hold** (`D-10`). Export consolidated CSV. |
| **9** | `/training` & `/training/provider` | Training Officer | Show separate beneficiary training applications vs **historical June 2024 provider empanelment** with mandatory eligibility gate (`prov-3` blocked). |
| **10** | `/admin/schemes` & `/admin/audit` | Super Admin → Auditor | Create a new draft rule version (`D-12` demo) and switch to **Auditor (Read-Only)** to verify immutable audit log and blocked access to `/admin/users`. |
