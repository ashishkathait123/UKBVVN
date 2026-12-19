"use client";

import Link from "next/link";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CheckCircle2, ClipboardCheck, Download, FileText, Landmark } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card, KpiCard, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { downloadCsv, formatCurrencyINR } from "@/lib/utils";

const CHART_COLORS = ["#112169", "#0b1648", "#c8102e", "#15803d", "#d97706", "#64748b"];

export default function StateDashboardPage() {
  const locale = usePortalStore((s) => s.locale);
  const applications = usePortalStore((s) => s.applications);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  const districtChartData = summary.byDistrict.map((d) => ({
    name: locale === "hi" ? d.hi : d.en,
    total: d.total,
    pending: d.pending,
    approved: d.approved,
  }));

  const schemeChartData = summary.byScheme.map((s) => ({
    name: s.schemeCode.replace("_", " "),
    value: s.total,
  }));

  const handleExport = () => {
    downloadCsv(
      "ukbvvn_state_mis_demo.csv",
      ["Ref", "Scheme", "District", "Category", "Residence", "Project Cost", "Status"],
      applications.map((a) => [a.referenceNumber, a.schemeCode, a.districtCode, a.category, a.residenceType, a.projectCost, a.status])
    );
  };

  return (
    <GovShell mode="state">
      <PageHeader
        title={dict.nav.statePortal}
        subtitle={
          locale === "hi"
            ? "राज्य-स्तरीय कार्यकारी डैशबोर्ड — सभी आंकड़े सीधे मॉक आवेदन रिकॉर्ड से गणना किए गए हैं।"
            : "State-level executive dashboard — all KPIs and charts compute directly from live mock records."
        }
        actions={
          <div className="flex gap-2">
            <Button variant="outline" onClick={handleExport}>
              <Download className="h-4 w-4" />
              {dict.common.exportCsv}
            </Button>
            <Link href="/state/approvals">
              <Button>{dict.nav.hoApprovals}</Button>
            </Link>
          </div>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard label={dict.home.statsTotalApps} value={summary.total} icon={<FileText className="h-5 w-5" />} tone="navy" />
        <KpiCard label={dict.officer.pendingCount} value={summary.pending} icon={<ClipboardCheck className="h-5 w-5" />} tone="amber" />
        <KpiCard label={dict.statuses.approved} value={summary.approved} icon={<CheckCircle2 className="h-5 w-5" />} tone="green" />
        <KpiCard label={dict.home.statsDisbursed} value={formatCurrencyINR(summary.totalDisbursedAmount, locale)} icon={<Landmark className="h-5 w-5" />} tone="blue" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="mb-4 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "जनपद-वार आवेदन स्थिति" : "District-Wise Application Volume"}
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="pending" name={dict.officer.pendingCount} fill="#d97706" radius={[3, 3, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="approved" name={dict.statuses.approved} fill="#15803d" radius={[3, 3, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="mb-4 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "योजना-वार वितरण" : "Scheme-Wise Distribution"}
          </h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={schemeChartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label isAnimationActive={false}>
                  {schemeChartData.map((_, idx) => (
                    <Cell key={idx} fill={CHART_COLORS[idx % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </GovShell>
  );
}
