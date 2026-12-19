"use client";

import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader, StatusBadge } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { formatCurrencyINR } from "@/lib/utils";

export default function StateApprovalsPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const updateApplicationStatus = usePortalStore((s) => s.updateApplicationStatus);
  const dict = getDictionary(locale);

  const queue = applications.filter((a) =>
    ["budget_hold", "partially_approved", "recommended", "approved", "sanctioned"].includes(a.status)
  );

  return (
    <GovShell mode="state">
      <PageHeader
        title={dict.nav.hoApprovals}
        subtitle={
          locale === "hi"
            ? "मुख्यालय मार्जिन मनी / अनुदान स्वीकृति एवं बजट प्रतीक्षा प्रबंधन (D-10 डेमो)।"
            : "HQ margin-money / grant sanction approval and budget hold management (D-10 demo)."
        }
      />

      <div className="space-y-4">
        {queue.map((app) => (
          <Card key={app.id} className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#112169]">{app.referenceNumber}</span>
                  <StatusBadge status={app.status} locale={locale} />
                  {app.funding?.marginMoneyStatus === "budget_hold" && (
                    <Badge variant="amber">
                      {locale === "hi" ? "मार्जिन मनी: बजट प्रतीक्षारत" : "Margin Money: Budget Hold"}
                    </Badge>
                  )}
                </div>
                <h3 className="mt-1 text-sm font-bold text-slate-900">{app.applicantName} — {app.projectTitle}</h3>
                <p className="text-xs text-slate-600">{formatCurrencyINR(app.projectCost, locale)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="success"
                  onClick={() => {
                    updateApplicationStatus({
                      appId: app.id,
                      toStatus: "sanctioned",
                      action: "ho_sanction",
                      nextOwnerRole: "finance_officer",
                      remarkHi: "मुख्यालय द्वारा मार्जिन मनी व अनुदान संस्वीकृत।",
                      remarkEn: "Margin money and grant sanctioned by HQ.",
                    });
                    toast.success(dict.officer.actionSuccess);
                  }}
                >
                  {dict.officer.actionApprove}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    updateApplicationStatus({
                      appId: app.id,
                      toStatus: "budget_hold",
                      action: "budget_hold",
                      nextOwnerRole: "state_officer",
                      remarkHi: "बजट सीमा के कारण प्रतीक्षारत रखा गया।",
                      remarkEn: "Placed on budget hold pending allocation.",
                    });
                    toast.info(dict.statuses.budget_hold);
                  }}
                >
                  {dict.statuses.budget_hold}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
