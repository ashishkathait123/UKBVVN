import type { ApplicationRecord } from "@/types";
import { MOCK_DISTRICTS } from "@/data/mock/districts";

export interface DashboardSummary {
  total: number;
  drafts: number;
  pending: number;
  deficiency: number;
  approved: number;
  rejected: number;
  disbursedCount: number;
  totalProjectCost: number;
  totalBankSanctioned: number;
  totalMarginMoney: number;
  totalGrant: number;
  totalDisbursedAmount: number;
  byStatus: Array<{ status: string; count: number }>;
  byDistrict: Array<{ code: string; hi: string; en: string; total: number; pending: number; approved: number; projectCost: number }>;
  byScheme: Array<{ schemeCode: string; total: number; approved: number; pending: number; cost: number }>;
}

export function computeDashboardSummary(applications: ApplicationRecord[]): DashboardSummary {
  const statusMap = new Map<string, number>();
  const schemeMap = new Map<string, { total: number; approved: number; pending: number; cost: number }>();

  let drafts = 0;
  let pending = 0;
  let deficiency = 0;
  let approved = 0;
  let rejected = 0;
  let disbursedCount = 0;
  let totalProjectCost = 0;
  let totalBankSanctioned = 0;
  let totalMarginMoney = 0;
  let totalGrant = 0;
  let totalDisbursedAmount = 0;

  for (const app of applications) {
    statusMap.set(app.status, (statusMap.get(app.status) ?? 0) + 1);
    totalProjectCost += app.projectCost || 0;

    if (app.funding) {
      totalBankSanctioned += app.funding.bankLoanSanctioned || 0;
      totalMarginMoney += app.funding.marginMoneyLoan || 0;
      totalGrant += app.funding.governmentGrant || 0;
    }

    for (const d of app.disbursements) {
      if (d.status === "released") totalDisbursedAmount += d.amount;
    }

    const sEntry = schemeMap.get(app.schemeCode) ?? { total: 0, approved: 0, pending: 0, cost: 0 };
    sEntry.total += 1;
    sEntry.cost += app.projectCost || 0;

    if (app.status === "draft") {
      drafts += 1;
    } else if (app.status === "deficiency_raised") {
      deficiency += 1;
      pending += 1;
      sEntry.pending += 1;
    } else if (app.status === "rejected" || app.status === "withdrawn") {
      rejected += 1;
    } else if (["approved", "sanctioned", "disbursement_in_progress", "disbursed", "closed"].includes(app.status)) {
      approved += 1;
      sEntry.approved += 1;
      if (app.status === "disbursed") disbursedCount += 1;
    } else {
      pending += 1;
      sEntry.pending += 1;
    }
    schemeMap.set(app.schemeCode, sEntry);
  }

  const byDistrict = MOCK_DISTRICTS.map((dist) => {
    const distApps = applications.filter((a) => a.districtCode === dist.code);
    return {
      code: dist.code,
      hi: dist.name.hi,
      en: dist.name.en,
      total: distApps.length,
      pending: distApps.filter((a) =>
        ["submitted", "under_scrutiny", "block_verification", "under_verification", "committee_pending", "forwarded_to_bank", "bank_appraisal", "correction_submitted", "deficiency_raised", "duplicate_flagged", "committee_deferred"].includes(a.status)
      ).length,
      approved: distApps.filter((a) =>
        ["approved", "sanctioned", "disbursement_in_progress", "disbursed", "closed"].includes(a.status)
      ).length,
      projectCost: distApps.reduce((acc, a) => acc + (a.projectCost || 0), 0),
    };
  }).filter((d) => d.total > 0);

  return {
    total: applications.length,
    drafts,
    pending,
    deficiency,
    approved,
    rejected,
    disbursedCount,
    totalProjectCost,
    totalBankSanctioned,
    totalMarginMoney,
    totalGrant,
    totalDisbursedAmount,
    byStatus: Array.from(statusMap.entries()).map(([status, count]) => ({ status, count })),
    byDistrict,
    byScheme: Array.from(schemeMap.entries()).map(([schemeCode, v]) => ({ schemeCode, ...v })),
  };
}

export function calculateFundingGap(params: {
  approvedCost: number;
  bankSanctioned: number;
  marginMoney: number;
  grant: number;
  beneficiaryContribution: number;
}) {
  const sum = params.bankSanctioned + params.marginMoney + params.grant + params.beneficiaryContribution;
  return {
    totalSources: sum,
    gap: params.approvedCost - sum,
    isReconciled: Math.abs(params.approvedCost - sum) === 0,
  };
}
