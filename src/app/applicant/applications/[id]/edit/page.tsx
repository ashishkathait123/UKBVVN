"use client";

import { useParams } from "next/navigation";
import { GovShell } from "@/components/layout/GovShell";
import { Card, PageHeader } from "@/components/ui/primitives";
import { DynamicFormEngine } from "@/components/forms/DynamicFormEngine";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";

export default function EditDraftPage() {
  const params = useParams<{ id: string }>();
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);

  const app = applications.find((a) => a.id === params.id);

  if (!app) {
    return (
      <GovShell mode="applicant">
        <Card className="p-8 text-center text-sm text-slate-600">{dict.common.noData}</Card>
      </GovShell>
    );
  }

  return (
    <GovShell mode="applicant">
      <PageHeader title={`${dict.applicant.continueDraft}: ${app.referenceNumber}`} />
      <DynamicFormEngine schemeCode={app.schemeCode} existingApp={app} />
    </GovShell>
  );
}
