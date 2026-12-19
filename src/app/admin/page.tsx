"use client";

import Link from "next/link";
import { Building2, FileText, ScrollText, ShieldCheck, Users } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, KpiCard, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { MOCK_DISTRICTS } from "@/data/mock/districts";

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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/users", title: dict.nav.usersRoles, icon: <Users className="h-5 w-5" /> },
          { href: "/admin/schemes", title: dict.nav.schemeConfig, icon: <FileText className="h-5 w-5" /> },
          { href: "/admin/masters", title: dict.nav.masters, icon: <Building2 className="h-5 w-5" /> },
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
