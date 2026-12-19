"use client";

import Link from "next/link";
import { GraduationCap, Users } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, KpiCard, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { MOCK_TRAINING_COURSES } from "@/data/mock/training";

export default function TrainingDashboardPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const trainingBatches = usePortalStore((s) => s.trainingBatches);
  const trainingProviders = usePortalStore((s) => s.trainingProviders);
  const updateApplicationStatus = usePortalStore((s) => s.updateApplicationStatus);
  const dict = getDictionary(locale);

  const trainingApps = applications.filter((a) => a.formId === "FORM_TRAINING");

  return (
    <GovShell mode="training">
      <PageHeader
        title={dict.training.title}
        subtitle={dict.training.subtitle}
        actions={
          <div className="flex gap-2">
            <Link href="/training/batches"><Button variant="outline">{dict.nav.batches}</Button></Link>
            <Link href="/training/provider"><Button>{dict.nav.providerPortal}</Button></Link>
          </div>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={dict.training.beneficiaryTab} value={trainingApps.length} icon={<GraduationCap className="h-5 w-5" />} tone="navy" />
        <KpiCard label={locale === "hi" ? "उपलब्ध पाठ्यक्रम" : "Courses"} value={MOCK_TRAINING_COURSES.length} tone="blue" />
        <KpiCard label={dict.nav.batches} value={trainingBatches.length} icon={<Users className="h-5 w-5" />} tone="green" />
        <KpiCard label={dict.nav.providerPortal} value={trainingProviders.length} tone="amber" />
      </div>

      <Card className="mb-6 overflow-hidden">
        <div className="border-b px-5 py-3">
          <h2 className="text-sm font-bold text-[#112169]">
            {locale === "hi" ? "लाभार्थी प्रशिक्षण आवेदन (ऋण आवेदनों से पृथक)" : "Beneficiary Training Applications (Separate from Loans)"}
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{locale === "hi" ? "आवेदक" : "Applicant"}</th>
                <th className="px-4 py-3">{dict.common.scheme}</th>
                <th className="px-4 py-3">{locale === "hi" ? "पाठ्यक्रम" : "Course"}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
                <th className="px-4 py-3 text-right">{dict.common.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {trainingApps.map((a) => (
                <tr key={a.id}>
                  <td className="px-4 py-3 font-mono font-semibold text-[#112169]">{a.referenceNumber}</td>
                  <td className="px-4 py-3">{a.applicantName}</td>
                  <td className="px-4 py-3"><Badge variant="blue">{a.schemeCode}</Badge></td>
                  <td className="px-4 py-3">{a.projectTitle}</td>
                  <td className="px-4 py-3"><StatusBadge status={a.status} locale={locale} /></td>
                  <td className="px-4 py-3 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        updateApplicationStatus({
                          appId: a.id,
                          toStatus: "approved",
                          action: "issue_training_order",
                          nextOwnerRole: "training_officer",
                          remarkHi: "पात्रता प्रमाणपत्र एवं प्रशिक्षण आदेश जारी (डेमो)।",
                          remarkEn: "Eligibility certificate and training order issued (Demo).",
                        });
                        toast.success(dict.training.issueOrder);
                      }}
                    >
                      {dict.training.issueOrder}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {MOCK_TRAINING_COURSES.map((c) => (
          <Card key={c.code} className="p-4">
            <Badge variant="neutral" className="mb-1.5">{c.schemeCode}</Badge>
            <h3 className="text-sm font-bold text-[#112169]">{tField(c.name, locale)}</h3>
            <p className="mt-1 text-xs text-slate-600">
              {c.durationMonths} {locale === "hi" ? "माह" : "months"} • {c.seatsPerBatch} {locale === "hi" ? "सीटें" : "seats"}
            </p>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
