"use client";

import Link from "next/link";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";

export function PublicFooter() {
  const locale = usePortalStore((s) => s.locale);
  const dict = getDictionary(locale);

  return (
    <footer className="no-print mt-12 border-t-4 border-[#c8102e] bg-[#0b1648] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="text-base font-bold text-white">{dict.brand.fullName}</div>
          <p className="mt-2 text-xs leading-relaxed text-blue-100/80">{dict.footer.disclaimer}</p>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-blue-200/80">
            <span>{locale === "hi" ? "अंतिम अद्यतन: 19 दिसंबर 2026" : "Last Updated: 19 Dec 2026"}</span>
            <span>• {locale === "hi" ? "संस्करण 5.0 आधार" : "Baseline v5.0"}</span>
          </div>
        </div>

        <div>
          <h3 className="border-b border-white/20 pb-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            {dict.footer.quickLinks}
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            <li><Link href="/about" className="hover:text-amber-200 hover:underline">{dict.nav.about}</Link></li>
            <li><Link href="/schemes" className="hover:text-amber-200 hover:underline">{dict.nav.schemes}</Link></li>
            <li><Link href="/eligibility" className="hover:text-amber-200 hover:underline">{dict.nav.eligibility}</Link></li>
            <li><Link href="/notices" className="hover:text-amber-200 hover:underline">{dict.nav.notices}</Link></li>
            <li><Link href="/faqs" className="hover:text-amber-200 hover:underline">{dict.nav.faqs}</Link></li>
            <li><Link href="/contact" className="hover:text-amber-200 hover:underline">{dict.nav.contact}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="border-b border-white/20 pb-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
            {locale === "hi" ? "नीतियां एवं पोर्टल" : "Policies & Portals"}
          </h3>
          <ul className="mt-2.5 space-y-1.5 text-xs">
            <li><Link href="/applicant" className="hover:text-amber-200 hover:underline">{dict.nav.applicantPortal}</Link></li>
            <li><Link href="/officer" className="hover:text-amber-200 hover:underline">{dict.nav.officerPortal}</Link></li>
            <li><Link href="/district" className="hover:text-amber-200 hover:underline">{dict.nav.districtPortal}</Link></li>
            <li><Link href="/state" className="hover:text-amber-200 hover:underline">{dict.nav.statePortal}</Link></li>
            <li><Link href="/finance" className="hover:text-amber-200 hover:underline">{dict.nav.financePortal}</Link></li>
            <li><Link href="/training" className="hover:text-amber-200 hover:underline">{dict.nav.trainingPortal}</Link></li>
            <li><Link href="/admin" className="hover:text-amber-200 hover:underline">{dict.nav.adminPortal}</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#060d2d] py-3 text-center text-[11px] text-blue-100/70">
        {locale === "hi"
          ? "वेबसाइट नीतियां | सुलभता विवरण | गोपनीयता नीति | नियम एवं शर्तें (प्लेसहोल्डर) — डेमो प्रोटोटाइप"
          : "Website Policies | Accessibility Statement | Privacy Policy | Terms & Conditions (Placeholder) — Demo Prototype"}
      </div>
    </footer>
  );
}
