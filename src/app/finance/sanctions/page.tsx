"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { calculateFundingGap } from "@/services/mock/dashboard.service";
import { formatCurrencyINR } from "@/lib/utils";

export default function SanctionsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);

  const fundedApps = applications.filter((a) => a.funding);

  return (
    <GovShell mode="finance">
      <PageHeader title={dict.nav.sanctions} />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{locale === "hi" ? "स्वीकृत लागत" : "Approved Cost"}</th>
                <th className="px-4 py-3">{dict.finance.totalBankSanctioned}</th>
                <th className="px-4 py-3">{dict.finance.totalMarginMoney}</th>
                <th className="px-4 py-3">{dict.finance.totalGrant}</th>
                <th className="px-4 py-3">{locale === "hi" ? "लाभार्थी अंश" : "Beneficiary"}</th>
                <th className="px-4 py-3">{locale === "hi" ? "समाधान स्थिति" : "Reconciliation"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fundedApps.map((a) => {
                const f = a.funding!;
                const rec = calculateFundingGap({
                  approvedCost: f.approvedProjectCost,
                  bankSanctioned: f.bankLoanSanctioned,
                  marginMoney: f.marginMoneyLoan,
                  grant: f.governmentGrant,
                  beneficiaryContribution: f.beneficiaryContribution,
                });
                return (
                  <tr key={a.id}>
                    <td className="px-4 py-3 font-mono font-semibold text-[#112169]">{a.referenceNumber}</td>
                    <td className="px-4 py-3">{formatCurrencyINR(f.approvedProjectCost, locale)}</td>
                    <td className="px-4 py-3">{formatCurrencyINR(f.bankLoanSanctioned, locale)}</td>
                    <td className="px-4 py-3">{formatCurrencyINR(f.marginMoneyLoan, locale)} ({f.marginMoneyStatus})</td>
                    <td className="px-4 py-3">{formatCurrencyINR(f.governmentGrant, locale)} ({f.grantStatus})</td>
                    <td className="px-4 py-3">{formatCurrencyINR(f.beneficiaryContribution, locale)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={rec.isReconciled ? "green" : "amber"}>
                        {rec.isReconciled ? dict.finance.reconciled : `${dict.finance.fundingGap}: ${formatCurrencyINR(rec.gap, locale)}`}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </GovShell>
  );
}
