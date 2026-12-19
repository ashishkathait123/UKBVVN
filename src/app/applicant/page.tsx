"use client";

import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileEdit, FilePlus2, FileText } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, KpiCard, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR, formatDate } from "@/lib/utils";
import { getDistrictByCode } from "@/data/mock/districts";

export default function ApplicantDashboardPage() {
  const locale = usePortalStore((s) => s.locale);
  const currentUser = usePortalStore((s) => s.currentUser);
  const applications = usePortalStore((s) => s.applications);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);

  const myApps = applications.filter((a) =>
    currentUser?.role === "applicant" ? a.applicantId === currentUser.id : true
  );
  const drafts = myApps.filter((a) => a.status === "draft");
  const actionReq = myApps.filter((a) => a.status === "deficiency_raised");
  const approved = myApps.filter((a) =>
    ["approved", "sanctioned", "disbursed", "disbursement_in_progress", "closed"].includes(a.status)
  );

  return (
    <GovShell mode="applicant">
      <PageHeader
        title={`${dict.applicant.welcome}, ${tField(currentUser?.name, locale) || dict.roles.applicant}`}
        subtitle={dict.applicant.dashboardSubtitle}
        actions={
          <Link href="/applicant/applications/new">
            <Button>
              <FilePlus2 className="h-4 w-4" />
              {dict.applicant.startNewApp}
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <KpiCard label={dict.applicant.submittedApps} value={myApps.length - drafts.length} icon={<FileText className="h-5 w-5" />} tone="navy" />
        <KpiCard label={dict.applicant.activeDrafts} value={drafts.length} icon={<FileEdit className="h-5 w-5" />} tone="blue" />
        <KpiCard label={dict.applicant.actionRequired} value={actionReq.length} icon={<AlertTriangle className="h-5 w-5" />} tone="amber" />
        <KpiCard label={dict.applicant.approvedApps} value={approved.length} icon={<CheckCircle2 className="h-5 w-5" />} tone="green" />
      </div>

      {actionReq.length > 0 && (
        <Card className="mb-6 border-amber-300 bg-amber-50 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-2.5 text-sm text-amber-950">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
              <div>
                <div className="font-bold">{dict.applicant.actionRequired} ({actionReq.length})</div>
                <p className="text-xs">{dict.applicant.deficiencyBanner}</p>
              </div>
            </div>
            <Link href={`/applicant/applications/${actionReq[0].id}`}>
              <Button size="sm" variant="outline" className="border-amber-400 bg-white text-amber-900">
                {dict.applicant.respondDeficiency} →
              </Button>
            </Link>
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
          <h2 className="text-sm font-bold text-[#112169]">{dict.nav.myApplications}</h2>
          <Link href="/applicant/applications" className="text-xs font-medium text-[#112169] hover:underline">
            {dict.common.view} →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{dict.common.scheme}</th>
                <th className="px-4 py-3">{dict.common.district}</th>
                <th className="px-4 py-3">{dict.common.amount}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
                <th className="px-4 py-3">{dict.common.date}</th>
                <th className="px-4 py-3 text-right">{dict.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myApps.map((app) => {
                const scheme = schemes.find((s) => s.code === app.schemeCode);
                const dist = getDistrictByCode(app.districtCode);
                return (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-[#112169]">
                      {app.referenceNumber}
                      <div><Badge variant="neutral" className="mt-1 text-[10px]">{app.formId}</Badge></div>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      <div className="font-semibold text-slate-900">{tField(scheme?.shortName, locale)}</div>
                      <div className="text-slate-500">{app.projectTitle}</div>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-700">{tField(dist?.name, locale)}</td>
                    <td className="px-4 py-3 text-xs font-medium">{app.projectCost ? formatCurrencyINR(app.projectCost, locale) : "—"}</td>
                    <td className="px-4 py-3"><StatusBadge status={app.status} locale={locale} /></td>
                    <td className="px-4 py-3 text-xs text-slate-500">{formatDate(app.updatedAt, locale)}</td>
                    <td className="px-4 py-3 text-right">
                      {app.status === "draft" ? (
                        <Link href={`/applicant/applications/${app.id}/edit`}>
                          <Button size="sm" variant="outline">{dict.applicant.continueDraft}</Button>
                        </Link>
                      ) : (
                        <Link href={`/applicant/applications/${app.id}`}>
                          <Button size="sm" variant="outline">{dict.common.view}</Button>
                        </Link>
                      )}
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
