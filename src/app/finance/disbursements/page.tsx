"use client";

import { useState } from "react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, Select } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { formatCurrencyINR, formatDate } from "@/lib/utils";

export default function DisbursementsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const recordDisbursement = usePortalStore((s) => s.recordDisbursement);
  const dict = getDictionary(locale);

  const eligibleApps = applications.filter((a) => ["sanctioned", "disbursement_in_progress", "disbursed"].includes(a.status));
  const [selectedAppId, setSelectedAppId] = useState(eligibleApps[0]?.id ?? "");
  const [component, setComponent] = useState<"bank_loan" | "margin_money" | "grant">("margin_money");
  const [amount, setAmount] = useState("25000");
  const [utr, setUtr] = useState("UTR-DEMO-2026-NEW");

  const handleRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAppId || Number(amount) <= 0 || !utr.trim()) {
      toast.error(dict.applicant.validationError);
      return;
    }
    recordDisbursement(selectedAppId, {
      component,
      amount: Number(amount),
      utrReference: utr.trim(),
      releaseDate: new Date().toISOString().slice(0, 10),
      status: "released",
      remarks: { hi: "सिम्युलेटेड किस्त जारी", en: "Simulated tranche released" },
    });
    toast.success(dict.finance.recordTranche);
  };

  const allTranches = applications.flatMap((a) => a.disbursements.map((d) => ({ ...d, ref: a.referenceNumber })));

  return (
    <GovShell mode="finance">
      <PageHeader title={dict.nav.disbursements} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5">
          <Badge variant="amber" className="mb-3">{dict.common.simulated}</Badge>
          <h2 className="mb-3 text-sm font-bold text-[#112169]">{dict.finance.recordTranche}</h2>
          <form onSubmit={handleRecord} className="space-y-3">
            <Select value={selectedAppId} onChange={(e) => setSelectedAppId(e.target.value)}>
              {eligibleApps.map((a) => (
                <option key={a.id} value={a.id}>{a.referenceNumber}</option>
              ))}
            </Select>
            <Select value={component} onChange={(e) => setComponent(e.target.value as "bank_loan" | "margin_money" | "grant")}>
              <option value="bank_loan">{dict.finance.totalBankSanctioned}</option>
              <option value="margin_money">{dict.finance.totalMarginMoney}</option>
              <option value="grant">{dict.finance.totalGrant}</option>
            </Select>
            <Input type="number" min={1} value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={locale === "hi" ? "राशि (₹)" : "Amount (INR)"} />
            <Input value={utr} onChange={(e) => setUtr(e.target.value)} placeholder={dict.finance.utrNumber} />
            <Button type="submit" className="w-full">{dict.common.save}</Button>
          </form>
        </Card>

        <Card className="overflow-hidden lg:col-span-2">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">Component</th>
                <th className="px-4 py-3">{dict.common.amount}</th>
                <th className="px-4 py-3">UTR (Demo)</th>
                <th className="px-4 py-3">{dict.common.date}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {allTranches.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-3 font-mono font-semibold">{t.ref}</td>
                  <td className="px-4 py-3">{t.component}</td>
                  <td className="px-4 py-3 font-semibold">{formatCurrencyINR(t.amount, locale)}</td>
                  <td className="px-4 py-3 font-mono">{t.utrReference}</td>
                  <td className="px-4 py-3">{formatDate(t.releaseDate, locale)}</td>
                  <td className="px-4 py-3"><Badge variant="green">{t.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </GovShell>
  );
}
