"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { AlertTriangle, ArrowLeft, CheckCircle2, FileText } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR } from "@/lib/utils";

export default function SchemeDetailPage() {
  const params = useParams<{ code: string }>();
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);

  const scheme = schemes.find((s) => s.code === params.code);

  if (!scheme) {
    return (
      <GovShell mode="public">
        <Card className="p-8 text-center">
          <p className="text-slate-600">{dict.common.noData}</p>
          <Link href="/schemes" className="mt-4 inline-block">
            <Button variant="outline">{dict.common.back}</Button>
          </Link>
        </Card>
      </GovShell>
    );
  }

  const activeVersion = scheme.versions[0];

  return (
    <GovShell mode="public">
      <div className="mb-4">
        <Link href="/schemes" className="inline-flex items-center gap-1 text-sm text-[#112169] hover:underline">
          <ArrowLeft className="h-4 w-4" />
          {dict.nav.schemes}
        </Link>
      </div>

      <PageHeader
        title={tField(scheme.name, locale)}
        subtitle={scheme.sourceReference}
        actions={
          <Link href={`/applicant/applications/new?scheme=${scheme.code}`}>
            <Button>{dict.home.ctaApply}</Button>
          </Link>
        }
      />

      {scheme.conflictBadge && (
        <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
          <div>
            <div className="font-semibold">{dict.common.unconfirmedRule}</div>
            <div className="mt-0.5 text-xs">{tField(scheme.conflictBadge, locale)}</div>
          </div>
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-base font-bold text-[#112169]">
              {locale === "hi" ? "योजना विवरण" : "Scheme Description"}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{tField(scheme.description, locale)}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {scheme.targetGroups.map((tg, i) => (
                <Badge key={i} variant="blue">{tField(tg, locale)}</Badge>
              ))}
              <Badge variant="neutral">{scheme.formId}</Badge>
              <Badge variant="amber">{scheme.currentVersion}</Badge>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-[#112169]">
              <FileText className="h-4 w-4" />
              {locale === "hi" ? "आवश्यक दस्तावेज़ सूची" : "Required Document Checklist"}
            </h2>
            <div className="divide-y divide-slate-100">
              {scheme.requiredDocuments.map((doc) => (
                <div key={doc.id} className="flex items-start justify-between gap-4 py-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-500">{doc.id}</span>
                      <span className="text-sm font-medium text-slate-900">{tField(doc.label, locale)}</span>
                    </div>
                    {doc.conditionNote && (
                      <p className="mt-0.5 text-xs text-slate-500">{tField(doc.conditionNote, locale)}</p>
                    )}
                  </div>
                  <Badge variant={doc.required === "mandatory" ? "red" : doc.required === "conditional" ? "amber" : "neutral"}>
                    {doc.required === "mandatory"
                      ? dict.common.required
                      : doc.required === "conditional"
                        ? dict.common.conditional
                        : dict.common.optional}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-5">
            <h3 className="text-sm font-bold text-[#112169]">
              {locale === "hi" ? "ड्राफ़्ट पात्रता मापदंड (पुष्टि लंबित)" : "Draft Eligibility Parameters (Pending Confirmation)"}
            </h3>
            <dl className="mt-3 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                <dt className="text-slate-500">{locale === "hi" ? "स्वीकृत श्रेणियां" : "Allowed Categories"}</dt>
                <dd className="font-semibold text-slate-900">{activeVersion.allowedCategories.join(", ")}</dd>
              </div>
              {activeVersion.minAge && (
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">{locale === "hi" ? "आयु सीमा (डेमो)" : "Age Range (Demo)"}</dt>
                  <dd className="font-semibold text-slate-900">{activeVersion.minAge}–{activeVersion.maxAge} yrs</dd>
                </div>
              )}
              {activeVersion.maxProjectCost && (
                <div className="flex justify-between gap-2 border-b border-slate-100 pb-2">
                  <dt className="text-slate-500">{locale === "hi" ? "परियोजना लागत सीमा" : "Project Cost Band"}</dt>
                  <dd className="font-semibold text-slate-900">
                    {formatCurrencyINR(activeVersion.minProjectCost, locale)} – {formatCurrencyINR(activeVersion.maxProjectCost, locale)}
                  </dd>
                </div>
              )}
              <div className="flex justify-between gap-2">
                <dt className="text-slate-500">{locale === "hi" ? "ग्रामीण BPL / BDO चरण" : "Rural BPL / BDO Step"}</dt>
                <dd className="font-semibold text-slate-900">
                  {activeVersion.requiresBdoForRuralBpl ? dict.common.yes : dict.common.no}
                </dd>
              </div>
            </dl>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-bold text-[#112169]">
              {locale === "hi" ? "वित्तपोषण संदर्भ" : "Funding Reference"}
            </h3>
            <ul className="mt-2 space-y-2 text-xs text-slate-700">
              {scheme.fundingHighlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{tField(h, locale)}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </GovShell>
  );
}
