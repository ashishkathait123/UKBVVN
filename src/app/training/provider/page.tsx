"use client";

import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatCurrencyINR } from "@/lib/utils";

export default function TrainingProviderPage() {
  const locale = usePortalStore((s) => s.locale);
  const trainingProviders = usePortalStore((s) => s.trainingProviders);
  const updateProviderStatus = usePortalStore((s) => s.updateProviderStatus);
  const dict = getDictionary(locale);

  return (
    <GovShell mode="training">
      <PageHeader
        title={dict.training.providerTab}
        subtitle={
          locale === "hi"
            ? "प्रशिक्षण प्रदाता संस्थान पैनलबद्धता (TP-01 से TP-46 आधारित — लाभार्थी आवेदन से पूर्णतः पृथक)।"
            : "Training provider empanelment (TP-01 to TP-46 derived — strictly separate from beneficiary applications)."
        }
      />

      <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <span>{dict.training.historicalWarning}</span>
      </div>

      <div className="space-y-4">
        {trainingProviders.map((p) => (
          <Card key={p.id} className="p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={p.mandatoryCriteriaPassed ? "green" : "red"}>
                    {p.mandatoryCriteriaPassed
                      ? (locale === "hi" ? "अनिवार्य मानदंड उत्तीर्ण" : "Mandatory Criteria Passed")
                      : (locale === "hi" ? "अनिवार्य मानदंड लंबित/असफल" : "Mandatory Criteria Failed")}
                  </Badge>
                  <Badge variant="amber">{dict.common.historicalNotice}</Badge>
                  <Badge variant="blue">{p.empanelmentStatus}</Badge>
                </div>
                <h3 className="mt-2 text-base font-bold text-[#112169]">{p.name}</h3>
                <p className="text-xs text-slate-600">
                  {tField(p.entityType, locale)} • Reg: {p.registrationNumber} • PAN: {p.maskedPan}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {locale === "hi" ? "वार्षिक टर्नओवर:" : "Annual Turnover:"} {formatCurrencyINR(p.annualTurnoverInr, locale)} • EMD: {formatCurrencyINR(p.emdAmountInr, locale)} ({p.emdStatus}) • {locale === "hi" ? "प्रशिक्षक:" : "Trainers:"} {p.trainerCount} • {locale === "hi" ? "तकनीकी अंक:" : "Tech Score:"} {p.technicalScore}/100
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="success"
                  disabled={!p.mandatoryCriteriaPassed}
                  onClick={() => {
                    updateProviderStatus(p.id, "agreement_signed", p.technicalScore || 80);
                    toast.success(locale === "hi" ? "पैनलबद्धता एवं अनुबंध पूर्ण (डेमो)।" : "Empanelment & MOU signed (Demo).");
                  }}
                >
                  {locale === "hi" ? "चयनित / MOU" : "Select / MOU"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    updateProviderStatus(p.id, "deficiency_raised");
                    toast.info(dict.officer.markDeficiency);
                  }}
                >
                  {dict.officer.markDeficiency}
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
