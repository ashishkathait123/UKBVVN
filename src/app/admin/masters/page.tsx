"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { MOCK_BANK_BRANCHES, MOCK_DISTRICTS } from "@/data/mock/districts";

export default function AdminMastersPage() {
  const locale = usePortalStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="admin">
      <PageHeader title={dict.nav.masters} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-3 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "जनपद एवं विकासखण्ड मास्टर (13)" : "District & Block Master (13)"}
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {MOCK_DISTRICTS.map((d) => (
              <div key={d.code} className="flex items-center justify-between py-2">
                <span className="font-semibold text-slate-900">{tField(d.name, locale)} ({d.code})</span>
                <span className="text-slate-500">{d.blocks.length} blocks • {d.terrain}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-3 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "साझेदार बैंक शाखा मास्टर (डेमो)" : "Partner Bank Branch Master (Demo)"}
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {MOCK_BANK_BRANCHES.map((b) => (
              <div key={b.code} className="py-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{tField(b.bankName, locale)}</span>
                  <Badge variant="neutral">{b.ifsc}</Badge>
                </div>
                <div className="text-slate-500">{tField(b.branchName, locale)} ({b.districtCode})</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </GovShell>
  );
}
