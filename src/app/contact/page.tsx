"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { MOCK_DISTRICTS } from "@/data/mock/districts";

export default function ContactPage() {
  const locale = usePortalStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="public">
      <PageHeader
        title={dict.nav.contact}
        subtitle={
          locale === "hi"
            ? "नमूना मुख्यालय व जनपद कार्यालय सूची (केवल डेमो जानकारी)।"
            : "Sample HQ and district desk directory (demo placeholder data)."
        }
      />

      <Card className="mb-6 p-5">
        <Badge variant="amber" className="mb-2">{dict.common.simulated}</Badge>
        <h2 className="text-base font-bold text-[#112169]">
          {locale === "hi" ? "मुख्यालय सहायता डेस्क (प्लेसहोल्डर)" : "Headquarters Helpdesk (Placeholder)"}
        </h2>
        <p className="mt-1 text-sm text-slate-700">
          {locale === "hi"
            ? "देहरादून, उत्तराखण्ड | डेमो ईमेल: helpdesk.demo@example.invalid | टोल-फ्री: 1800-000-0000 (काल्पनिक)"
            : "Dehradun, Uttarakhand | Demo Email: helpdesk.demo@example.invalid | Helpline: 1800-000-0000 (Fictional)"}
        </p>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {MOCK_DISTRICTS.map((d) => (
          <Card key={d.code} className="p-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#112169]">{tField(d.name, locale)}</h3>
              <Badge variant="neutral">{d.code}</Badge>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              {locale === "hi" ? "जिला प्रबंधक / DSWO:" : "District Manager / DSWO:"} {d.dswOfficerName}
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              {locale === "hi" ? "क्षेत्र:" : "Region:"} {d.region.toUpperCase()} • {d.terrain.toUpperCase()}
            </p>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
