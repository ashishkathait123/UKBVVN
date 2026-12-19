"use client";

import { useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import { usePortalStore } from "@/store/usePortalStore";

const STORAGE_KEY = "ukbvvn-cookie-consent-v1";
const emptySub = () => () => {};

export function CookieConsent() {
  const locale = usePortalStore((s) => s.locale);
  const mounted = useSyncExternalStore(emptySub, () => true, () => false);
  const [dismissed, setDismissed] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  const savedChoice = mounted ? (typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null) : "loading";

  if (!mounted || savedChoice || dismissed) return null;

  const saveConsent = (choice: "all" | "essential" | "custom") => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ choice, analytics: choice === "all" ? true : choice === "custom" ? analyticsEnabled : false })
      );
    } catch {
      // ignore storage quota errors
    }
    setShowModal(false);
    setDismissed(true);
  };

  return (
    <>
      <div
        role="region"
        aria-label={locale === "hi" ? "कुकी सहमति पट्टी" : "Cookie consent banner"}
        className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[#d4dceb] bg-white px-4 py-3 shadow-[0_-4px_18px_rgba(0,0,0,0.08)]"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="text-xs leading-relaxed text-slate-800">
            <p className="font-bold text-slate-900">
              {locale === "hi"
                ? "यह वेबसाइट बेहतर उपयोगकर्ता अनुभव प्रदान करने के लिए कुकीज़ का उपयोग करती है।"
                : "This website uses cookies to provide a better user experience."}
            </p>
            <p className="text-[11px] text-slate-600">
              {locale === "hi" ? "स्वीकार करें पर क्लिक करके, आप हमारी उल्लिखित नीतियों से सहमत होते हैं " : "By clicking Accept, you agree to our stated policies. "}
              <button
                type="button"
                onClick={() => setShowModal(true)}
                className="font-semibold text-[#112169] underline hover:text-[#112169] cursor-pointer"
              >
                {locale === "hi" ? "कुकी सेटिंग" : "Cookie Settings"}
              </button>
              .
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="rounded-sm bg-[#e4eaf8] px-3.5 py-1.5 text-xs font-semibold text-[#0b1648] hover:bg-[#d0dcf2] cursor-pointer"
            >
              {locale === "hi" ? "कुकीज़ अनुकूलित करें" : "Customize Cookies"}
            </button>
            <button
              type="button"
              onClick={() => saveConsent("essential")}
              className="rounded-sm bg-[#e4eaf8] px-3.5 py-1.5 text-xs font-semibold text-[#0b1648] hover:bg-[#d0dcf2] cursor-pointer"
            >
              {locale === "hi" ? "वैकल्पिक कुकीज़ को अस्वीकार करें" : "Reject Optional"}
            </button>
            <button
              type="button"
              onClick={() => saveConsent("all")}
              className="rounded-sm bg-[#e4eaf8] px-3.5 py-1.5 text-xs font-semibold text-[#0b1648] hover:bg-[#d0dcf2] cursor-pointer"
            >
              {locale === "hi" ? "सभी कुकीज़ स्वीकार करें" : "Accept All"}
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
          <div className="w-full max-w-md rounded-sm border border-[#b5c3e3] bg-white p-5 shadow-xl">
            <div className="mb-3 flex items-center justify-between border-b pb-2">
              <h2 className="text-sm font-bold text-[#112169]">
                {locale === "hi" ? "कुकी प्राथमिकताएं" : "Cookie Preferences"}
              </h2>
              <button type="button" onClick={() => setShowModal(false)} aria-label="Close" className="cursor-pointer text-slate-500 hover:text-slate-900">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3 text-xs">
              <label className="flex items-start justify-between gap-3 rounded-sm border border-slate-200 bg-slate-50 p-3">
                <div>
                  <div className="font-bold text-slate-900">{locale === "hi" ? "आवश्यक कुकीज़ (सदैव सक्रिय)" : "Essential Cookies (Always Active)"}</div>
                  <p className="text-slate-600">{locale === "hi" ? "भाषा प्राथमिकता और डेमो सत्र सहेजने हेतु।" : "Required for language preference and demo session state."}</p>
                </div>
                <input type="checkbox" checked readOnly className="mt-1 h-4 w-4 accent-[#112169]" />
              </label>
              <label className="flex items-start justify-between gap-3 rounded-sm border border-slate-200 p-3 cursor-pointer">
                <div>
                  <div className="font-bold text-slate-900">{locale === "hi" ? "वैकल्पिक विश्लेषण कुकीज़" : "Optional Analytics Cookies"}</div>
                  <p className="text-slate-600">{locale === "hi" ? "प्रोटोटाइप में कोई बाहरी ट्रैकिंग सक्रिय नहीं है।" : "No external tracking is active in this prototype."}</p>
                </div>
                <input
                  type="checkbox"
                  checked={analyticsEnabled}
                  onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#112169]"
                />
              </label>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => saveConsent("essential")}
                className="rounded-sm border border-[#b5c3e3] px-3 py-1.5 text-xs font-semibold text-[#112169] hover:bg-[#eef2fb] cursor-pointer"
              >
                {locale === "hi" ? "केवल आवश्यक" : "Essential Only"}
              </button>
              <button
                type="button"
                onClick={() => saveConsent("custom")}
                className="rounded-sm bg-[#112169] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0b1648] cursor-pointer"
              >
                {locale === "hi" ? "प्राथमिकताएं सहेजें" : "Save Preferences"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
