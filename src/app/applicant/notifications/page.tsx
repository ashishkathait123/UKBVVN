"use client";

import { useState } from "react";
import { Bell, CheckCheck, Mail, MessageSquare } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

const NOTIFICATION_TEMPLATES = [
  {
    key: "submission_ack",
    title: { hi: "आवेदन पावती (SMS / ईमेल)", en: "Submission Acknowledgement (SMS / Email)" },
    channel: "sms_mock",
    body: {
      hi: "UKBVVN डेमो: आपका आवेदन {REF} सफलतापूर्वक जमा हो गया है। स्थिति पोर्टल पर ट्रैक करें। (कोई वास्तविक SMS नहीं भेजा गया)",
      en: "UKBVVN Demo: Application {REF} submitted successfully. Track status on the portal. (No real SMS sent)",
    },
  },
  {
    key: "deficiency_raised",
    title: { hi: "सुधार / कमी सूचना", en: "Deficiency Notification" },
    channel: "email_mock",
    body: {
      hi: "UKBVVN डेमो: आवेदन {REF} में दस्तावेज़ कमी दर्शाई गई है। कृपया लॉगिन कर संशोधन जमा करें।",
      en: "UKBVVN Demo: A deficiency has been raised on {REF}. Please sign in to submit corrections.",
    },
  },
  {
    key: "approval_sanction",
    title: { hi: "स्वीकृति / संस्वीकृति सूचना", en: "Approval / Sanction Notification" },
    channel: "sms_mock",
    body: {
      hi: "UKBVVN डेमो: आपका आवेदन {REF} स्वीकृत/संस्वीकृत हो गया है। विवरण पोर्टल में देखें।",
      en: "UKBVVN Demo: Application {REF} has been approved/sanctioned. View component details on the portal.",
    },
  },
  {
    key: "rejection_notice",
    title: { hi: "अस्वीकृति सूचना (कारण कोड सहित)", en: "Rejection Notice (Reason-Coded)" },
    channel: "email_mock",
    body: {
      hi: "UKBVVN डेमो: आवेदन {REF} कारण कोड के साथ अस्वीकृत किया गया है। पूर्ण विवरण पोर्टल में उपलब्ध है।",
      en: "UKBVVN Demo: Application {REF} was declined with a reason code. Full details are available on the portal.",
    },
  },
];

export default function ApplicantNotificationsPage() {
  const locale = usePortalStore((s) => s.locale);
  const notifications = usePortalStore((s) => s.notifications);
  const markRead = usePortalStore((s) => s.markNotificationRead);
  const markAllRead = usePortalStore((s) => s.markAllNotificationsRead);
  const dict = getDictionary(locale);
  const [showTemplates, setShowTemplates] = useState(false);

  return (
    <GovShell mode="applicant">
      <PageHeader
        title={dict.nav.notifications}
        subtitle={
          locale === "hi"
            ? "डेमो मोड: सभी SMS एवं ईमेल अलर्ट सिम्युलेटेड हैं। कोई वास्तविक संदेश नहीं भेजा जाता।"
            : "Demo Mode: All SMS and email alerts are simulated. No real messages are delivered."
        }
        actions={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowTemplates((v) => !v)}>
              {locale === "hi" ? "SMS/ईमेल टेम्पलेट देखें" : "Preview Templates"}
            </Button>
            <Button variant="outline" size="sm" onClick={markAllRead}>
              <CheckCheck className="h-4 w-4" />
              {locale === "hi" ? "सभी पठित करें" : "Mark All Read"}
            </Button>
          </div>
        }
      />

      {showTemplates && (
        <Card className="mb-6 p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b pb-2">
            <h2 className="text-sm font-bold text-[#112169]">
              {locale === "hi" ? "द्विभाषी सूचना टेम्पलेट पूर्वावलोकन (सिम्युलेटेड)" : "Bilingual Notification Templates Preview (Simulated)"}
            </h2>
            <Badge variant="amber">{dict.common.simulated}</Badge>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {NOTIFICATION_TEMPLATES.map((tpl) => (
              <div key={tpl.key} className="rounded border border-[#c2cee8] bg-[#eef2fb]/50 p-3 text-xs">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-bold text-[#112169]">
                    {tpl.channel === "sms_mock" ? <MessageSquare className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5" />}
                    {tField(tpl.title, locale)}
                  </span>
                  <Badge variant="neutral">{tpl.channel}</Badge>
                </div>
                <p className="text-slate-700">{tField(tpl.body, locale)}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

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
