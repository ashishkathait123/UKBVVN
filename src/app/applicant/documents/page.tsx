"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

export default function ApplicantDocumentsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const currentUser = usePortalStore((s) => s.currentUser);
  const dict = getDictionary(locale);

  const docs = applications
    .filter((a) => (currentUser?.role === "applicant" ? a.applicantId === currentUser.id : true))
    .flatMap((a) => a.documents.map((d) => ({ ...d, appRef: a.referenceNumber })));

  return (
    <GovShell mode="applicant">
      <PageHeader
        title={dict.nav.documents}
        subtitle={locale === "hi" ? "आपके सभी अपलोड किए गए दस्तावेज़ एवं सत्यापन स्थिति (सिम्युलेटेड)।" : "All uploaded documents and verification states (simulated)."}
      />
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">{dict.applicant.ackRef}</th>
                <th className="px-4 py-3">{locale === "hi" ? "दस्तावेज़" : "Document"}</th>
                <th className="px-4 py-3">{locale === "hi" ? "फ़ाइल नाम" : "File Name"}</th>
                <th className="px-4 py-3">{dict.common.status}</th>
                <th className="px-4 py-3">{dict.common.date}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {docs.length === 0 ? (
                <tr><td colSpan={5} className="px-4 py-8 text-center text-xs text-slate-500">{dict.common.noData}</td></tr>
              ) : (
                docs.map((doc) => (
                  <tr key={doc.id}>
                    <td className="px-4 py-3 font-mono text-xs">{doc.appRef}</td>
                    <td className="px-4 py-3 text-xs font-medium">{tField(doc.label, locale)}</td>
                    <td className="px-4 py-3 text-xs text-slate-600">{doc.fileName} ({doc.fileSizeKb} KB)</td>
                    <td className="px-4 py-3">
                      <Badge variant={doc.verificationStatus === "verified" ? "green" : doc.verificationStatus === "deficiency" ? "amber" : "neutral"}>
                        {doc.verificationStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">{formatDate(doc.uploadedAt, locale)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </GovShell>
  );
}
