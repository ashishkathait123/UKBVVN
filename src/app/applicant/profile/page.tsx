"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { getDistrictByCode } from "@/data/mock/districts";

export default function ApplicantProfilePage() {
  const locale = usePortalStore((s) => s.locale);
  const currentUser = usePortalStore((s) => s.currentUser);
  const dict = getDictionary(locale);
  const dist = getDistrictByCode(currentUser?.districtCode);

  return (
    <GovShell mode="applicant">
      <PageHeader title={dict.nav.profile} />
      <Card className="max-w-2xl p-6">
        <div className="mb-4 flex items-center justify-between border-b pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#112169]">{tField(currentUser?.name, locale)}</h2>
            <p className="text-xs text-slate-500">{tField(currentUser?.designation, locale)}</p>
          </div>
          <Badge variant="amber">{dict.common.simulated}</Badge>
        </div>
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div><dt className="text-xs text-slate-500">{locale === "hi" ? "मोबाइल" : "Mobile"}</dt><dd className="font-medium">{currentUser?.mobile ?? "—"}</dd></div>
          <div><dt className="text-xs text-slate-500">Email</dt><dd className="font-mono text-xs">{currentUser?.email ?? "—"}</dd></div>
          <div><dt className="text-xs text-slate-500">{dict.common.district}</dt><dd className="font-medium">{tField(dist?.name, locale) || "—"}</dd></div>
          <div><dt className="text-xs text-slate-500">{locale === "hi" ? "मास्क्ड पहचान" : "Masked ID"}</dt><dd className="font-mono">{currentUser?.maskedId ?? "XXXX-XXXX-0000"}</dd></div>
          <div><dt className="text-xs text-slate-500">{locale === "hi" ? "चयनित भाषा" : "Preferred Language"}</dt><dd className="font-medium">{locale === "hi" ? "हिन्दी (hi)" : "English (en)"}</dd></div>
        </dl>
      </Card>
    </GovShell>
  );
}
