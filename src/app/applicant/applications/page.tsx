"use client";

import { useState } from "react";
import Link from "next/link";
import { FilePlus2, Search } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, Input, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR, formatDate } from "@/lib/utils";

export default function ApplicantApplicationsPage() {
  const locale = usePortalStore((s) => s.locale);
  const currentUser = usePortalStore((s) => s.currentUser);
  const applications = usePortalStore((s) => s.applications);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);
  const [query, setQuery] = useState("");

  const list = applications
    .filter((a) => (currentUser?.role === "applicant" ? a.applicantId === currentUser.id : true))
    .filter((a) => !query || `${a.referenceNumber} ${a.projectTitle}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <GovShell mode="applicant">
      <PageHeader
        title={dict.nav.myApplications}
        actions={
          <Link href="/applicant/applications/new">
            <Button>
              <FilePlus2 className="h-4 w-4" />
              {dict.applicant.startNewApp}
            </Button>
          </Link>
        }
      />

      <Card className="mb-4 p-3">
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={dict.common.search} className="pl-9" />
        </div>
      </Card>

      <div className="space-y-3">
        {list.length === 0 ? (
          <Card className="p-8 text-center text-sm text-slate-500">{dict.common.noData}</Card>
        ) : (
          list.map((app) => {
            const scheme = schemes.find((s) => s.code === app.schemeCode);
            return (
              <Card key={app.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[#112169]">{app.referenceNumber}</span>
                    <StatusBadge status={app.status} locale={locale} />
                  </div>
                  <div className="mt-1 text-sm font-semibold text-slate-900">{app.projectTitle}</div>
                  <div className="text-xs text-slate-500">
                    {tField(scheme?.name, locale)} • {formatCurrencyINR(app.projectCost, locale)} • {formatDate(app.updatedAt, locale)}
                  </div>
                </div>
                <div className="flex gap-2">
                  {app.status === "draft" ? (
                    <Link href={`/applicant/applications/${app.id}/edit`}>
                      <Button size="sm">{dict.applicant.continueDraft}</Button>
                    </Link>
                  ) : (
                    <Link href={`/applicant/applications/${app.id}`}>
                      <Button size="sm" variant="outline">{dict.applicant.viewDetails}</Button>
                    </Link>
                  )}
                </div>
              </Card>
            );
          })
        )}
      </div>
    </GovShell>
  );
}
