"use client";

import { useState } from "react";
import { Landmark, ShieldAlert } from "lucide-react";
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
      <PageHeader
        title={dict.nav.disbursements}
        subtitle={
          locale === "hi"
            ? "भुगतान गेटवे एवं बैंक Host-to-Host (H2H) संवितरण सिमुलेशन — कोई वास्तविक लेनदेन जुड़ा नहीं है।"
            : "Payment Gateway & Bank Host-to-Host (H2H) disbursement simulation — no live transactions connected."
        }
      />

      {/* Simulated Payment Gateway & Bank H2H Status Banner (Clarifications 14–19) */}
      <Card className="mb-6 border-l-4 border-l-[#c8102e] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-bold text-[#112169]">
            <Landmark className="h-4 w-4" />
            {locale === "hi" ? "भुगतान गेटवे एवं बैंक H2H एकीकरण स्थिति" : "Payment Gateway & Bank H2H Integration Status"}
          </h2>
          <Badge variant="amber">{dict.common.simulated}</Badge>
        </div>
        <div className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-500">{locale === "hi" ? "पेमेंट गेटवे स्थिति" : "Payment Gateway Status"}</div>
            <div className="mt-1 font-bold text-amber-800">{locale === "hi" ? "सिम्युलेटेड (Mock Sandbox)" : "Simulated (Mock Sandbox)"}</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-500">{locale === "hi" ? "पेमेंट संदर्भ (प्लेसहोल्डर)" : "Payment Ref Placeholder"}</div>
            <div className="mt-1 font-mono font-semibold text-[#112169]">PG-DEMO-XXXX-2026</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-500">{locale === "hi" ? "बैंक H2H चैनल" : "Bank H2H Channel"}</div>
            <div className="mt-1 font-bold text-amber-800">{locale === "hi" ? "एकीकरण लंबित (मैन्युअल फ़ॉलबैक)" : "Pending MoU / API (Manual Fallback)"}</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-500">{locale === "hi" ? "बैंक लेनदेन / UTR" : "Bank Txn / UTR"}</div>
            <div className="mt-1 font-mono font-semibold text-[#112169]">UTR-DEMO-XXXX</div>
          </div>
        </div>
        <p className="mt-2.5 flex items-center gap-1.5 text-[11px] text-slate-500">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-700" />
          {locale === "hi"
            ? "प्रत्यक्ष भुगतान गेटवे व बैंक H2H एकीकरण विभागीय MoU, API स्पेसिफिकेशन और सैंडबॉक्स प्रमाणपत्र मिलने के बाद ही बैकएंड में जोड़ा जाएगा।"
            : "Live payment gateway and bank H2H APIs require departmental MoU, signed API specs, and sandbox credentials during backend implementation."}
        </p>
      </Card>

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
                <th className="px-4 py-3">{locale === "hi" ? "घटक" : "Component"}</th>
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
