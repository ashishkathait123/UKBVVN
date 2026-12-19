"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";

export default function NoticesPage() {
  const locale = usePortalStore((s) => s.locale);
  const notices = usePortalStore((s) => s.notices);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="public">
      <PageHeader
        title={dict.nav.notices}
        subtitle={
          locale === "hi"
            ? "सूचनाएं, परिपत्र एवं ऐतिहासिक संदर्भ दस्तावेज़।"
            : "Public notices, reference circulars, and historical documents."
        }
      />
      <div className="space-y-4">
        {notices.map((n) => (
          <Card key={n.id} className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="blue">{n.category.toUpperCase()}</Badge>
                {n.isHistorical && <Badge variant="amber">{dict.common.historicalNotice}</Badge>}
                <Badge variant={n.active ? "green" : "neutral"}>
                  {n.active ? (locale === "hi" ? "सक्रिय (डेमो)" : "Active (Demo)") : (locale === "hi" ? "संग्रहीत" : "Archived")}
                </Badge>
              </div>
              <span className="text-xs text-slate-500">{formatDate(n.publishedDate, locale)}</span>
            </div>
            <h2 className="mt-2 text-base font-bold text-[#112169]">{tField(n.title, locale)}</h2>
            <p className="mt-1.5 text-sm text-slate-700">{tField(n.summary, locale)}</p>
            <div className="mt-2 font-mono text-xs text-slate-500">Ref: {n.referenceNo}</div>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
