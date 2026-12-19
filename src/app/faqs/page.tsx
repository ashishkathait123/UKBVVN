"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { MOCK_FAQS } from "@/data/mock/notices";

export default function FaqsPage() {
  const locale = usePortalStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="public">
      <PageHeader
        title={dict.nav.faqs}
        subtitle={locale === "hi" ? "प्रोटोटाइप एवं आवेदन प्रक्रिया से संबंधित सामान्य प्रश्न।" : "Common questions about the prototype and workflows."}
      />
      <div className="space-y-4">
        {MOCK_FAQS.map((faq) => (
          <Card key={faq.id} className="p-5">
            <h2 className="text-sm font-bold text-[#112169]">{tField(faq.question, locale)}</h2>
            <p className="mt-2 text-sm text-slate-700">{tField(faq.answer, locale)}</p>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
