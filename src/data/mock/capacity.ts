/**
 * Confirmed Departmental User Distribution & Scale Baseline
 * Source: Department Clarification Serial Numbers 14–19
 * Note: Planning/configuration metadata only — does NOT modify demo login accounts or live data counts.
 */
export const DEPARTMENT_CAPACITY_BASELINE = {
  districtsCount: 13,
  usersPerDistrict: 2,
  districtUsersTotal: 26, // 13 districts × 2
  blockAssistantSocialWelfareUsers: 95,
  hqUsersCount: 10, // subject to change
  totalAdminUsersPlanned: 131, // 26 + 95 + 10
  estimatedAnnualApplicants: 2000, // distinct citizen applicants, NOT admin accounts
  estimatedLegacyRecords2001To2026: 50000, // historical migration scope (2001–2026)
  legacyPeriodLabel: "2001–2026",
  deploymentModel: "Hybrid Deployment (GeM Bid) with ITDA Deployment",
  securityAuditRequirement: "CERT-In Empanelled Audit + Remediation + Safe to Host Certification",
} as const;
