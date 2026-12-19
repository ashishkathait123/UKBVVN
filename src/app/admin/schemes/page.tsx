"use client";

import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import type { Scheme } from "@/types";

export default function AdminSchemesPage() {
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const addSchemeRuleVersion = usePortalStore((s) => s.addSchemeRuleVersion);
  const dict = getDictionary(locale);

  const createDraftVersion = (scheme: Scheme) => {
    const nextNum = scheme.versions.length + 1;
    addSchemeRuleVersion(scheme.code, {
      ...scheme.versions[0],
      version: `v${nextNum}.0-draft`,
      effectiveFrom: "2027-01-01",
      status: "draft",
      isConfirmedPolicy: false,
      sourceNote: {
        hi: "एडमिन द्वारा बनाया गया नया ड्राफ़्ट संस्करण (D-12 डेमो)।",
        en: "New draft rule version created by admin (D-12 demo).",
      },
      updatedAt: new Date().toISOString().slice(0, 10),
    });
    toast.success(dict.admin.newVersionCreated);
  };

  return (
    <GovShell mode="admin">
      <PageHeader
        title={dict.nav.schemeConfig}
        subtitle={
          locale === "hi"
            ? "नया नियम संस्करण बनाने पर पूर्व में जमा आवेदन अपने मूल स्नैपशॉट पर ही सुरक्षित रहते हैं (D-12 डेमो)।"
            : "Creating a new rule version preserves existing submitted applications on their original snapshot (D-12 demo)."
        }
      />

      <div className="space-y-4">
        {schemes.map((s) => (
          <Card key={s.code} className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="blue">{s.code}</Badge>
                  <Badge variant="neutral">{s.formId}</Badge>
                  <Badge variant="amber">{s.currentVersion}</Badge>
                </div>
                <h2 className="mt-1.5 text-sm font-bold text-[#112169]">{tField(s.name, locale)}</h2>
                <p className="mt-1 text-xs text-slate-500">
                  {locale === "hi" ? "संस्करण इतिहास:" : "Version history:"} {s.versions.map((v) => v.version).join(" → ")}
                </p>
              </div>
              <Button size="sm" variant="outline" onClick={() => createDraftVersion(s)}>
                {dict.admin.ruleVersionDemo}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
