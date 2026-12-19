"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { usePortalStore } from "@/store/usePortalStore";
import { tField } from "@/lib/i18n";
import type { BilingualText } from "@/types";

interface Slide {
  id: string;
  imageSrc: string;
  imageAlt: BilingualText;
  tag: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  ctaLabel: BilingualText;
  ctaHref: string;
}

const SLIDES: Slide[] = [
  {
    id: "slide-1",
    imageSrc: "/images/banners/women-artisans.jpg",
    imageAlt: {
      hi: "उत्तराखण्ड में रिंगाल हस्तशिल्प एवं हथकरघा कार्यशाला में कार्यरत महिला उद्यमी",
      en: "Rural Uttarakhand women entrepreneurs crafting Ringal bamboo baskets and handloom weaving",
    },
    tag: { hi: "प्रोटोटाइप प्रदर्शन — डेमो सामग्री", en: "Prototype Demonstration — Sample Content" },
    title: {
      hi: "उत्तराखण्ड में स्वरोजगार एवं हस्तशिल्प के नए अवसर",
      en: "New Self-Employment & Handicraft Opportunities in Uttarakhand",
    },
    subtitle: {
      hi: "शिल्पी ग्राम, जीविका अवसर एवं PM-AJAY के अंतर्गत पात्र नागरिकों के लिए एकीकृत डिजिटल आवेदन और पारदर्शी स्थिति ट्रैकिंग मंच।",
      en: "A unified digital platform for Shilpi Gram, Jeevika Avsar, and PM-AJAY scheme discovery, online applications, and transparent tracking.",
    },
    ctaLabel: { hi: "योजनाएं देखें", en: "Explore Schemes" },
    ctaHref: "/schemes",
  },
  {
    id: "slide-2",
    imageSrc: "/images/banners/vocational-training.jpg",
    imageAlt: {
      hi: "उत्तराखण्ड प्रशिक्षण केंद्र में इलेक्ट्रॉनिक्स एवं कंप्यूटर कौशल विकास प्रशिक्षण लेते युवा",
      en: "Young trainees participating in electronics repair and digital computer skill development in Uttarakhand",
    },
    tag: { hi: "कौशल विकास एवं प्रशिक्षण कार्यक्रम (डेमो)", en: "Skill Development & Training Programmes (Demo)" },
    title: {
      hi: "युवाओं के लिए व्यावसायिक प्रशिक्षण एवं क्षमता निर्माण",
      en: "Vocational Training & Capacity Building for Youth",
    },
    subtitle: {
      hi: "लाभार्थी प्रशिक्षण आवेदन और प्रशिक्षण प्रदाता पैनलबद्धता के पृथक एवं स्पष्ट कार्यप्रवाह।",
      en: "Separate, transparent workflows for beneficiary training enrolment and training-provider empanelment.",
    },
    ctaLabel: { hi: "प्रशिक्षण कार्यक्रम देखें", en: "View Training Programmes" },
    ctaHref: "/training",
  },
  {
    id: "slide-3",
    imageSrc: "/images/banners/rural-enterprise.jpg",
    imageAlt: {
      hi: "उत्तराखण्ड की पहाड़ियों में स्थानीय डेयरी एवं कृषि सूक्ष्म उद्यम दुकान",
      en: "Thriving rural dairy and organic produce micro-enterprise in the foothills of Uttarakhand",
    },
    tag: { hi: "बैंक-लिंक्ड स्वरोजगार ऋण (डेमो)", en: "Bank-Linked Self-Employment Loans (Demo)" },
    title: {
      hi: "पात्र लाभार्थियों के लिए वित्तीय सहायता एवं आसान ट्रैकिंग",
      en: "Financial Assistance & Transparent Online Tracking",
    },
    subtitle: {
      hi: "आवेदन, जिला समिति संस्तुति, बैंक मूल्यांकन और संवितरण किस्तों की प्रत्येक चरण पर ऑनलाइन निगरानी।",
      en: "Track every stage from application scrutiny and committee recommendation to bank appraisal and disbursement.",
    },
    ctaLabel: { hi: "अभी आवेदन करें", en: "Apply Online" },
    ctaHref: "/applicant/applications/new",
  },
];

export function HeroCarousel() {
  const locale = usePortalStore((s) => s.locale);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [playing]);

  const slide = SLIDES[index];
  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={locale === "hi" ? "मुख्य छायाचित्र बैनर स्लाइडर" : "Featured Photographic Banner Carousel"}
      className="relative w-full overflow-hidden border-b-4 border-[#c8102e] bg-[#0b1648]"
    >
      <div className="relative h-[320px] w-full sm:h-[400px] lg:h-[470px]">
        {/* Real full-width Uttarakhand photograph */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.imageSrc}
          alt={tField(slide.imageAlt, locale)}
          className="h-full w-full object-cover object-center transition-opacity duration-500"
        />

        {/* Subtle editorial left-to-right scrim for crisp text legibility without hiding the photo */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0a1545]/90 via-[#112169]/60 to-transparent"
        />

        {/* Overlay content */}
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-7xl px-14 sm:px-16">
            <div className="max-w-xl text-white">
              <span className="inline-block rounded-sm border border-amber-300/70 bg-black/45 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-amber-200 backdrop-blur-xs">
                {tField(slide.tag, locale)}
              </span>
              <h1 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight drop-shadow-sm sm:text-4xl">
                {tField(slide.title, locale)}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-white/95 drop-shadow-sm sm:text-base">
                {tField(slide.subtitle, locale)}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={slide.ctaHref}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#112169] px-5 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:bg-[#0b1648]"
                >
                  {tField(slide.ctaLabel, locale)} →
                </Link>
                <Link
                  href="/eligibility"
                  className="inline-flex items-center gap-2 rounded-sm border border-white/80 bg-white/95 px-4 py-2.5 text-sm font-bold text-[#112169] shadow-md transition-colors hover:bg-[#eef2fb]"
                >
                  {locale === "hi" ? "पात्रता जांचें" : "Check Eligibility"}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Dark square left/right controls matching MSME screenshots */}
        <button
          type="button"
          onClick={prev}
          aria-label={locale === "hi" ? "पिछली स्लाइड" : "Previous slide"}
          className="absolute left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/75 text-white hover:bg-black sm:left-4 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label={locale === "hi" ? "अगली स्लाइड" : "Next slide"}
          className="absolute right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-black/75 text-white hover:bg-black sm:right-4 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Bottom centered pagination + pause/play */}
        <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/50 px-3.5 py-1.5 backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? (locale === "hi" ? "रोकें" : "Pause carousel") : (locale === "hi" ? "चलाएं" : "Play carousel")}
            className="text-white hover:text-amber-300 cursor-pointer"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          </button>
          <div className="flex items-center gap-1.5">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${locale === "hi" ? "स्लाइड" : "Slide"} ${i + 1}`}
                className={`h-2.5 rounded-sm transition-all cursor-pointer ${
                  i === index ? "w-6 bg-amber-400" : "w-2.5 bg-white/60 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
