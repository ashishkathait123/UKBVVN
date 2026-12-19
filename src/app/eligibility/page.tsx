"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, Select } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import type { IncomePeriod, ResidenceType, SocialCategory } from "@/types";

export default function EligibilityPage() {
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const dict = getDictionary(locale);

  const [isResident, setIsResident] = useState("yes");
  const [category, setCategory] = useState<SocialCategory>("SC");
  const [residenceType, setResidenceType] = useState<ResidenceType>("rural");
  const [age, setAge] = useState("28");
  const [income, setIncome] = useState("120000");
  const [incomePeriod, setIncomePeriod] = useState<IncomePeriod | "">("annual");
  const [priorBenefit, setPriorBenefit] = useState("no");
  const [checked, setChecked] = useState(false);

  const annualIncome = incomePeriod === "monthly" ? Number(income) * 12 : Number(income);
  const ageNum = Number(age);

  const evaluate = () => {
    setChecked(true);
  };

  const results = schemes.map((scheme) => {
    const rule = scheme.versions[0];
    const reasons: string[] = [];
    let matched = true;

    if (isResident !== "yes") {
      matched = false;
      reasons.push(locale === "hi" ? "उत्तराखण्ड निवास नियम लागू" : "Uttarakhand residence required under demo rule");
    }
    if (!incomePeriod) {
      matched = false;
      reasons.push(locale === "hi" ? "आय अवधि (वार्षिक/मासिक) चयनित नहीं है" : "Income period (annual/monthly) must be specified");
    }
    if (!rule.allowedCategories.includes(category)) {
      matched = false;
      reasons.push(locale === "hi" ? `श्रेणी ${category} इस योजना के ड्राफ़्ट नियम में शामिल नहीं` : `Category ${category} not included in draft rule`);
    }
    if (rule.minAge && rule.maxAge && (ageNum < rule.minAge || ageNum > rule.maxAge)) {
      matched = false;
      reasons.push(locale === "hi" ? `आयु सीमा ${rule.minAge}-${rule.maxAge} वर्ष (डेमो)` : `Age band ${rule.minAge}-${rule.maxAge} yrs (demo)`);
    }
    if (incomePeriod && residenceType === "rural" && rule.incomeLimitRural && annualIncome > rule.incomeLimitRural) {
      matched = false;
      reasons.push(locale === "hi" ? "ग्रामीण आय सीमा से अधिक (पुष्टि लंबित)" : "Above draft rural income threshold (pending confirm)");
    }
    if (incomePeriod && residenceType === "urban" && rule.incomeLimitUrban && annualIncome > rule.incomeLimitUrban) {
      matched = false;
      reasons.push(locale === "hi" ? "शहरी आय सीमा से अधिक (पुष्टि लंबित)" : "Above draft urban income threshold (pending confirm)");
    }
    if (priorBenefit === "yes") {
      reasons.push(locale === "hi" ? "पूर्व लाभ मिला है — मानवीय सत्यापन आवश्यक" : "Prior benefit declared — manual review required");
    }

    return { scheme, matched, reasons };
  });

  return (
    <GovShell mode="public">
      <PageHeader
        title={dict.nav.eligibility}
        subtitle={
          locale === "hi"
            ? "प्रारंभिक नियम-आधारित पात्रता जांच — यह अंतिम स्वीकृति या ऋण गारंटी नहीं है।"
            : "Preliminary rule-based pre-screen — indicative only, not final approval or loan sanction."
        }
      />

      <div className="mb-6 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <span>
          {locale === "hi"
            ? "आय इकाई (वार्षिक बनाम मासिक) और सीमाएं स्रोत दस्तावेज़ों में विवादित हैं। अतः यहाँ परिणाम केवल डेमो मार्गदर्शन के लिए हैं।"
            : "Income units (annual vs monthly) and ceilings carry unresolved source conflicts. Results are for prototype demonstration only."}
        </span>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5 space-y-4">
          <h2 className="text-base font-bold text-[#112169]">
            {locale === "hi" ? "पात्रता विवरण भरें" : "Enter Pre-Check Inputs"}
          </h2>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              {locale === "hi" ? "क्या आप उत्तराखण्ड के स्थायी निवासी हैं?" : "Are you a Uttarakhand resident?"}
            </label>
            <Select value={isResident} onChange={(e) => setIsResident(e.target.value)}>
              <option value="yes">{dict.common.yes}</option>
              <option value="no">{dict.common.no}</option>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">{dict.common.category}</label>
            <Select value={category} onChange={(e) => setCategory(e.target.value as SocialCategory)}>
              <option value="SC">SC</option>
              <option value="ST">ST</option>
              <option value="OBC">OBC</option>
              <option value="Divyang">{locale === "hi" ? "दिव्यांग" : "Divyang"}</option>
              <option value="Safai_Karamchari">{locale === "hi" ? "स्वच्छकार / सफाई कर्मी" : "Safai Karamchari"}</option>
              <option value="General">{locale === "hi" ? "सामान्य (General)" : "General"}</option>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              {locale === "hi" ? "निवास प्रकार" : "Residence Type"}
            </label>
            <Select value={residenceType} onChange={(e) => setResidenceType(e.target.value as ResidenceType)}>
              <option value="rural">{dict.common.rural}</option>
              <option value="urban">{dict.common.urban}</option>
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              {locale === "hi" ? "आयु (वर्ष)" : "Age (Years)"}
            </label>
            <Input type="number" min={14} max={75} value={age} onChange={(e) => setAge(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                {locale === "hi" ? "आय राशि (₹)" : "Income (₹)"}
              </label>
              <Input type="number" min={0} value={income} onChange={(e) => setIncome(e.target.value)} />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                {locale === "hi" ? "अवधि" : "Period"}
              </label>
              <Select value={incomePeriod} onChange={(e) => setIncomePeriod(e.target.value as IncomePeriod | "")}>
                <option value="">{locale === "hi" ? "चुनें" : "Select"}</option>
                <option value="annual">{dict.common.annual}</option>
                <option value="monthly">{dict.common.monthly}</option>
              </Select>
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">
              {locale === "hi" ? "क्या पूर्व में निगम से लाभ मिला है?" : "Received prior corporation benefit?"}
            </label>
            <Select value={priorBenefit} onChange={(e) => setPriorBenefit(e.target.value)}>
              <option value="no">{dict.common.no}</option>
              <option value="yes">{dict.common.yes}</option>
            </Select>
          </div>
          <Button className="w-full" onClick={evaluate}>
            {dict.home.ctaCheckEligibility}
          </Button>
        </Card>

        <div className="space-y-3 lg:col-span-2">
          {!checked ? (
            <Card className="p-8 text-center text-sm text-slate-500">
              {locale === "hi"
                ? "बाईं ओर विवरण भरकर 'पात्रता जांचें' पर क्लिक करें।"
                : "Fill in the details on the left and click 'Check Eligibility' to see indicative scheme matches."}
            </Card>
          ) : (
            results.map(({ scheme, matched, reasons }) => (
              <Card key={scheme.code} className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      {matched ? (
                        <Badge variant="green">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {locale === "hi" ? "संभावित पात्र (डेमो)" : "Likely Match (Demo)"}
                        </Badge>
                      ) : (
                        <Badge variant="red">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {locale === "hi" ? "मेच नहीं मिला" : "Not Matched"}
                        </Badge>
                      )}
                      <Badge variant="neutral">{scheme.currentVersion}</Badge>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-[#112169]">{tField(scheme.name, locale)}</h3>
                    {reasons.length > 0 && (
                      <ul className="mt-1.5 list-disc pl-4 text-xs text-slate-600">
                        {reasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Link href={`/schemes/${scheme.code}`}>
                      <Button size="sm" variant="outline">{dict.common.view}</Button>
                    </Link>
                    {matched && (
                      <Link href={`/applicant/applications/new?scheme=${scheme.code}`}>
                        <Button size="sm">{dict.home.ctaApply}</Button>
                      </Link>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </GovShell>
  );
}
