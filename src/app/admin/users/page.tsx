"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";

export default function AdminUsersPage() {
  const locale = usePortalStore((s) => s.locale);
  const users = usePortalStore((s) => s.users);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="admin">
      <PageHeader title={dict.nav.usersRoles} />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{locale === "hi" ? "नाम" : "Name"}</th>
                <th className="px-4 py-3">{locale === "hi" ? "भूमिका" : "Role"}</th>
                <th className="px-4 py-3">{locale === "hi" ? "ईमेल (डेमो)" : "Email (Demo)"}</th>
                <th className="px-4 py-3">{dict.common.district}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="px-4 py-3 font-semibold text-[#112169]">{tField(u.name, locale)}</td>
                  <td className="px-4 py-3"><Badge variant="blue">{(dict.roles as Record<string, string>)[u.role] ?? u.role}</Badge></td>
                  <td className="px-4 py-3 font-mono text-slate-600">{u.email}</td>
                  <td className="px-4 py-3">{u.districtCode ?? (locale === "hi" ? "मुख्यालय / राज्य" : "HQ / State")}</td>
                  <td className="px-4 py-3">
                    <Badge variant={u.active ? "green" : "neutral"}>
                      {u.active ? (locale === "hi" ? "सक्रिय" : "Active") : (locale === "hi" ? "निष्क्रिय" : "Inactive")}
                    </Badge>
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
