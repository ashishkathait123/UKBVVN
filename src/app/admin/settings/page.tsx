"use client";

import { RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";

export default function AdminSettingsPage() {
  const locale = usePortalStore((s) => s.locale);
  const resetDemoData = usePortalStore((s) => s.resetDemoData);
  const dict = getDictionary(locale);

  const handleReset = () => {
    if (window.confirm(dict.common.resetDemoConfirm)) {
      resetDemoData();
      toast.success(dict.common.resetSuccess);
    }
  };

  return (
    <GovShell mode="admin">
      <PageHeader title={dict.nav.settings} />
      <Card className="max-w-2xl p-6 space-y-4">
        <Badge variant="amber">{dict.common.simulated}</Badge>
        <h2 className="text-base font-bold text-[#112169]">{dict.common.resetDemo}</h2>
        <p className="text-sm text-slate-600">{dict.admin.resetBanner}</p>
        <Button variant="danger" onClick={handleReset}>
          <RotateCcw className="h-4 w-4" />
          {dict.common.resetDemo}
        </Button>
      </Card>
    </GovShell>
  );
}
