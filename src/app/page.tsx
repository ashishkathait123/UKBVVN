"use client";

import Link from "next/link";
import {
  Bell,
  Building2,
  ChevronRight,
  ClipboardCheck,
  FilePlus2,
  FileText,
  GraduationCap,
  Landmark,
  Link2,
  MessageSquareWarning,
  Search,
  Users,
  Wallet,
} from "lucide-react";
import { GovShell } from "@/components/layout/GovShell";
import { HeroCarousel } from "@/components/public-site/HeroCarousel";
import { Badge, Card } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { computeDashboardSummary } from "@/services/mock/dashboard.service";
import { formatCurrencyINR, formatDate, formatNumber } from "@/lib/utils";
import { MOCK_DISTRICTS } from "@/data/mock/districts";

export default function HomePage() {
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const applications = usePortalStore((s) => s.applications);
  const notices = usePortalStore((s) => s.notices);
  const dict = getDictionary(locale);
  const summary = computeDashboardSummary(applications);

  const citizenServices = [
    { href: "/schemes", icon: <Search className="h-5 w-5" />, label: { hi: "योजना खोजें", en: "Discover Schemes" } },
    { href: "/eligibility", icon: <ClipboardCheck className="h-5 w-5" />, label: { hi: "पात्रता जांचें", en: "Check Eligibility" } },
    { href: "/applicant/applications/new", icon: <FilePlus2 className="h-5 w-5" />, label: { hi: "ऑनलाइन आवेदन करें", en: "Apply Online" } },
    { href: "/applicant/applications", icon: <FileText className="h-5 w-5" />, label: { hi: "आवेदन की स्थिति देखें", en: "Track Application" } },
    { href: "/applicant/documents", icon: <Landmark className="h-5 w-5" />, label: { hi: "आवश्यक दस्तावेज़", en: "Required Documents" } },
    { href: "/applicant/grievances", icon: <MessageSquareWarning className="h-5 w-5" />, label: { hi: "शिकायत दर्ज करें", en: "Submit Grievance" } },
  ];

  const importantLinks = [
    { href: "/schemes/PM_AJAY_IND", label: { hi: "PM-AJAY व्यक्तिगत ऋण योजना", en: "PM-AJAY Individual Loan Scheme" } },
    { href: "/schemes/JEEVIKA_AVSAR", label: { hi: "जीविका अवसर प्रोत्साहन योजना", en: "Jeevika Avsar Protsahan Yojana" } },
    { href: "/schemes/SCST_SES", label: { hi: "स्वरोजगार योजना (SES)", en: "Self-Employment Scheme (SES)" } },
    { href: "/schemes/NAT_CORP", label: { hi: "राष्ट्रीय निगम ऋण योजनाएं", en: "National Corporation Loan Schemes" } },
    { href: "/schemes/SHILPI_GRAM", label: { hi: "शिल्पी ग्राम कारीगर प्रशिक्षण", en: "Shilpi Gram Artisan Training" } },
    { href: "/training/provider", label: { hi: "प्रशिक्षण प्रदाता पैनलबद्धता", en: "Training Provider Empanelment" } },
  ];

  return (
    <GovShell mode="public" fullWidthPublic>
      {/* 1. Edge-to-Edge MSME-Style Hero Carousel */}
      <HeroCarousel />

      {/* 2. Important Announcements Bar */}
      <div className="border-b border-[#d4dceb] bg-[#eef2fb]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 text-xs text-[#112169] sm:items-center">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-sm bg-[#c8102e] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
              <Bell className="h-3 w-3" />
              {locale === "hi" ? "सूचना" : "Announcement"}
            </span>
            <span>{dict.home.caveatNotice}</span>
          </div>
          <Link href="/notices" className="shrink-0 text-xs font-bold text-[#112169] hover:underline">
            {dict.home.viewAllNotices} →
          </Link>
        </div>
      </div>

      {/* 2b. Official State Leadership Section (CM & Social Welfare Minister) */}
      <section className="mx-auto max-w-7xl px-4 pt-8">
        <div className="rounded-sm border border-[#c2cee8] border-t-4 border-t-[#c8102e] bg-white p-5 shadow-xs sm:p-6">
          <h2 className="mb-5 border-b border-[#d4dceb] pb-2 text-center text-base font-extrabold uppercase tracking-wide text-[#112169] sm:text-left sm:text-lg">
            {locale === "hi" ? "माननीय नेतृत्व — उत्तराखण्ड शासन" : "Hon'ble Leadership — Government of Uttarakhand"}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
            {/* Hon'ble Chief Minister */}
            <div className="flex flex-col items-center gap-4 rounded-sm border border-[#c2cee8] bg-[#eef2fb]/60 p-4 text-center sm:flex-row sm:text-left">
              <div className="h-32 w-28 shrink-0 overflow-hidden rounded-sm border-2 border-[#112169] bg-white shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/leadership/cm-uttarakhand.jpg"
                  alt={locale === "hi" ? "श्री पुष्कर सिंह धामी, माननीय मुख्यमंत्री, उत्तराखण्ड" : "Shri Pushkar Singh Dhami, Hon'ble Chief Minister, Uttarakhand"}
                  className="h-[118%] w-full max-w-none object-cover object-top"
                />
              </div>
              <div>
                <span className="inline-block rounded-sm bg-[#c8102e] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {locale === "hi" ? "माननीय मुख्यमंत्री" : "Hon'ble Chief Minister"}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#112169]">
                  {locale === "hi" ? "श्री पुष्कर सिंह धामी" : "Shri Pushkar Singh Dhami"}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-700">
                  {locale === "hi" ? "माननीय मुख्यमंत्री, उत्तराखण्ड" : "Chief Minister, Uttarakhand"}
                </p>
              </div>
            </div>

            {/* Hon'ble Minister, Social Welfare Department */}
            <div className="flex flex-col items-center gap-4 rounded-sm border border-[#c2cee8] bg-[#eef2fb]/60 p-4 text-center sm:flex-row sm:text-left">
              <div className="h-32 w-28 shrink-0 overflow-hidden rounded-sm border-2 border-[#112169] bg-white shadow-xs">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/leadership/minister-social-welfare.jpg"
                  alt={locale === "hi" ? "श्री खजान दास, माननीय मंत्री, समाज कल्याण विभाग, उत्तराखण्ड" : "Shri Khajan Das, Hon'ble Minister, Social Welfare Department, Uttarakhand"}
                  className="h-[116%] w-full max-w-none object-cover object-top"
                />
              </div>
              <div>
                <span className="inline-block rounded-sm bg-[#112169] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">
                  {locale === "hi" ? "माननीय मंत्री" : "Hon'ble Minister"}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-[#112169]">
                  {locale === "hi" ? "श्री खजान दास" : "Shri Khajan Das"}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-slate-700">
                  {locale === "hi" ? "समाज कल्याण विभाग, उत्तराखण्ड" : "Social Welfare Department, Uttarakhand"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. MSME Screenshot-2 Signature Three-Column Institutional Section */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Column 1: Recent Documents & Circulars (2x2 Maroon-Bordered Cards) */}
          <div className="lg:col-span-5">
            <h2 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold text-[#112169]">
              <FileText className="h-6 w-6 stroke-[1.75]" />
              {locale === "hi" ? "हाल के दस्तावेज़ एवं सूचनाएं" : "Recent Documents & Notices"}
            </h2>
            <div className="grid gap-3.5 sm:grid-cols-2">
              {notices.slice(0, 4).map((n) => (
                <Link
                  key={n.id}
                  href="/notices"
                  className="group flex flex-col justify-between rounded-sm border border-[#b5c3e3] bg-white p-4 transition-colors hover:bg-[#eef2fb]/50"
                >
                  <div>
                    <div className="text-[11px] font-bold text-[#112169]">
                      {n.isHistorical
                        ? (locale === "hi" ? "ऐतिहासिक सूचना" : "Historical Ref.")
                        : n.category.toUpperCase()}
                    </div>
                    <h3 className="mt-1.5 text-xs font-semibold leading-snug text-slate-900 group-hover:text-[#112169]">
                      {tField(n.title, locale)}
                    </h3>
                  </div>
                  <div className="mt-3 text-[10px] text-slate-500">{formatDate(n.publishedDate, locale)}</div>
                </Link>
              ))}
            </div>
            <div className="mt-4 text-right">
              <Link
                href="/notices"
                className="inline-flex items-center gap-1 rounded-sm border border-[#112169] bg-white px-4 py-1.5 text-xs font-bold text-[#112169] hover:bg-[#eef2fb]"
              >
                {locale === "hi" ? "अधिक देखें" : "View More"}
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Explore User Persona (Matches MSME Center Blush Circle!) */}
          <div className="flex flex-col items-center text-center lg:col-span-3">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-extrabold text-[#112169]">
              <Users className="h-6 w-6 stroke-[1.75]" />
              {locale === "hi" ? "पोर्टल भूमिका चुनें" : "Explore User Persona"}
            </h2>
            <Link
              href="/login"
              className="group flex h-44 w-44 flex-col items-center justify-center rounded-full border-2 border-[#bcc8e6] bg-[#e4eaf8]/70 p-4 transition-transform hover:scale-105"
            >
              <Building2 className="h-14 w-14 text-[#112169] stroke-[1.5]" />
              <span className="mt-2 text-xs font-extrabold text-[#0b1648]">
                {locale === "hi" ? "आवेदक / अधिकारी" : "Citizen / Officer"}
              </span>
              <span className="mt-0.5 text-[10px] text-[#112169]/80">
                {locale === "hi" ? "12 डेमो भूमिकाएं" : "12 Demo Roles"}
              </span>
            </Link>
            <div className="mt-4 flex flex-wrap justify-center gap-1.5 text-[11px]">
              <Link href="/applicant" className="rounded-sm border border-[#b5c3e3] bg-white px-2.5 py-1 font-semibold text-[#112169] hover:bg-[#eef2fb]">
                {locale === "hi" ? "आवेदक" : "Applicant"}
              </Link>
              <Link href="/officer" className="rounded-sm border border-[#b5c3e3] bg-white px-2.5 py-1 font-semibold text-[#112169] hover:bg-[#eef2fb]">
                {locale === "hi" ? "अधिकारी" : "Officer"}
              </Link>
              <Link href="/finance" className="rounded-sm border border-[#b5c3e3] bg-white px-2.5 py-1 font-semibold text-[#112169] hover:bg-[#eef2fb]">
                {locale === "hi" ? "बैंक" : "Bank"}
              </Link>
            </div>
          </div>

          {/* Column 3: Important Links (Clean List + Maroon Scrollbar) */}
          <div className="lg:col-span-4">
            <h2 className="mb-5 flex items-center gap-2.5 text-lg font-extrabold text-[#112169]">
              <Link2 className="h-6 w-6 stroke-[1.75]" />
              {locale === "hi" ? "महत्वपूर्ण लिंक" : "Important Links"}
            </h2>
            <div className="maroon-scroll max-h-[250px] divide-y divide-[#d4dceb] overflow-y-auto pr-2">
              {importantLinks.map((lnk) => (
                <Link
                  key={lnk.href}
                  href={lnk.href}
                  className="flex items-center justify-between py-3 text-sm font-medium text-slate-800 hover:text-[#112169]"
                >
                  <span>{tField(lnk.label, locale)}</span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#112169]" />
                </Link>
              ))}
            </div>
            <div className="mt-4 text-right">
              <Link
                href="/schemes"
                className="inline-flex items-center gap-1 rounded-sm border border-[#112169] bg-white px-4 py-1.5 text-xs font-bold text-[#112169] hover:bg-[#eef2fb]"
              >
                {locale === "hi" ? "अधिक देखें" : "View More"}
                <ChevronRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MSME Screenshot-3 Signature Deep Maroon Band Section (Citizen Services + Schemes) */}
      <section className="w-full bg-[#112169] py-10 text-white">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2.5 text-xl font-extrabold">
              <Landmark className="h-6 w-6 text-amber-300" />
              {locale === "hi" ? "नागरिक सेवाएं एवं प्रमुख योजनाएं" : "Citizen Services & Key Schemes"}
            </h2>
            <Link href="/schemes" className="text-xs font-semibold text-amber-200 hover:underline">
              {dict.home.viewAllSchemes} →
            </Link>
          </div>

          {/* 6 Citizen Service White Cards inside Maroon Band */}
          <div className="mb-8 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
            {citizenServices.map((svc) => (
              <Link
                key={svc.href}
                href={svc.href}
                className="flex flex-col items-center justify-center rounded-sm bg-white px-3 py-4 text-center text-[#112169] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#eef2fb]"
              >
                <div className="mb-2 rounded-full bg-[#e4eaf8] p-2.5">{svc.icon}</div>
                <span className="text-xs font-bold leading-tight">{tField(svc.label, locale)}</span>
              </Link>
            ))}
          </div>

          {/* Scheme Highlights Grid (Crisp Square White Cards) */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {schemes.slice(0, 4).map((scheme) => (
              <div
                key={scheme.code}
                className="flex flex-col justify-between rounded-sm bg-white p-4 text-slate-900 shadow-sm"
              >
                <div>
                  <div className="mb-2 flex flex-wrap items-center gap-1.5">
                    <Badge variant="outline" className="border-[#b5c3e3] text-[#112169]">
                      {scheme.type.toUpperCase()}
                    </Badge>
                    <Badge variant="neutral">{scheme.currentVersion}</Badge>
                  </div>
                  <h3 className="text-sm font-bold text-[#112169]">{tField(scheme.name, locale)}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{tField(scheme.summary, locale)}</p>
                </div>
                <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                  <Link
                    href={`/schemes/${scheme.code}`}
                    className="flex-1 rounded-sm border border-[#112169] py-1.5 text-center text-xs font-semibold text-[#112169] hover:bg-[#eef2fb]"
                  >
                    {dict.common.view}
                  </Link>
                  <Link
                    href={`/applicant/applications/new?scheme=${scheme.code}`}
                    className="flex-1 rounded-sm bg-[#112169] py-1.5 text-center text-xs font-semibold text-white hover:bg-[#0b1648]"
                  >
                    {dict.home.ctaApply}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About UKBVVN & Sample Portal Statistics (Explicitly Labeled Demo) */}
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="rounded-sm border-[#c2cee8] p-6">
            <h2 className="text-lg font-extrabold text-[#112169]">
              {locale === "hi" ? "UKBVVN के बारे में" : "About UKBVVN"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              {locale === "hi"
                ? "उत्तराखण्ड बहुउद्देशीय वित्त एवं विकास निगम (UKBVVN) सामाजिक कल्याण एवं आर्थिक सशक्तिकरण के लिए राज्य चैनलाइजिंग एजेंसी के रूप में ऋण सहायता, कौशल प्रशिक्षण, शिल्पी विकास एवं पुनर्वास कार्यक्रम संचालित करता है।"
                : "UKBVVN acts as a state channelising agency delivering loan assistance, skill training, artisan development, and rehabilitation programmes. This portal prototype demonstrates bilingual end-to-end citizen and officer workflows."}
            </p>
            <div className="mt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-1 rounded-sm border border-[#112169] px-4 py-1.5 text-xs font-bold text-[#112169] hover:bg-[#eef2fb]"
              >
                {locale === "hi" ? "विस्तार से पढ़ें" : "Read More"} →
              </Link>
            </div>
          </Card>

          <Card className="rounded-sm border-[#c2cee8] p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#112169]">
                {locale === "hi" ? "पोर्टल आंकड़े (डेमो नमूना)" : "Portal Snapshot (Demo Sample)"}
              </h2>
              <Badge variant="amber">{dict.common.simulated}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-sm border border-[#d4dceb] bg-[#eef2fb] p-3">
                <div className="text-[11px] font-semibold text-slate-600">{dict.home.statsTotalApps}</div>
                <div className="mt-1 text-2xl font-extrabold text-[#112169]">{formatNumber(summary.total, locale)}</div>
              </div>
              <div className="rounded-sm border border-[#d4dceb] bg-[#eef2fb] p-3">
                <div className="text-[11px] font-semibold text-slate-600">{dict.home.statsSchemes}</div>
                <div className="mt-1 text-2xl font-extrabold text-[#112169]">{formatNumber(schemes.length, locale)}</div>
              </div>
              <div className="rounded-sm border border-[#d4dceb] bg-[#eef2fb] p-3">
                <div className="text-[11px] font-semibold text-slate-600">{dict.home.statsDistricts}</div>
                <div className="mt-1 text-2xl font-extrabold text-[#112169]">{formatNumber(MOCK_DISTRICTS.length, locale)}</div>
              </div>
              <div className="rounded-sm border border-[#d4dceb] bg-[#eef2fb] p-3">
                <div className="text-[11px] font-semibold text-slate-600">{dict.home.statsDisbursed}</div>
                <div className="mt-1 text-xl font-extrabold text-[#112169]">{formatCurrencyINR(summary.totalDisbursedAmount, locale)}</div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* 6. Training & Finance Strip */}
      <section className="mx-auto max-w-7xl px-4 pb-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Link
            href="/training"
            className="flex items-center justify-between rounded-sm border border-[#c2cee8] bg-white p-5 hover:bg-[#eef2fb]/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="rounded-sm bg-[#e4eaf8] p-3 text-[#112169]">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#112169]">{dict.nav.trainingPortal}</h3>
                <p className="text-xs text-slate-600">
                  {locale === "hi" ? "लाभार्थी प्रशिक्षण एवं प्रदाता पैनलबद्धता" : "Beneficiary Training & Provider Empanelment"}
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-[#112169]" />
          </Link>

          <Link
            href="/finance"
            className="flex items-center justify-between rounded-sm border border-[#c2cee8] bg-white p-5 hover:bg-[#eef2fb]/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="rounded-sm bg-[#e4eaf8] p-3 text-[#112169]">
                <Wallet className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#112169]">{dict.nav.financePortal}</h3>
                <p className="text-xs text-slate-600">
                  {locale === "hi" ? "बैंक मूल्यांकन, संस्वीकृति एवं संवितरण" : "Bank Appraisal, Sanctions & Disbursements"}
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-[#112169]" />
          </Link>
        </div>
      </section>
    </GovShell>
  );
}
