"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ClipboardCheck, Clock } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, KpiCard, PageHeader, Select, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR, formatDate } from "@/lib/utils";
import { getDistrictByCode } from "@/data/mock/districts";

export default function OfficerQueuePage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);

  const [residenceFilter, setResidenceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const nonDrafts = applications.filter((a) => a.status !== "draft");
  const filtered = nonDrafts.filter((a) => {
    const okRes = residenceFilter === "all" || a.residenceType === residenceFilter;
    const okSt = statusFilter === "all" || a.status === statusFilter;
    return okRes && okSt;
  });

  const pending = nonDrafts.filter((a) =>
    ["submitted", "under_scrutiny", "block_verification", "under_verification", "correction_submitted", "duplicate_flagged"].includes(a.status)
  );
  const returned = nonDrafts.filter((a) => a.status === "deficiency_raised");
  const recommended = nonDrafts.filter((a) =>
    ["recommended", "forwarded_to_bank", "committee_pending"].includes(a.status)
  );

  return (
    <GovShell mode="officer">
      <PageHeader title={dict.officer.queueTitle} subtitle={dict.officer.queueSubtitle} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={dict.officer.pendingCount} value={pending.length} icon={<ClipboardCheck className="h-5 w-5" />} tone="navy" />
        <KpiCard label={dict.officer.returnedCount} value={returned.length} icon={<AlertTriangle className="h-5 w-5" />} tone="amber" />
        <KpiCard label={dict.officer.recommendedCount} value={recommended.length} icon={<CheckCircle2 className="h-5 w-5" />} tone="green" />
        <KpiCard label={dict.officer.overdueCount} value={nonDrafts.filter((a) => a.duplicateFlag).length} icon={<Clock className="h-5 w-5" />} tone="red" />
      </div>

      <Card className="mb-4 flex flex-wrap gap-3 p-4">
        <Select value={residenceFilter} onChange={(e) => setResidenceFilter(e.target.value)} className="w-44">
          <option value="all">{dict.common.all}</option>
          <option value="rural">{dict.common.rural} (BDO)</option>
          <option value="urban">{dict.common.urban}</option>
        </Select>
        <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-56">
          <option value="all">{dict.common.status}: {dict.common.all}</option>
          <option value="block_verification">{dict.statuses.block_verification}</option>
          <option value="under_scrutiny">{dict.statuses.under_scrutiny}</option>
          <option value="deficiency_raised">{dict.statuses.deficiency_raised}</option>
          <option value="correction_submitted">{dict.statuses.correction_submitted}</option>
          <option value="duplicate_flagged">{dict.statuses.duplicate_flagged}</option>
          <option value="committee_pending">{dict.statuses.committee_pending}</option>
        </Select>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{locale === "hi" ? "आवेदक" : "Applicant"}</th>
                <th className="px-4 py-3">{dict.common.scheme}</th>
                <th className="px-4 py-3">{dict.common.district}</th>
                <th className="px-4 py-3">{dict.common.amount}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
                <th className="px-4 py-3">{dict.common.date}</th>
                <th className="px-4 py-3 text-right">{dict.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((app) => {
                const scheme = schemes.find((s) => s.code === app.schemeCode);
                const dist = getDistrictByCode(app.districtCode);
                return (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#112169]">
                      {app.referenceNumber}
                      <div className="mt-1 flex gap-1">
                        <Badge variant={app.residenceType === "rural" ? "amber" : "neutral"} className="text-[10px]">
                          {app.residenceType.toUpperCase()}
                        </Badge>
                        {app.duplicateFlag && <Badge variant="red" className="text-[10px]">DUP</Badge>}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="font-semibold text-slate-900">{app.applicantName}</div>
                      <div className="text-slate-500">{app.category}</div>
                    </td>
                    <td className="px-4 py-3 text-xs">{tField(scheme?.shortName, locale)}</td>
                    <td className="px-4 py-3 text-xs">{tField(dist?.name, locale)}</td>
                    <td className="px-4 py-3 text-xs font-medium">{app.projectCost ? formatCurrencyINR(app.projectCost, locale) : "—"}</td>
                    <td className="px-4 py-3"><StatusBadge status={app.status} locale={locale} /></td>
                    <td className="px-4 py-3 text-xs text-slate-500">{formatDate(app.updatedAt, locale)}</td>
                    <td className="px-4 py-3 text-right">
                      <Link href={`/officer/cases/${app.id}`}>
                        <Button size="sm">{dict.common.view}</Button>
                      </Link>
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
