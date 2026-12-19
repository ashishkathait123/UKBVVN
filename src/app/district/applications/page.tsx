"use client";

import Link from "next/link";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, PageHeader, Select, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { getDistrictByCode } from "@/data/mock/districts";

export default function DistrictApplicationsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const users = usePortalStore((s) => s.users);
  const assignOfficer = usePortalStore((s) => s.assignOfficer);
  const dict = getDictionary(locale);

  const officers = users.filter((u) => ["block_officer", "district_officer", "committee_member"].includes(u.role));

  return (
    <GovShell mode="district">
      <PageHeader
        title={dict.nav.districtApps}
        subtitle={locale === "hi" ? "अधिकारी आवंटन एवं आवेदन निगरानी।" : "Officer assignment and district application monitoring."}
      />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{dict.common.district}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
                <th className="px-4 py-3">{locale === "hi" ? "नियत अधिकारी" : "Assigned Officer"}</th>
                <th className="px-4 py-3 text-right">{dict.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {applications.filter((a) => a.status !== "draft").map((app) => (
                <tr key={app.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-[#112169]">
                    {app.referenceNumber}
                    <div className="font-sans font-normal text-slate-500">{app.applicantName}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{tField(getDistrictByCode(app.districtCode)?.name, locale)}</td>
                  <td className="px-4 py-3"><StatusBadge status={app.status} locale={locale} /></td>
                  <td className="px-4 py-3">
                    <Select
                      value={app.assignedOfficerId ?? ""}
                      onChange={(e) => {
                        assignOfficer(app.id, e.target.value);
                        toast.success(locale === "hi" ? "अधिकारी आवंटित किया गया।" : "Officer assigned.");
                      }}
                      className="h-8 w-52 text-xs"
                    >
                      <option value="">{locale === "hi" ? "चुनें..." : "Unassigned"}</option>
                      {officers.map((o) => (
                        <option key={o.id} value={o.id}>{tField(o.name, locale)}</option>
                      ))}
                    </Select>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/officer/cases/${app.id}`}>
                      <Button size="sm" variant="outline">{dict.common.view}</Button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </GovShell>
  );
}
