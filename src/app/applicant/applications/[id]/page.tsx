"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, Clock, Printer, Send } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader, StatusBadge, Textarea } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR, formatDate } from "@/lib/utils";
import { getDistrictByCode } from "@/data/mock/districts";

export default function ApplicationDetailPage() {
  const params = useParams<{ id: string }>();
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const schemes = usePortalStore((s) => s.schemes);
  const respondToDeficiency = usePortalStore((s) => s.respondToDeficiency);
  const dict = getDictionary(locale);

  const [responseText, setResponseText] = useState("");
  const app = applications.find((a) => a.id === params.id);

  if (!app) {
    return (
      <GovShell mode="applicant">
        <Card className="p-8 text-center text-sm text-slate-600">{dict.common.noData}</Card>
      </GovShell>
    );
  }

  const scheme = schemes.find((s) => s.code === app.schemeCode);
  const dist = getDistrictByCode(app.districtCode);
  const openDeficiency = app.deficiencies.find((d) => d.status === "open");

  const handleResubmit = () => {
    if (!openDeficiency || !responseText.trim()) {
      toast.error(locale === "hi" ? "कृपया सुधार टिप्पणी दर्ज करें।" : "Please enter your correction response.");
      return;
    }
    respondToDeficiency(app.id, openDeficiency.id, responseText.trim());
    setResponseText("");
    toast.success(locale === "hi" ? "संशोधन सफलतापूर्वक पुनः जमा किया गया!" : "Correction resubmitted successfully!");
  };

  return (
    <GovShell mode="applicant">
      <div className="mb-3 no-print">
        <Link href="/applicant/applications" className="inline-flex items-center gap-1 text-sm text-[#112169] hover:underline">
          <ArrowLeft className="h-4 w-4" />
          {dict.nav.myApplications}
        </Link>
      </div>

      <PageHeader
        title={app.referenceNumber}
        subtitle={`${tField(scheme?.name, locale)} • ${app.schemeVersion}`}
        actions={
          <div className="flex gap-2 no-print">
            <StatusBadge status={app.status} locale={locale} />
            <Button variant="outline" size="sm" onClick={() => window.print()}>
              <Printer className="h-4 w-4" />
              {dict.applicant.printReceipt}
            </Button>
          </div>
        }
      />

      {/* Open Deficiency Alert */}
      {openDeficiency && (
        <Card className="mb-6 border-amber-300 bg-amber-50 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div className="flex-1 space-y-3">
              <div>
                <h2 className="text-sm font-bold text-amber-950">{dict.applicant.deficiencyBanner}</h2>
                <p className="mt-1 text-xs text-amber-900">
                  <strong>{dict.officer.reasonCode}:</strong> {openDeficiency.reasonCode} — {tField(openDeficiency.message, locale)}
                </p>
              </div>
              <Textarea
                value={responseText}
                onChange={(e) => setResponseText(e.target.value)}
                placeholder={locale === "hi" ? "सुधार विवरण लिखें (उदा. नया स्पष्ट आय प्रमाण पत्र संलग्न)..." : "Describe your correction (e.g., uploaded clear income certificate)..."}
              />
              <Button size="sm" onClick={handleResubmit}>
                <Send className="h-3.5 w-3.5" />
                {dict.applicant.resubmitButton}
              </Button>
            </div>
          </div>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Acknowledgement Summary */}
          <Card className="p-5">
            <div className="mb-3 flex items-center justify-between border-b pb-2">
              <h2 className="text-sm font-bold text-[#112169]">{dict.applicant.ackTitle}</h2>
              <Badge variant="amber">{dict.common.simulated}</Badge>
            </div>
            <dl className="grid gap-3 text-xs sm:grid-cols-2">
              <div><dt className="text-slate-500">{dict.applicant.ackRef}</dt><dd className="font-mono font-semibold">{app.referenceNumber}</dd></div>
              <div><dt className="text-slate-500">{dict.common.district}</dt><dd className="font-semibold">{tField(dist?.name, locale)} ({app.residenceType})</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "आवेदक नाम" : "Applicant Name"}</dt><dd className="font-semibold">{app.applicantName}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "मास्क्ड आधार" : "Masked Aadhaar"}</dt><dd className="font-mono">{app.maskedAadhaar}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "परियोजना" : "Project"}</dt><dd className="font-semibold">{app.projectTitle}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "परियोजना लागत" : "Project Cost"}</dt><dd className="font-semibold">{formatCurrencyINR(app.projectCost, locale)}</dd></div>
            </dl>
            <p className="mt-3 text-[11px] text-slate-500">{dict.applicant.ackNote}</p>
          </Card>

          {/* Funding Components if available */}
          {app.funding && (
            <Card className="p-5">
              <h2 className="mb-3 border-b pb-2 text-sm font-bold text-[#112169]">
                {locale === "hi" ? "वित्तीय घटक विवरण (सिम्युलेटेड)" : "Funding Component Breakdown (Simulated)"}
              </h2>
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded bg-slate-50 p-3">
                  <div className="text-slate-500">{dict.finance.totalBankSanctioned}</div>
                  <div className="text-base font-bold text-slate-900">{formatCurrencyINR(app.funding.bankLoanSanctioned, locale)}</div>
                </div>
                <div className="rounded bg-slate-50 p-3">
                  <div className="text-slate-500">{dict.finance.totalMarginMoney}</div>
                  <div className="text-base font-bold text-slate-900">{formatCurrencyINR(app.funding.marginMoneyLoan, locale)}</div>
                  <Badge variant="neutral" className="mt-1">{app.funding.marginMoneyStatus}</Badge>
                </div>
                <div className="rounded bg-slate-50 p-3">
                  <div className="text-slate-500">{dict.finance.totalGrant}</div>
                  <div className="text-base font-bold text-slate-900">{formatCurrencyINR(app.funding.governmentGrant, locale)}</div>
                  <Badge variant="neutral" className="mt-1">{app.funding.grantStatus}</Badge>
                </div>
                <div className="rounded bg-slate-50 p-3">
                  <div className="text-slate-500">{locale === "hi" ? "लाभार्थी अंश" : "Beneficiary Share"}</div>
                  <div className="text-base font-bold text-slate-900">{formatCurrencyINR(app.funding.beneficiaryContribution, locale)}</div>
                </div>
              </div>
            </Card>
          )}
        </div>

        {/* Timeline */}
        <Card className="p-5">
          <h2 className="mb-4 flex items-center gap-2 border-b pb-2 text-sm font-bold text-[#112169]">
            <Clock className="h-4 w-4" />
            {dict.applicant.timelineTitle}
          </h2>
          {app.timeline.length === 0 ? (
            <p className="text-xs text-slate-500">{dict.common.noData}</p>
          ) : (
            <ol className="relative space-y-4 border-l-2 border-slate-200 pl-4">
              {app.timeline.map((evt) => (
                <li key={evt.id} className="relative text-xs">
                  <span className="absolute -left-[21px] top-1 flex h-3 w-3 items-center justify-center rounded-full bg-[#112169]">
                    <CheckCircle2 className="h-2.5 w-2.5 text-white" />
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <StatusBadge status={evt.toStatus} locale={locale} />
                    <span className="text-[11px] text-slate-400">{formatDate(evt.timestamp, locale)}</span>
                  </div>
                  <p className="mt-1 text-slate-700">{tField(evt.remark, locale)}</p>
                  <p className="mt-0.5 text-[10px] text-slate-500">{tField(evt.actorName, locale)}</p>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>
    </GovShell>
  );
}
