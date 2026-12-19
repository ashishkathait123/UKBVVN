"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { formatCurrencyINR } from "@/lib/utils";

export default function StateDistrictsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  return (
    <GovShell mode="state">
      <PageHeader title={dict.nav.districtCompare} />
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
