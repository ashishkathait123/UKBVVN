"use client";

import { Download } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { downloadCsv, formatCurrencyINR } from "@/lib/utils";

export default function DistrictReportsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  const exportReport = () => {
    downloadCsv(
      "ukbvvn_district_report_demo.csv",
      ["District Code", "District", "Total", "Pending", "Approved", "Project Cost (INR)"],
      summary.byDistrict.map((d) => [d.code, d.en, d.total, d.pending, d.approved, d.projectCost])
    );
  };

  return (
    <GovShell mode="district">
      <PageHeader
        title={dict.nav.reports}
        actions={
          <Button onClick={exportReport}>
            <Download className="h-4 w-4" />
            {dict.common.exportCsv}
          </Button>
        }
      />
      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">{dict.common.district}</th>
              <th className="px-4 py-3">{dict.common.total}</th>
              <th className="px-4 py-3">{dict.officer.pendingCount}</th>
              <th className="px-4 py-3">{dict.statuses.approved}</th>
              <th className="px-4 py-3">{dict.finance.totalRequested}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {summary.byDistrict.map((d) => (
              <tr key={d.code}>
                <td className="px-4 py-3 font-semibold">{locale === "hi" ? d.hi : d.en} ({d.code})</td>
                <td className="px-4 py-3">{d.total}</td>
                <td className="px-4 py-3">{d.pending}</td>
                <td className="px-4 py-3">{d.approved}</td>
                <td className="px-4 py-3 font-medium">{formatCurrencyINR(d.projectCost, locale)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </GovShell>
  );
}
