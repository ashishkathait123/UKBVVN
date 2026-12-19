"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { formatCurrencyINR } from "@/lib/utils";

export default function StateSchemesPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  return (
    <GovShell mode="state">
      <PageHeader title={dict.nav.schemeAnalytics} />
      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">{dict.common.scheme}</th>
              <th className="px-4 py-3">{dict.common.total}</th>
              <th className="px-4 py-3">{dict.officer.pendingCount}</th>
              <th className="px-4 py-3">{dict.statuses.approved}</th>
              <th className="px-4 py-3">{dict.finance.totalRequested}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {summary.byScheme.map((row) => {
              const s = schemes.find((x) => x.code === row.schemeCode);
              return (
                <tr key={row.schemeCode}>
                  <td className="px-4 py-3 font-semibold">{tField(s?.name, locale) || row.schemeCode}</td>
                  <td className="px-4 py-3">{row.total}</td>
                  <td className="px-4 py-3">{row.pending}</td>
                  <td className="px-4 py-3">{row.approved}</td>
                  <td className="px-4 py-3 font-medium">{formatCurrencyINR(row.cost, locale)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </GovShell>
  );
}
