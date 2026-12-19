"use client";

import Link from "next/link";
import { Landmark, Wallet } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, KpiCard, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { formatCurrencyINR } from "@/lib/utils";

export default function FinanceDashboardPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  return (
    <GovShell mode="finance">
      <PageHeader
        title={dict.finance.title}
        subtitle={dict.finance.subtitle}
        actions={
          <div className="flex gap-2">
            <Link href="/finance/bank-queue">
              <Button variant="outline">{dict.nav.bankQueue}</Button>
            </Link>
            <Link href="/finance/disbursements">
              <Button>{dict.nav.disbursements}</Button>
            </Link>
          </div>
        }
      />

      <div className="mb-6 flex items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
        <Badge variant="amber">{dict.common.simulated}</Badge>
        <span>
          {locale === "hi"
            ? "कोई वास्तविक बैंकिंग लेनदेन, PFMS या UTR प्रेषण नहीं किया जाता।"
            : "No real banking transaction, PFMS transfer, or live UTR integration is connected."}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={dict.finance.totalRequested} value={formatCurrencyINR(summary.totalProjectCost, locale)} icon={<Wallet className="h-5 w-5" />} tone="navy" />
        <KpiCard label={dict.finance.totalBankSanctioned} value={formatCurrencyINR(summary.totalBankSanctioned, locale)} icon={<Landmark className="h-5 w-5" />} tone="blue" />
        <KpiCard label={dict.finance.totalMarginMoney} value={formatCurrencyINR(summary.totalMarginMoney, locale)} tone="amber" />
        <KpiCard label={dict.finance.totalGrant} value={formatCurrencyINR(summary.totalGrant, locale)} tone="green" />
      </div>
    </GovShell>
  );
}
