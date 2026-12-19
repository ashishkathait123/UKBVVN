"use client";

import { Bell, CheckCheck } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

export default function ApplicantNotificationsPage() {
  const locale = usePortalStore((s) => s.locale);
  const notifications = usePortalStore((s) => s.notifications);
  const markRead = usePortalStore((s) => s.markNotificationRead);
  const markAllRead = usePortalStore((s) => s.markAllNotificationsRead);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="applicant">
      <PageHeader
        title={dict.nav.notifications}
        actions={
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="h-4 w-4" />
            {locale === "hi" ? "सभी पठित करें" : "Mark All Read"}
          </Button>
        }
      />
      <div className="space-y-3">
        {notifications.map((n) => (
          <Card
            key={n.id}
            className={`flex items-start justify-between gap-4 p-4 ${!n.read ? "border-l-4 border-l-[#112169] bg-blue-50/30" : ""}`}
          >
            <div className="flex items-start gap-3">
              <Bell className="mt-0.5 h-4 w-4 text-[#112169]" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-bold text-slate-900">{tField(n.title, locale)}</span>
                  <Badge variant="neutral">{n.channel}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-700">{tField(n.message, locale)}</p>
                <p className="mt-1 text-[11px] text-slate-400">{formatDate(n.timestamp, locale)}</p>
              </div>
            </div>
            {!n.read && (
              <Button size="sm" variant="ghost" onClick={() => markRead(n.id)}>
                {locale === "hi" ? "पठित" : "Read"}
              </Button>
            )}
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
