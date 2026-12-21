# UKBVVN Government Portal — Assumptions & Open Questions

All policy rules, eligibility thresholds, loan limits, subsidy formulas, interest rates, approval hierarchies, and external integrations in this prototype are **illustrative/configurable only**. Nothing is asserted as final government policy without written UKBVVN confirmation.

---

## 1. Critical Source Conflicts Requiring Department Confirmation

| ID | Topic | Conflict / Ambiguity in Source Documents | Prototype Handling |
|---|---|---|---|
| **WQ-01 / Q-05** | Jeevika Avsar Income Period | Official HTML page states "monthly income" with figures ₹55,000 (urban) / ₹40,000 (rural); linked older GO says **annual** income. | Store amount + period (`annual`/`monthly`) separately; show warning badge "Pending Confirmation". |
| **WQ-02** | SC/ST Self-Employment Category | Page heading states SC/ST; body eligibility text says SC only. | Configurable `allowedCategories` array per scheme version. |
| **WQ-03 / Q-06** | Jeevika Avsar Funding Split | Published wording describes 60% bank + 30% margin money + residual 10% (grant up to ₹10,000) alongside "no beneficiary share up to ₹1L" and "10% for ₹1–2L". | Component-level calculator displays clearly labeled *Sample / Pending Approval* values; never locks live policy. |
| **WQ-04** | Grant Ceiling Difference | Older webpage cites ₹10,000 grant; Sep 2022 PM-AJAY GO cites up to ₹50,000 (50% of non-recurring project cost). | Modeled separately per scheme version (`PM_AJAY_IND` vs `SCST_SES`). |
| **WQ-05** | Rural-only BDO Verification | Draft workbook routes rural cases through BDO; PM-AJAY Dec 2022 GO says loan/training projects do not carry village restrictions and urban beneficiaries may apply. | Conditional step controlled by `requiresBdoVerification` flag + `residenceType === 'rural'`. |
| **FQ-02 / V3-SES** | SES Loan Form Title Mismatch | Top header reads "for Divyang", scheme-name line reads "Self Employment Scheme – SC/ST". | Display non-blocking admin/source-note warning; allow configurable categories. |
| **TP-HISTORICAL** | June 2024 Training Provider Notice | `TrainingAdvertisementAdd.pdf` contains July 2024 deadlines, ₹10,000 EMD, and specific bank account details. | Marked as **Historical Notice (2024)**; fictional sample deadlines/EMD only in prototype. |
| **NC-LEGACY** | National Corp Form Terms | Prints age 18–55, two-copy submission, Rs 10 affidavit, and 4% margin-money rate. | Marked as legacy form values requiring current circular confirmation. |
| **PA-DOCS** | PM-AJAY & Other Checklists | Only scanned forms reviewed; document expiry/issuer rules unconfirmed. | Configurable document requirement matrix (`required`, `conditional`, `optional`). |

---

## 2. Prototype Engineering Assumptions

1. **Frontend-only scope:** All CRUD, workflow transitions, authentication, OTP, Aadhaar masking, bank callbacks, notifications, and exports are simulated client-side with `localStorage` persistence.
2. **Backend swap-readiness:** UI components talk strictly to async service functions in `src/services/mock/*.service.ts` returning typed promises matching future `/api/v1/*` DRF resources.
3. **Neutral branding:** No official government emblem, seal, or departmental logo is fabricated; neutral vector/text placeholders are used until authorized assets are supplied.
4. **Synthetic data only:** All applicant names, phone numbers, masked Aadhaar (`XXXX-XXXX-NNNN`), bank references, and financial amounts are 100% synthetic.
5. **Default language:** Hindi (`hi`) is the default initial demo locale, immediately switchable to English (`en`) without losing form state or workflow context.
6. **Uttarakhand geography:** Uses authentic Uttarakhand district names (Dehradun, Haridwar, Nainital, Udham Singh Nagar, Pauri Garhwal, Tehri Garhwal, Almora, Pithoragarh, Chamoli, Rudraprayag, Uttarkashi, Bageshwar, Champawat) with representative sample blocks/tehsils.

---

## 3. Pending Department Decisions Summary (`Q-01..Q-20`, `FQ-01..FQ-12`)

- **Tender & Governance:** Complete 6-page RFP (`Q-01`), Phase 1 active scheme list (`Q-02`), signed PM-AJAY GO applicability (`Q-03`), current approved form versions (`FQ-01`).
- **Eligibility & Finance:** Confirmed age/income/category/project caps (`Q-04`, `FQ-04`), signed worked funding examples for ₹50k/₹1L/₹1.5L/₹2L (`Q-06`), interest rates/tenures (`FQ-05`).
- **Workflow & Authority:** Exact stage order, committee quorum, delegation of financial powers, parallel vs serial bank/HO review (`Q-07`, `Q-08`, `FQ-10`).
- **Integrations & Security:** Aadhaar legal basis & masking (`FQ-03`), bank API vs manual portal (`Q-10`), ITDA hosting stack (`Q-11`), CERT-In VAPT scope (`Q-12`), SMS/email gateway (`Q-16`), existing `ubvvn.in` legacy system & 2001–2026 migration (`Q-13`, `WQ-07`).
- **Training & Procurement:** Active course catalogue (`FQ-08`), provider empanelment scope & current RFP (`FQ-09`).
- **Clarifications 14–19 Resolved Baseline:** Confirmed `131` planned admin accounts (`26` district, `95` block ASWO, `10` HQ*), `~2,000` annual applicants, `~50,000` legacy records (2001–2026), Payment Gateway + Bank H2H integration requirement, CERT-In audit + Safe-to-Host, and GeM Hybrid + ITDA deployment. Exact API specs, MoUs, ITDA sizing, and DLT SMS templates remain pending.
