"use client";

import Link from "next/link";
import { Building2, CheckCircle2, ClipboardCheck, FileText } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, KpiCard, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { formatCurrencyINR } from "@/lib/utils";

export default function DistrictDashboardPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  return (
    <GovShell mode="district">
      <PageHeader
        title={dict.nav.districtPortal}
        subtitle={
          locale === "hi"
            ? "जनपद-स्तरीय आवेदन, लंबित सत्यापन और समिति निगरानी।"
            : "District-wise applications, verification queues, and committee monitoring."
        }
        actions={
          <Link href="/district/reports">
            <Button variant="outline">{dict.nav.reports}</Button>
          </Link>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={dict.home.statsTotalApps} value={summary.total} icon={<FileText className="h-5 w-5" />} tone="navy" />
        <KpiCard label={dict.officer.pendingCount} value={summary.pending} icon={<ClipboardCheck className="h-5 w-5" />} tone="amber" />
        <KpiCard label={dict.statuses.approved} value={summary.approved} icon={<CheckCircle2 className="h-5 w-5" />} tone="green" />
        <KpiCard label={dict.finance.totalRequested} value={formatCurrencyINR(summary.totalProjectCost, locale)} icon={<Building2 className="h-5 w-5" />} tone="blue" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "जनपद-वार सारांश (उत्तराखण्ड)" : "District-Wise Summary (Uttarakhand)"}
          </h2>
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-3 py-2">{dict.common.district}</th>
                <th className="px-3 py-2">{dict.common.total}</th>
                <th className="px-3 py-2">{dict.officer.pendingCount}</th>
                <th className="px-3 py-2">{dict.statuses.approved}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.byDistrict.map((d) => (
                <tr key={d.code}>
                  <td className="px-3 py-2 font-semibold">{locale === "hi" ? d.hi : d.en}</td>
                  <td className="px-3 py-2">{d.total}</td>
                  <td className="px-3 py-2">{d.pending}</td>
                  <td className="px-3 py-2">{d.approved}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-bold text-[#112169]">{dict.nav.committee}</h2>
            <Link href="/district/committee" className="text-xs text-[#112169] hover:underline">
              {dict.common.view} →
            </Link>
          </div>
          <div className="space-y-2.5">
            {applications
              .filter((a) => ["committee_pending", "committee_deferred"].includes(a.status))
              .map((a) => (
                <div key={a.id} className="flex items-center justify-between rounded border border-slate-200 p-3 text-xs">
                  <div>
                    <div className="font-mono font-bold text-[#112169]">{a.referenceNumber}</div>
                    <div className="text-slate-600">{a.applicantName} • {a.projectTitle}</div>
                  </div>
                  <StatusBadge status={a.status} locale={locale} />
                </div>
              ))}
          </div>
        </Card>
      </div>
    </GovShell>
  );
}
