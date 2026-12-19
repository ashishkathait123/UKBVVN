"use client";

import { Lock } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

export default function AdminAuditPage() {
  const locale = usePortalStore((s) => s.locale);
  const auditLogs = usePortalStore((s) => s.auditLogs);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="admin">
      <PageHeader title={dict.nav.auditLogs} subtitle={dict.admin.auditReadOnly} />

      <div className="mb-4 flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-100 p-3 text-xs text-slate-700">
        <Lock className="h-4 w-4 text-[#112169]" />
        <span>{dict.admin.auditReadOnly}</span>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.common.date}</th>
                <th className="px-4 py-3">{locale === "hi" ? "कर्ता" : "Actor"}</th>
                <th className="px-4 py-3">{locale === "hi" ? "कार्रवाई" : "Action"}</th>
                <th className="px-4 py-3">Entity</th>
                <th className="px-4 py-3">{locale === "hi" ? "विवरण" : "Summary"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">{formatDate(log.timestamp, locale)}</td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">{log.actorName}</div>
                    <div className="text-[10px] text-slate-500">{log.actorRole}</div>
                  </td>
                  <td className="px-4 py-3"><Badge variant="blue">{log.action}</Badge></td>
                  <td className="px-4 py-3 font-mono">{log.entityId}</td>
                  <td className="px-4 py-3 text-slate-700">{tField(log.summary, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </GovShell>
  );
}
