"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { DynamicFormEngine } from "@/components/forms/DynamicFormEngine";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import type { SchemeCode } from "@/types";

function NewApplicationInner() {
  const searchParams = useSearchParams();
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);

  const paramScheme = searchParams.get("scheme") as SchemeCode | null;
  const initialScheme: SchemeCode =
    paramScheme && schemes.some((s) => s.code === paramScheme) ? paramScheme : "PM_AJAY_IND";
  const [selectedScheme, setSelectedScheme] = useState<SchemeCode>(initialScheme);

  return (
    <GovShell mode="applicant">
      <PageHeader
        title={dict.applicant.startNewApp}
        subtitle={
          locale === "hi"
            ? "योजना चुनें — संबंधित गतिशील द्विभाषी फ़ॉर्म (स्रोत फ़ील्ड ID सहित) स्वतः लोड होगा।"
            : "Select a scheme — its dynamic bilingual form (with exact source field IDs) loads automatically."
        }
      />

      <Card className="mb-6 p-4">
        <p className="mb-2 text-xs font-semibold text-slate-600">{dict.common.scheme}</p>
        <div className="flex flex-wrap gap-2">
          {schemes.map((s) => (
            <button
              key={s.code}
              type="button"
              onClick={() => setSelectedScheme(s.code)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                selectedScheme === s.code
                  ? "border-[#112169] bg-[#112169] text-white"
                  : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {tField(s.shortName, locale)}
              <Badge variant="neutral" className="text-[10px] py-0 px-1.5">
                {s.formId.replace("FORM_", "")}
              </Badge>
            </button>
          ))}
        </div>
      </Card>

      <DynamicFormEngine key={selectedScheme} schemeCode={selectedScheme} />
    </GovShell>
  );
}

export default function NewApplicationPage() {
  return (
    <Suspense fallback={<div className="p-8 text-sm text-slate-500">Loading...</div>}>
      <NewApplicationInner />
    </Suspense>
  );
}
