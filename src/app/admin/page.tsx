"use client";

import Link from "next/link";
import { Building2, Database, FileText, ScrollText, ShieldCheck, Users } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, KpiCard, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import { MOCK_DISTRICTS } from "@/data/mock/districts";
import { DEPARTMENT_CAPACITY_BASELINE } from "@/data/mock/capacity";

export default function AdminDashboardPage() {
  const locale = usePortalStore((s) => s.locale);
  const users = usePortalStore((s) => s.users);
  const schemes = usePortalStore((s) => s.schemes);
  const auditLogs = usePortalStore((s) => s.auditLogs);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="admin">
      <PageHeader title={dict.admin.title} subtitle={dict.admin.subtitle} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={dict.nav.usersRoles} value={users.length} icon={<Users className="h-5 w-5" />} tone="navy" />
        <KpiCard label={dict.nav.schemes} value={schemes.length} icon={<FileText className="h-5 w-5" />} tone="blue" />
        <KpiCard label={dict.home.statsDistricts} value={MOCK_DISTRICTS.length} icon={<Building2 className="h-5 w-5" />} tone="green" />
        <KpiCard label={dict.nav.auditLogs} value={auditLogs.length} icon={<ScrollText className="h-5 w-5" />} tone="amber" />
      </div>

      {/* Confirmed Department User Distribution & Scale Baseline (Clarifications 14–19) */}
      <Card className="mb-6 border-l-4 border-l-[#c8102e] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2">
          <h2 className="text-sm font-bold text-[#112169]">
            {locale === "hi"
              ? "पुष्ट विभागीय उपयोगकर्ता वितरण एवं पैमाना (स्पष्टीकरण क्र. 14–19)"
              : "Confirmed Department Capacity Baseline (Clarifications 14–19)"}
          </h2>
          <Badge variant="amber">{locale === "hi" ? "मास्टर नियोजन मान" : "Planning Baseline"}</Badge>
        </div>
        <div className="grid gap-3 text-xs sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-600">{locale === "hi" ? "जनपद उपयोगकर्ता (13×2)" : "District Users (13×2)"}</div>
            <div className="mt-1 text-xl font-extrabold text-[#112169]">{DEPARTMENT_CAPACITY_BASELINE.districtUsersTotal}</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-600">{locale === "hi" ? "विकासखण्ड सहायक (ASWO)" : "Block Assistant (ASWO)"}</div>
            <div className="mt-1 text-xl font-extrabold text-[#112169]">{DEPARTMENT_CAPACITY_BASELINE.blockAssistantSocialWelfareUsers}</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-600">{locale === "hi" ? "मुख्यालय उपयोगकर्ता*" : "HQ Users*"}</div>
            <div className="mt-1 text-xl font-extrabold text-[#112169]">{DEPARTMENT_CAPACITY_BASELINE.hqUsersCount}</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-600">{locale === "hi" ? "अनुमानित वार्षिक आवेदक" : "Est. Annual Applicants"}</div>
            <div className="mt-1 text-xl font-extrabold text-[#112169]">{formatNumber(DEPARTMENT_CAPACITY_BASELINE.estimatedAnnualApplicants, locale)}</div>
          </div>
          <div className="rounded bg-[#eef2fb] p-3">
            <div className="text-slate-600">{locale === "hi" ? "ऐतिहासिक रिकॉर्ड (2001–26)" : "Legacy Records (2001–26)"}</div>
            <div className="mt-1 text-xl font-extrabold text-[#c8102e]">~{formatNumber(DEPARTMENT_CAPACITY_BASELINE.estimatedLegacyRecords2001To2026, locale)}</div>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-slate-500">
          {locale === "hi"
            ? "* मुख्यालय उपयोगकर्ता संख्या परिवर्तनशील है। आवेदक खाते प्रशासनिक खातों से पृथक हैं। वास्तविक RBAC उत्पादन में बैकएंड पर लागू होगा।"
            : "* HQ user count is subject to change. Citizen applicant accounts are separate from the 131 planned admin accounts. Production RBAC must be enforced server-side."}
        </p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/users", title: dict.nav.usersRoles, icon: <Users className="h-5 w-5" /> },
          { href: "/admin/schemes", title: dict.nav.schemeConfig, icon: <FileText className="h-5 w-5" /> },
          { href: "/admin/masters", title: dict.nav.masters, icon: <Building2 className="h-5 w-5" /> },
          { href: "/admin/data-migration", title: dict.nav.dataMigration, icon: <Database className="h-5 w-5" /> },
          { href: "/admin/audit", title: dict.nav.auditLogs, icon: <ShieldCheck className="h-5 w-5" /> },
          { href: "/admin/settings", title: dict.nav.settings, icon: <ScrollText className="h-5 w-5" /> },
        ].map((item) => (
          <Card key={item.href} className="flex flex-col justify-between p-5">
            <div className="flex items-center gap-3 text-[#112169]">
              {item.icon}
              <h2 className="text-base font-bold">{item.title}</h2>
            </div>
            <Link href={item.href} className="mt-4">
              <Button variant="outline" size="sm" className="w-full">{dict.common.view} →</Button>
            </Link>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
