"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, Select } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";

export default function SchemesPage() {
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = schemes.filter((s) => {
    const matchesType = typeFilter === "all" || s.type === typeFilter;
    const text = `${s.name.hi} ${s.name.en} ${s.summary.hi} ${s.summary.en} ${s.code}`.toLowerCase();
    const matchesQuery = !query.trim() || text.includes(query.toLowerCase());
    return matchesType && matchesQuery;
  });

  return (
    <GovShell mode="public">
      <PageHeader
        title={dict.nav.schemes}
        subtitle={
          locale === "hi"
            ? "सभी संविन्यासित योजनाएं, स्रोत संदर्भ और ड्राफ़्ट नियम चेतावनी सहित।"
            : "All configured programmes with source references and draft-rule caveats."
        }
      />

      <Card className="mb-6 flex flex-col gap-3 p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={dict.common.search}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="sm:w-56">
          <option value="all">{dict.common.all}</option>
          <option value="loan">{locale === "hi" ? "ऋण योजना (Loan)" : "Loan"}</option>
          <option value="grant">{locale === "hi" ? "अनुदान / क्लस्टर" : "Grant / Cluster"}</option>
          <option value="artisan">{locale === "hi" ? "शिल्पी / प्रशिक्षण" : "Artisan / Training"}</option>
          <option value="infrastructure">{locale === "hi" ? "दुकान निर्माण" : "Infrastructure"}</option>
          <option value="rehabilitation">{locale === "hi" ? "पुनर्वास" : "Rehabilitation"}</option>
        </Select>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((scheme) => (
          <Card key={scheme.code} className="flex flex-col p-5">
            <div className="mb-2 flex flex-wrap gap-1.5">
              <Badge variant="blue">{scheme.type.toUpperCase()}</Badge>
              <Badge variant="neutral">{scheme.formId}</Badge>
              <Badge variant="amber">{scheme.currentVersion}</Badge>
            </div>
            <h2 className="text-base font-bold text-[#112169]">{tField(scheme.name, locale)}</h2>
            <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">{tField(scheme.summary, locale)}</p>
            <div className="mt-3 text-[11px] text-slate-500">
              <strong>{locale === "hi" ? "स्रोत:" : "Source:"}</strong> {scheme.sourceReference}
            </div>
            {scheme.conflictBadge && (
              <div className="mt-2 rounded border border-amber-200 bg-amber-50 p-2 text-[11px] text-amber-900">
                {tField(scheme.conflictBadge, locale)}
              </div>
            )}
            <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
              <Link href={`/schemes/${scheme.code}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full">{dict.common.view}</Button>
              </Link>
              <Link href={`/applicant/applications/new?scheme=${scheme.code}`} className="flex-1">
                <Button size="sm" className="w-full">{dict.home.ctaApply}</Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </GovShell>
  );
}
