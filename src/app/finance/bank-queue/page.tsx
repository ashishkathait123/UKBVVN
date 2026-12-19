"use client";

import { useState } from "react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { formatCurrencyINR, generateDemoId } from "@/lib/utils";
import { calculateFundingGap } from "@/services/mock/dashboard.service";

export default function BankQueuePage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const updateApplicationStatus = usePortalStore((s) => s.updateApplicationStatus);
  const dict = getDictionary(locale);

  const [sanctionAmounts, setSanctionAmounts] = useState<Record<string, string>>({});
  const queue = applications.filter((a) =>
    ["forwarded_to_bank", "bank_appraisal", "partially_approved"].includes(a.status)
  );

  const handleBankDecision = (appId: string, requestedCost: number, requestedBank: number, action: "approve" | "partial" | "reject") => {
    const customAmt = Number(sanctionAmounts[appId] ?? (action === "partial" ? Math.round(requestedBank * 0.75) : requestedBank));
    const margin = Math.round(requestedCost * 0.2);
    const grant = Math.round(requestedCost * 0.2);
    const contrib = Math.max(0, requestedCost - customAmt - margin - grant);

    if (action === "reject") {
      updateApplicationStatus({
        appId,
        toStatus: "rejected",
        action: "bank_reject",
        reasonCode: "BANK_CREDIT_DECLINE",
        nextOwnerRole: "district_officer",
        remarkHi: "बैंक द्वारा ऋण आवेदन अस्वीकृत (सिम्युलेटेड)।",
        remarkEn: "Loan application declined by bank (Simulated).",
      });
      toast.info(dict.statuses.rejected);
      return;
    }

    const toStatus = action === "partial" || customAmt < requestedBank ? "partially_approved" : "sanctioned";
    updateApplicationStatus({
      appId,
      toStatus,
      action: toStatus === "partially_approved" ? "bank_partial_sanction" : "bank_sanction",
      nextOwnerRole: "finance_officer",
      remarkHi: `बैंक ऋण ₹${customAmt.toLocaleString("en-IN")} स्वीकृत (सिम्युलेटेड)।`,
      remarkEn: `Bank loan ₹${customAmt.toLocaleString("en-IN")} sanctioned (Simulated).`,
      funding: {
        requestedProjectCost: requestedCost,
        approvedProjectCost: requestedCost,
        bankLoanRequested: requestedBank,
        bankLoanSanctioned: customAmt,
        marginMoneyLoan: margin,
        marginMoneyStatus: "approved",
        governmentGrant: grant,
        grantStatus: "approved",
        beneficiaryContribution: contrib,
        bankInterestRate: 9.5,
        repaymentFrequency: "monthly",
        sanctionDate: "2026-12-19",
        bankSanctionRef: generateDemoId("BANK/DEMO"),
      },
    });
    toast.success(dict.officer.actionSuccess);
  };

  return (
    <GovShell mode="finance">
      <PageHeader
        title={dict.nav.bankQueue}
        subtitle={locale === "hi" ? "साझेदार बैंक मूल्यांकन — पूर्ण स्वीकृति, आंशिक स्वीकृति (अंतर जांच) एवं अस्वीकृति।" : "Partner bank appraisal — full sanction, partial sanction (gap detection), and rejection."}
      />

      <div className="space-y-4">
        {queue.length === 0 ? (
          <Card className="p-8 text-center text-sm text-slate-500">{dict.common.noData}</Card>
        ) : (
          queue.map((app) => {
            const reqBank = app.funding?.bankLoanRequested || Math.round(app.projectCost * 0.6);
            const gapInfo = app.funding
              ? calculateFundingGap({
                  approvedCost: app.funding.approvedProjectCost,
                  bankSanctioned: app.funding.bankLoanSanctioned,
                  marginMoney: app.funding.marginMoneyLoan,
                  grant: app.funding.governmentGrant,
                  beneficiaryContribution: app.funding.beneficiaryContribution,
                })
              : null;

            return (
              <Card key={app.id} className="p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#112169]">{app.referenceNumber}</span>
                      <StatusBadge status={app.status} locale={locale} />
                      <Badge variant="amber">{dict.common.simulated}</Badge>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">{app.applicantName} — {app.projectTitle}</h3>
                    <p className="text-xs text-slate-600">
                      {dict.finance.totalRequested}: {formatCurrencyINR(app.projectCost, locale)} | {locale === "hi" ? "अनुरोधित बैंक ऋण:" : "Requested Bank Loan:"} {formatCurrencyINR(reqBank, locale)}
                    </p>
                  </div>
                </div>

                {gapInfo && !gapInfo.isReconciled && (
                  <div className="rounded border border-amber-300 bg-amber-50 p-2 text-xs text-amber-950">
                    {dict.finance.mismatch}: {dict.finance.fundingGap} = {formatCurrencyINR(gapInfo.gap, locale)}
                  </div>
                )}

                <div className="flex flex-wrap items-end gap-3 pt-2 border-t border-slate-100">
                  <div>
                    <label className="mb-1 block text-[11px] font-medium text-slate-600">{dict.finance.sanctionAmount}</label>
                    <Input
                      type="number"
                      className="h-9 w-44 text-xs"
                      value={sanctionAmounts[app.id] ?? String(reqBank)}
                      onChange={(e) => setSanctionAmounts((p) => ({ ...p, [app.id]: e.target.value }))}
                    />
                  </div>
                  <Button size="sm" variant="success" onClick={() => handleBankDecision(app.id, app.projectCost, reqBank, "approve")}>
                    {dict.officer.actionApprove}
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => handleBankDecision(app.id, app.projectCost, reqBank, "partial")}>
                    {dict.statuses.partially_approved}
                  </Button>
                  <Button size="sm" variant="danger" onClick={() => handleBankDecision(app.id, app.projectCost, reqBank, "reject")}>
                    {dict.officer.actionReject}
                  </Button>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </GovShell>
  );
}
