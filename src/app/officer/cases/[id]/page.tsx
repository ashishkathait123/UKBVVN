"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader, Select, StatusBadge, Textarea } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR, formatDate } from "@/lib/utils";
import { getDistrictByCode } from "@/data/mock/districts";

export default function OfficerCaseReviewPage() {
  const params = useParams<{ id: string }>();
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const schemes = usePortalStore((s) => s.schemes);
  const updateApplicationStatus = usePortalStore((s) => s.updateApplicationStatus);
  const verifyDocument = usePortalStore((s) => s.verifyDocument);
  const dict = getDictionary(locale);

  const [remark, setRemark] = useState("");
  const [reasonCode, setReasonCode] = useState("DOC_UNREADABLE");

  const app = applications.find((a) => a.id === params.id);
  if (!app) {
    return (
      <GovShell mode="officer">
        <Card className="p-8 text-center text-sm text-slate-600">{dict.common.noData}</Card>
      </GovShell>
    );
  }

  const scheme = schemes.find((s) => s.code === app.schemeCode);
  const dist = getDistrictByCode(app.districtCode);

  const performAction = (
    toStatus: Parameters<typeof updateApplicationStatus>[0]["toStatus"],
    action: string,
    nextOwnerRole: Parameters<typeof updateApplicationStatus>[0]["nextOwnerRole"],
    defaultHi: string,
    defaultEn: string,
    isDeficiency = false
  ) => {
    const text = remark.trim();
    updateApplicationStatus({
      appId: app.id,
      toStatus,
      action,
      reasonCode: isDeficiency || toStatus === "rejected" ? reasonCode : undefined,
      remarkHi: text || defaultHi,
      remarkEn: text || defaultEn,
      nextOwnerRole,
      deficiency: isDeficiency
        ? {
            fieldIds: ["PA-13"],
            docCodes: ["PA-D2"],
            reasonCode,
            messageHi: text || defaultHi,
            messageEn: text || defaultEn,
          }
        : undefined,
    });
    setRemark("");
    toast.success(dict.officer.actionSuccess);
  };

  return (
    <GovShell mode="officer">
      <div className="mb-3">
        <Link href="/officer" className="inline-flex items-center gap-1 text-sm text-[#112169] hover:underline">
          <ArrowLeft className="h-4 w-4" />
          {dict.nav.scrutinyQueue}
        </Link>
      </div>

      <PageHeader
        title={`${dict.officer.caseReviewTitle}: ${app.referenceNumber}`}
        subtitle={`${tField(scheme?.name, locale)} • ${tField(dist?.name, locale)}`}
        actions={<StatusBadge status={app.status} locale={locale} />}
      />

      {app.duplicateFlag && app.duplicateNote && (
        <div className="mb-5 flex items-start gap-2 rounded-lg border border-red-300 bg-red-50 p-3 text-xs text-red-900">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{tField(app.duplicateNote, locale)}</span>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-5">
            <h2 className="mb-3 border-b pb-2 text-sm font-bold text-[#112169]">
              {locale === "hi" ? "आवेदक एवं परियोजना सारांश" : "Applicant & Project Summary"}
            </h2>
            <dl className="grid gap-3 text-xs sm:grid-cols-2">
              <div><dt className="text-slate-500">{locale === "hi" ? "नाम" : "Name"}</dt><dd className="font-semibold">{app.applicantName}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "मोबाइल" : "Mobile"}</dt><dd className="font-mono">{app.applicantMobile}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "मास्क्ड आधार" : "Masked Aadhaar"}</dt><dd className="font-mono">{app.maskedAadhaar}</dd></div>
              <div><dt className="text-slate-500">{dict.common.category}</dt><dd className="font-semibold">{app.category} • {app.residenceType.toUpperCase()}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "परियोजना" : "Project"}</dt><dd className="font-semibold">{app.projectTitle}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "परियोजना लागत" : "Project Cost"}</dt><dd className="font-semibold">{formatCurrencyINR(app.projectCost, locale)}</dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "नियम संस्करण" : "Rule Version"}</dt><dd><Badge variant="amber">{app.schemeVersion}</Badge></dd></div>
              <div><dt className="text-slate-500">{locale === "hi" ? "लौटाने की संख्या" : "Return Count"}</dt><dd className="font-semibold">{app.returnCount}</dd></div>
            </dl>
          </Card>

          <Card className="p-5">
            <h2 className="mb-3 border-b pb-2 text-sm font-bold text-[#112169]">{dict.officer.verifyDocs}</h2>
            {app.documents.length === 0 ? (
              <p className="text-xs text-slate-500">{dict.common.noData}</p>
            ) : (
              <div className="space-y-3">
                {app.documents.map((doc) => (
                  <div key={doc.id} className="flex flex-col gap-2 rounded border border-slate-200 p-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="font-semibold text-slate-900">{tField(doc.label, locale)} ({doc.docCode})</div>
                      <div className="text-slate-500">{doc.fileName} • {doc.fileSizeKb} KB • v{doc.version}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={doc.verificationStatus === "verified" ? "green" : doc.verificationStatus === "deficiency" ? "amber" : "neutral"}>
                        {doc.verificationStatus}
                      </Badge>
                      <Button
                        size="sm"
                        variant="success"
                        onClick={() => {
                          verifyDocument(app.id, doc.id, "verified", "सत्यापित", "Verified");
                          toast.success(dict.officer.markVerified);
                        }}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() => {
                          verifyDocument(app.id, doc.id, "deficiency", "कमी दर्शाई गई", "Marked deficient");
                          toast.info(dict.officer.markDeficiency);
                        }}
                      >
                        <XCircle className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-5 space-y-4">
            <h2 className="border-b pb-2 text-sm font-bold text-[#112169]">
              {locale === "hi" ? "अधिकारी निर्णय एवं कार्रवाई" : "Officer Decision & Actions"}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{dict.officer.reasonCode}</label>
                <Select value={reasonCode} onChange={(e) => setReasonCode(e.target.value)}>
                  <option value="DOC_UNREADABLE">DOC_UNREADABLE</option>
                  <option value="DOC_MISSING">DOC_MISSING</option>
                  <option value="INCOME_MISMATCH">INCOME_MISMATCH</option>
                  <option value="PRIOR_BENEFIT_CHECK">PRIOR_BENEFIT_CHECK</option>
                  <option value="ELIGIBILITY_NOT_MET">ELIGIBILITY_NOT_MET</option>
                </Select>
              </div>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">{dict.officer.applicantSafeNote}</label>
              <Textarea value={remark} onChange={(e) => setRemark(e.target.value)} />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() =>
                  performAction("under_scrutiny", "forward_district", "district_officer", "BDO द्वारा सत्यापित व जनपद को अग्रेषित।", "Verified by BDO and forwarded to District Office.")
                }
              >
                {dict.officer.actionForwardDistrict}
              </Button>
              <Button
                variant="primary"
                onClick={() =>
                  performAction("committee_pending", "forward_committee", "committee_member", "जिला चयन समिति के समक्ष संस्तुत।", "Recommended to District Selection Committee.")
                }
              >
                {dict.officer.actionRecommend}
              </Button>
              <Button
                variant="success"
                onClick={() =>
                  performAction("forwarded_to_bank", "forward_bank", "bank_officer", "बैंक शाखा मूल्यांकन हेतु अग्रेषित।", "Forwarded to Partner Bank Branch for appraisal.")
                }
              >
                {dict.officer.actionForwardBank}
              </Button>
              <Button
                variant="secondary"
                className="border border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                onClick={() =>
                  performAction("deficiency_raised", "return_deficiency", "applicant", "सुधार हेतु आवेदक को लौटाया गया।", "Returned to applicant for correction.", true)
                }
              >
                {dict.officer.actionReturn}
              </Button>
              <Button
                variant="danger"
                onClick={() =>
                  performAction("rejected", "reject", "district_officer", "कारण कोड सहित अस्वीकृत।", "Rejected with reason code.")
                }
              >
                {dict.officer.actionReject}
              </Button>
            </div>
          </Card>
        </div>

        <Card className="p-5">
          <h2 className="mb-3 border-b pb-2 text-sm font-bold text-[#112169]">{dict.applicant.timelineTitle}</h2>
          <ol className="space-y-3 border-l-2 border-slate-200 pl-3 text-xs">
            {app.timeline.map((evt) => (
              <li key={evt.id}>
                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusBadge status={evt.toStatus} locale={locale} />
                  <span className="text-[10px] text-slate-400">{formatDate(evt.timestamp, locale)}</span>
                </div>
                <p className="mt-1 text-slate-700">{tField(evt.remark, locale)}</p>
                <p className="text-[10px] text-slate-500">{tField(evt.actorName, locale)}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </GovShell>
  );
}
