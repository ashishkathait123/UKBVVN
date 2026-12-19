"use client";

import { Download } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { downloadCsv, formatCurrencyINR } from "@/lib/utils";

export default function StateReportsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);

  const exportAll = () => {
    downloadCsv(
      "ukbvvn_consolidated_mis_demo.csv",
      ["Ref", "Scheme", "Version", "District", "Category", "Residence", "Project Cost", "Status"],
      applications.map((a) => [a.referenceNumber, a.schemeCode, a.schemeVersion, a.districtCode, a.category, a.residenceType, a.projectCost, a.status])
    );
  };

  return (
    <GovShell mode="state">
      <PageHeader
        title={dict.nav.reports}
        actions={
          <Button onClick={exportAll}>
            <Download className="h-4 w-4" />
            {dict.common.exportCsv}
          </Button>
        }
      />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{dict.common.scheme}</th>
                <th className="px-4 py-3">{dict.common.district}</th>
                <th className="px-4 py-3">{dict.common.category}</th>
                <th className="px-4 py-3">{dict.common.amount}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-2.5 font-mono font-semibold">{a.referenceNumber}</td>
                  <td className="px-4 py-2.5">{a.schemeCode} ({a.schemeVersion})</td>
                  <td className="px-4 py-2.5">{a.districtCode}</td>
                  <td className="px-4 py-2.5">{a.category}</td>
                  <td className="px-4 py-2.5">{formatCurrencyINR(a.projectCost, locale)}</td>
                  <td className="px-4 py-2.5"><StatusBadge status={a.status} locale={locale} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </GovShell>
  );
}
