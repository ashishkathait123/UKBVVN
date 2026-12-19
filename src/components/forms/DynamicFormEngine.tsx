"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, CheckCircle2, FileUp, Save, Send, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { usePortalStore } from "@/store/usePortalStore";
import { FORM_SCHEMAS } from "@/data/mock/forms";
import { MOCK_BANK_BRANCHES, MOCK_DISTRICTS } from "@/data/mock/districts";
import { getDictionary, tField } from "@/lib/i18n";
import { generateDemoId, maskAadhaar } from "@/lib/utils";
import { Badge, Button, Card, Input, Select, Textarea } from "@/components/ui/primitives";
import type { ApplicationRecord, DocumentRecord, FormFieldConfig, SchemeCode } from "@/types";

interface DynamicFormEngineProps {
  schemeCode: SchemeCode;
  existingApp?: ApplicationRecord;
}

export function DynamicFormEngine({ schemeCode, existingApp }: DynamicFormEngineProps) {
  const router = useRouter();
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const currentUser = usePortalStore((s) => s.currentUser);
  const saveDraftApplication = usePortalStore((s) => s.saveDraftApplication);
  const submitApplication = usePortalStore((s) => s.submitApplication);
  const dict = getDictionary(locale);

  const scheme = schemes.find((s) => s.code === schemeCode) ?? schemes[0];
  const schema = FORM_SCHEMAS[scheme.formId];

  const [values, setValues] = useState<Record<string, unknown>>(
    existingApp?.formData ?? {
      "PA-02": currentUser?.districtCode ?? "DDN",
      "SES-02": currentUser?.districtCode ?? "DDN",
      "NC-07": currentUser?.districtCode ?? "DDN",
      "AV-02": currentUser?.districtCode ?? "DDN",
      "JT-03": currentUser?.districtCode ?? "DDN",
      blockCode: currentUser?.blockCode ?? "DDN-DOI",
      residenceType: "urban",
      "PA-05": currentUser?.name.en ?? "",
      "PA-15": currentUser?.mobile ?? "",
      "JT-05": schemeCode === "SHILPI_GRAM" ? "SHILPI_GRAM" : "JEEVIKA_AVSAR",
      "JT-10": currentUser?.name.en ?? "",
      "JT-18": currentUser?.mobile ?? "",
      "NC-10-PERIOD": "annual",
    }
  );
  const [docs, setDocs] = useState<DocumentRecord[]>(existingApp?.documents ?? []);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showReview, setShowReview] = useState(false);
  const [declarationChecked, setDeclarationChecked] = useState(false);
  const [draftId, setDraftId] = useState<string | undefined>(existingApp?.id);

  const selectedDistrictCode = String(
    values["PA-02"] ?? values["SES-02"] ?? values["NC-07"] ?? values["AV-02"] ?? values["JT-03"] ?? "DDN"
  );
  const availableBlocks = useMemo(
    () => MOCK_DISTRICTS.find((d) => d.code === selectedDistrictCode)?.blocks ?? [],
    [selectedDistrictCode]
  );

  const isFieldVisible = (field: FormFieldConfig): boolean => {
    if (!field.conditional) return true;
    const depVal = values[field.conditional.fieldId];
    if (field.conditional.equals !== undefined) {
      return depVal === field.conditional.equals;
    }
    if (field.conditional.notEquals !== undefined) {
      return depVal !== field.conditional.notEquals;
    }
    return true;
  };

  const visibleFields = useMemo(
    () => schema.fields.filter(isFieldVisible),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [schema.fields, values]
  );

  const requiredVisible = visibleFields.filter((f) => f.required);
  const completedRequired = requiredVisible.filter((f) => {
    const v = values[f.id];
    return v !== undefined && v !== null && String(v).trim() !== "" && v !== false;
  });
  const progressPct = requiredVisible.length
    ? Math.round((completedRequired.length / requiredVisible.length) * 100)
    : 100;

  const setField = (id: string, val: unknown) => {
    setValues((prev) => ({ ...prev, [id]: val }));
    if (errors[id]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }
  };

  const validateAll = (): boolean => {
    const nextErrors: Record<string, string> = {};
    for (const f of visibleFields) {
      if (f.required) {
        const v = values[f.id];
        if (v === undefined || v === null || String(v).trim() === "" || v === false) {
          nextErrors[f.id] = locale === "hi" ? "यह फ़ील्ड अनिवार्य है" : "This field is required";
        }
      }
      if (f.type === "tel" && values[f.id]) {
        const digits = String(values[f.id]).replace(/\D/g, "");
        if (digits.length !== 10) {
          nextErrors[f.id] = locale === "hi" ? "10 अंकों का मोबाइल नंबर दर्ज करें" : "Enter a valid 10-digit mobile number";
        }
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildPayload = () => {
    const projectCost = Number(values["PA-21"] ?? values["SES-23"] ?? values["NC-20"] ?? values["AV-16"] ?? 0);
    const projectTitle = String(
      values["PA-20"] ?? values["SES-22"] ?? values["NC-19"] ?? values["JT-06"] ?? values["AV-15"] ?? tField(scheme.shortName, locale)
    );
    const applicantName = String(
      values["PA-05"] ?? values["SES-09"] ?? values["NC-01"] ?? values["AV-04"] ?? values["JT-10"] ?? currentUser?.name.en ?? "Demo Applicant"
    );
    const mobile = String(values["PA-15"] ?? values["JT-18"] ?? currentUser?.mobile ?? "9800000101");
    const rawAadhaar = String(values["PA-14"] ?? values["JT-09"] ?? "000000000000");
    const residenceType = (values["residenceType"] ?? values["SES-14"] ?? "urban") as "rural" | "urban";
    const category = (values["PA-17"] ?? values["SES-15"] ?? values["NC-08"] ?? values["AV-08"] ?? "SC") as ApplicationRecord["category"];
    const activity = (values["PA-19"] ?? values["SES-21"] ?? (scheme.formId === "FORM_TRAINING" ? "training" : "trade")) as ApplicationRecord["economicActivity"];

    return {
      id: draftId,
      schemeCode: scheme.code,
      formId: scheme.formId,
      applicantName,
      applicantMobile: mobile,
      maskedAadhaar: maskAadhaar(rawAadhaar),
      category,
      residenceType,
      districtCode: selectedDistrictCode,
      blockCode: String(values["blockCode"] ?? values["NC-06"] ?? availableBlocks[0]?.code ?? "DDN-DOI"),
      bankBranchCode: String(values["PA-03"] ?? values["SES-03"] ?? values["AV-03"] ?? "SBI-DDN-01"),
      projectTitle,
      economicActivity: activity,
      projectCost,
      formData: values,
      documents: docs,
    };
  };

  const handleSaveDraft = () => {
    const saved = saveDraftApplication(buildPayload());
    setDraftId(saved.id);
    toast.success(`${dict.applicant.draftSaved} (${saved.referenceNumber})`);
  };

  const handleFileChange = (docCode: string, label: { hi: string; en: string }, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
      toast.error(locale === "hi" ? "केवल PDF, JPG या PNG फ़ाइल अनुमत है।" : "Only PDF, JPG, or PNG files are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error(locale === "hi" ? "फ़ाइल का आकार 5 MB से कम होना चाहिए।" : "File size must be under 5 MB.");
      return;
    }
    const newDoc: DocumentRecord = {
      id: generateDemoId("doc"),
      applicationId: draftId ?? "draft",
      docCode,
      label,
      fileName: file.name,
      fileSizeKb: Math.max(1, Math.round(file.size / 1024)),
      mimeType: file.type,
      version: docs.filter((d) => d.docCode === docCode).length + 1,
      uploadedAt: new Date().toISOString(),
      uploadedBy: currentUser?.id ?? "usr-applicant-1",
      verificationStatus: "pending",
    };
    setDocs((prev) => [...prev.filter((d) => d.docCode !== docCode), newDoc]);
    toast.success(`${file.name} (${dict.common.upload})`);
  };

  const handleProceedReview = () => {
    if (!validateAll()) {
      toast.error(dict.applicant.validationError);
      return;
    }
    setShowReview(true);
  };

  const handleFinalSubmit = () => {
    if (!declarationChecked) {
      toast.error(locale === "hi" ? "कृपया घोषणा चेकबॉक्स चुनें।" : "Please accept the declaration checkbox.");
      return;
    }
    const saved = saveDraftApplication(buildPayload());
    const submitted = submitApplication(saved.id, true);
    if (submitted) {
      toast.success(`${dict.applicant.submitSuccess} — ${submitted.referenceNumber}`);
      router.push(`/applicant/applications/${submitted.id}?submitted=1`);
    }
  };

  const renderInput = (field: FormFieldConfig) => {
    const val = values[field.id];
    const hasErr = Boolean(errors[field.id]);

    switch (field.type) {
      case "district":
        return (
          <Select value={String(val ?? "")} onChange={(e) => setField(field.id, e.target.value)} aria-invalid={hasErr}>
            <option value="">{locale === "hi" ? "जनपद चुनें" : "Select District"}</option>
            {MOCK_DISTRICTS.map((d) => (
              <option key={d.code} value={d.code}>{tField(d.name, locale)}</option>
            ))}
          </Select>
        );
      case "block":
        return (
          <Select value={String(val ?? "")} onChange={(e) => setField(field.id, e.target.value)} aria-invalid={hasErr}>
            <option value="">{locale === "hi" ? "विकासखण्ड चुनें" : "Select Block"}</option>
            {availableBlocks.map((b) => (
              <option key={b.code} value={b.code}>{tField(b.name, locale)}</option>
            ))}
          </Select>
        );
      case "bank":
        return (
          <Select value={String(val ?? "")} onChange={(e) => setField(field.id, e.target.value)} aria-invalid={hasErr}>
            <option value="">{locale === "hi" ? "बैंक / शाखा चुनें" : "Select Bank / Branch"}</option>
            {MOCK_BANK_BRANCHES.map((b) => (
              <option key={b.code} value={b.code}>
                {tField(b.bankName, locale)} — {tField(b.branchName, locale)}
              </option>
            ))}
          </Select>
        );
      case "select":
        return (
          <Select value={String(val ?? "")} onChange={(e) => setField(field.id, e.target.value)} aria-invalid={hasErr}>
            <option value="">{locale === "hi" ? "चुनें..." : "Select..."}</option>
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>{tField(o.label, locale)}</option>
            ))}
          </Select>
        );
      case "radio":
        return (
          <div className="flex flex-wrap gap-4 pt-1">
            {field.options?.map((o) => (
              <label key={o.value} className="inline-flex items-center gap-2 text-sm text-slate-800 cursor-pointer">
                <input
                  type="radio"
                  name={field.id}
                  value={o.value}
                  checked={val === o.value}
                  onChange={() => setField(field.id, o.value)}
                  className="h-4 w-4 accent-[#112169]"
                />
                {tField(o.label, locale)}
              </label>
            ))}
          </div>
        );
      case "textarea":
        return (
          <Textarea
            value={String(val ?? "")}
            onChange={(e) => setField(field.id, e.target.value)}
            aria-invalid={hasErr}
          />
        );
      case "declaration":
        return (
          <label className="flex items-start gap-2.5 rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-800 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(val)}
              onChange={(e) => setField(field.id, e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#112169]"
            />
            <span>{tField(field.label, locale)}</span>
          </label>
        );
      case "currency":
      case "number":
        return (
          <Input
            type="number"
            min={field.min}
            max={field.max}
            value={val === undefined ? "" : String(val)}
            onChange={(e) => setField(field.id, e.target.value)}
            aria-invalid={hasErr}
          />
        );
      default:
        return (
          <Input
            type={field.type === "date" ? "date" : field.type === "tel" ? "tel" : field.type === "email" ? "email" : "text"}
            value={String(val ?? "")}
            placeholder={field.placeholder ? tField(field.placeholder, locale) : undefined}
            onChange={(e) => setField(field.id, e.target.value)}
            aria-invalid={hasErr}
          />
        );
    }
  };

  if (showReview) {
    return (
      <Card className="p-6 space-y-6">
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#112169]">{dict.applicant.reviewBeforeSubmit}</h2>
            <p className="text-xs text-slate-500">{tField(schema.title, locale)} • {schema.version}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setShowReview(false)}>
            ← {dict.common.edit}
          </Button>
        </div>

        <dl className="grid gap-3 sm:grid-cols-2">
          {visibleFields.filter((f) => f.type !== "declaration").map((f) => (
            <div key={f.id} className="rounded border border-slate-100 bg-slate-50/70 p-2.5 text-xs">
              <dt className="flex items-center justify-between text-slate-500">
                <span>{tField(f.label, locale)}</span>
                <span className="font-mono text-[10px]">{f.id}</span>
              </dt>
              <dd className="mt-1 font-semibold text-slate-900">
                {f.isSensitive && values[f.id]
                  ? maskAadhaar(String(values[f.id]))
                  : String(values[f.id] ?? "—")}
              </dd>
            </div>
          ))}
        </dl>

        <label className="flex items-start gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-950 cursor-pointer">
          <input
            type="checkbox"
            checked={declarationChecked}
            onChange={(e) => setDeclarationChecked(e.target.checked)}
            className="mt-0.5 h-4 w-4 accent-emerald-700"
          />
          <span>{dict.applicant.declarationConfirm}</span>
        </label>

        <div className="flex flex-wrap justify-end gap-3 border-t pt-4">
          <Button variant="outline" onClick={handleSaveDraft}>
            <Save className="h-4 w-4" />
            {dict.common.saveDraft}
          </Button>
          <Button variant="success" onClick={handleFinalSubmit}>
            <Send className="h-4 w-4" />
            {dict.common.submit}
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header & Progress */}
      <Card className="p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="blue">{schema.formId}</Badge>
              <Badge variant="neutral">{schema.sourceFile}</Badge>
              <Badge variant="amber">{scheme.currentVersion}</Badge>
            </div>
            <h2 className="mt-2 text-lg font-bold text-[#112169]">{tField(schema.title, locale)}</h2>
            <p className="text-xs text-slate-600">{tField(schema.subtitle, locale)}</p>
          </div>
          <div className="w-full sm:w-48">
            <div className="mb-1 flex justify-between text-xs font-medium text-slate-600">
              <span>{dict.applicant.formProgress}</span>
              <span>{progressPct}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#112169] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {schema.warningBanner && (
          <div className="mt-4 flex items-start gap-2 rounded-md border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <span>{tField(schema.warningBanner, locale)}</span>
          </div>
        )}
      </Card>

      {/* Sections */}
      {schema.sections.map((section) => {
        const sectionFields = visibleFields.filter((f) => f.section === section.id);
        if (sectionFields.length === 0) return null;
        return (
          <Card key={section.id} className="p-5">
            <h3 className="mb-4 border-b border-slate-100 pb-2 text-sm font-bold text-[#112169]">
              {tField(section.title, locale)}
            </h3>
            <div className="grid gap-4 md:grid-cols-2">
              {sectionFields.map((field) => (
                <div
                  key={field.id}
                  className={
                    field.type === "textarea" || field.type === "declaration" ? "md:col-span-2" : ""
                  }
                >
                  {field.type !== "declaration" && (
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <label className="text-xs font-semibold text-slate-800">
                        {tField(field.label, locale)}
                        {field.required && <span className="ml-0.5 text-red-600">*</span>}
                      </label>
                      <span className="font-mono text-[10px] text-slate-400" title={`Source: ${field.sourceRef}`}>
                        {field.id}
                      </span>
                    </div>
                  )}
                  {renderInput(field)}
                  {field.helpText && (
                    <p className="mt-1 text-[11px] text-slate-500">{tField(field.helpText, locale)}</p>
                  )}
                  {field.isUnconfirmedRule && (
                    <p className="mt-1 text-[11px] text-amber-700">{dict.common.unconfirmedRule}</p>
                  )}
                  {errors[field.id] && (
                    <p className="mt-1 text-xs font-medium text-red-600">{errors[field.id]}</p>
                  )}
                </div>
              ))}
            </div>
          </Card>
        );
      })}

      {/* Document Upload Section */}
      <Card className="p-5">
        <h3 className="mb-3 flex items-center gap-2 border-b border-slate-100 pb-2 text-sm font-bold text-[#112169]">
          <FileUp className="h-4 w-4" />
          {locale === "hi" ? "दस्तावेज़ अपलोड (सिम्युलेटेड — PDF/JPG/PNG, अधिकतम 5MB)" : "Document Uploads (Simulated — PDF/JPG/PNG, max 5MB)"}
        </h3>
        <div className="grid gap-3 md:grid-cols-2">
          {scheme.requiredDocuments.map((docReq) => {
            const uploaded = docs.find((d) => d.docCode === docReq.id);
            return (
              <div key={docReq.id} className="rounded-md border border-slate-200 p-3 text-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="font-semibold text-slate-900">
                      <span className="mr-1 font-mono text-slate-400">{docReq.id}</span>
                      {tField(docReq.label, locale)}
                    </div>
                    {docReq.conditionNote && (
                      <div className="mt-0.5 text-[11px] text-slate-500">{tField(docReq.conditionNote, locale)}</div>
                    )}
                  </div>
                  <Badge variant={docReq.required === "mandatory" ? "red" : docReq.required === "conditional" ? "amber" : "neutral"}>
                    {docReq.required === "mandatory"
                      ? dict.common.required
                      : docReq.required === "conditional"
                        ? dict.common.conditional
                        : dict.common.optional}
                  </Badge>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <FileUp className="h-3.5 w-3.5" />
                    {dict.common.upload}
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="hidden"
                      onChange={(e) => handleFileChange(docReq.id, docReq.label, e)}
                    />
                  </label>
                  {uploaded && (
                    <div className="flex items-center gap-1.5 text-emerald-700">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span className="max-w-[140px] truncate">{uploaded.fileName}</span>
                      <button
                        type="button"
                        onClick={() => setDocs((prev) => prev.filter((d) => d.id !== uploaded.id))}
                        className="text-red-600 hover:text-red-800"
                        aria-label="Remove file"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Footer Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4">
        <Button variant="outline" onClick={handleSaveDraft}>
          <Save className="h-4 w-4" />
          {dict.common.saveDraft}
        </Button>
        <Button onClick={handleProceedReview}>
          {dict.applicant.reviewBeforeSubmit} →
        </Button>
      </div>
    </div>
  );
}
