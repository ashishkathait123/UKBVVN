"use client";

import { useState } from "react";
import { CheckCircle2, Users } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR, generateDemoId } from "@/lib/utils";

export default function DistrictCommitteePage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const updateApplicationStatus = usePortalStore((s) => s.updateApplicationStatus);
  const dict = getDictionary(locale);

  const [meetingRef, setMeetingRef] = useState("PSS-DDN-2026-M12");
  const [quorumMet, setQuorumMet] = useState(true);

  const agenda = applications.filter((a) =>
    ["committee_pending", "committee_deferred", "recommended"].includes(a.status)
  );

  const decide = (appId: string, decision: "selected" | "deferred" | "not_selected") => {
    if (!quorumMet && decision === "selected") {
      toast.error(locale === "hi" ? "कोरम पूरा न होने पर चयन अनुमत नहीं।" : "Cannot finalize selection without quorum.");
      return;
    }
    const toStatus = decision === "selected" ? "forwarded_to_bank" : decision === "deferred" ? "committee_deferred" : "rejected";
    updateApplicationStatus({
      appId,
      toStatus,
      action: `committee_${decision}`,
      nextOwnerRole: decision === "selected" ? "bank_officer" : "committee_member",
      remarkHi: `समिति बैठक ${meetingRef}: निर्णय ${decision}`,
      remarkEn: `Committee meeting ${meetingRef}: decision ${decision}`,
      committeeDecision: {
        id: generateDemoId("com"),
        meetingRef,
        meetingDate: "2026-12-19",
        quorumMet,
        membersPresent: ["DM (Chair)", "CDO", "DSWO", "LBM"],
        decision,
        minutesRef: generateDemoId("MIN"),
        remarks: { hi: `निर्णय: ${decision}`, en: `Decision: ${decision}` },
      },
    });
    toast.success(dict.officer.actionSuccess);
  };

  return (
    <GovShell mode="district">
      <PageHeader
        title={dict.nav.committee}
        subtitle={
          locale === "hi"
            ? "जिला चयन समिति (PSS) एजेंडा, कोरम नियंत्रण एवं कार्यवृत्त निर्णय।"
            : "District Selection Committee (PSS) agenda, quorum control, and minutes decisions."
        }
      />

      <Card className="mb-6 flex flex-wrap items-center gap-4 p-4">
        <div className="flex items-center gap-2 text-xs">
          <Users className="h-4 w-4 text-[#112169]" />
          <span className="font-semibold">{locale === "hi" ? "बैठक संदर्भ:" : "Meeting Ref:"}</span>
          <Input value={meetingRef} onChange={(e) => setMeetingRef(e.target.value)} className="h-8 w-44 text-xs" />
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
          <input type="checkbox" checked={quorumMet} onChange={(e) => setQuorumMet(e.target.checked)} className="h-4 w-4 accent-[#112169]" />
          {locale === "hi" ? "कोरम पूर्ण (Quorum Met)" : "Quorum Met"}
        </label>
        <Badge variant={quorumMet ? "green" : "red"}>
          {quorumMet ? (locale === "hi" ? "वैध बैठक" : "Valid Quorum") : (locale === "hi" ? "कोरम अपूर्ण" : "Insufficient Quorum")}
        </Badge>
      </Card>

      <div className="space-y-4">
        {agenda.map((app) => (
          <Card key={app.id} className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#112169]">{app.referenceNumber}</span>
                  <StatusBadge status={app.status} locale={locale} />
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">{app.applicantName} — {app.projectTitle}</h3>
                <p className="text-xs text-slate-600">{formatCurrencyINR(app.projectCost, locale)} • {app.category}</p>
                {app.committeeDecision && (
                  <p className="mt-1 text-[11px] text-slate-500">
                    <CheckCircle2 className="mr-1 inline h-3 w-3 text-emerald-600" />
                    {app.committeeDecision.meetingRef}: {tField(app.committeeDecision.remarks, locale)}
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="success" onClick={() => decide(app.id, "selected")}>
                  {locale === "hi" ? "चयनित (बैंक भेजें)" : "Select (Send to Bank)"}
                </Button>
                <Button size="sm" variant="outline" onClick={() => decide(app.id, "deferred")}>
                  {dict.officer.actionDefer}
                </Button>
                <Button size="sm" variant="danger" onClick={() => decide(app.id, "not_selected")}>
                  {dict.officer.actionReject}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
