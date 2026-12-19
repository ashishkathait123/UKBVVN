import type { BilingualText } from "@/types";

export interface PublicNavItem {
  id: string;
  label: BilingualText;
  href: string;
  children?: Array<{
    label: BilingualText;
    href: string;
  }>;
}

export const PUBLIC_NAV_ITEMS: PublicNavItem[] = [
  {
    id: "home",
    label: { hi: "मुख्य पृष्ठ", en: "Home" },
    href: "/",
  },
  {
    id: "about",
    label: { hi: "हमारे बारे में", en: "About Us" },
    href: "/about",
    children: [
      { label: { hi: "निगम का परिचय", en: "About UKBVVN" }, href: "/about" },
      { label: { hi: "सामान्य प्रश्न (FAQ)", en: "Frequently Asked Questions" }, href: "/faqs" },
      { label: { hi: "कार्यालय निर्देशिका", en: "District Directory" }, href: "/contact" },
    ],
  },
  {
    id: "schemes",
    label: { hi: "योजनाएं", en: "Schemes" },
    href: "/schemes",
    children: [
      { label: { hi: "सभी योजनाएं देखें", en: "All Schemes" }, href: "/schemes" },
      { label: { hi: "पात्रता जांच विज़ार्ड", en: "Eligibility Pre-Check" }, href: "/eligibility" },
      { label: { hi: "PM-AJAY व्यक्तिगत ऋण", en: "PM-AJAY Individual Loan" }, href: "/schemes/PM_AJAY_IND" },
      { label: { hi: "जीविका अवसर प्रोत्साहन", en: "Jeevika Avsar Yojana" }, href: "/schemes/JEEVIKA_AVSAR" },
      { label: { hi: "शिल्पी ग्राम योजना", en: "Shilpi Gram Scheme" }, href: "/schemes/SHILPI_GRAM" },
    ],
  },
  {
    id: "apply",
    label: { hi: "आवेदन सेवाएं", en: "Apply Online" },
    href: "/applicant/applications/new",
    children: [
      { label: { hi: "नया आवेदन शुरू करें", en: "Start New Application" }, href: "/applicant/applications/new" },
      { label: { hi: "आवेदक डैशबोर्ड", en: "Applicant Dashboard" }, href: "/applicant" },
      { label: { hi: "आवेदन स्थिति ट्रैक करें", en: "Track Application Status" }, href: "/applicant/applications" },
      { label: { hi: "शिकायत दर्ज करें", en: "Submit Grievance" }, href: "/applicant/grievances" },
    ],
  },
  {
    id: "documents",
    label: { hi: "दस्तावेज़", en: "Documents" },
    href: "/applicant/documents",
    children: [
      { label: { hi: "दस्तावेज़ वॉल्ट", en: "Document Vault" }, href: "/applicant/documents" },
      { label: { hi: "योजना-वार चेकलिस्ट", en: "Scheme-Wise Checklists" }, href: "/schemes" },
      { label: { hi: "परिपत्र एवं सूचनाएं", en: "Circulars & Notices" }, href: "/notices" },
    ],
  },
  {
    id: "notices",
    label: { hi: "सूचनाएं", en: "Notices" },
    href: "/notices",
  },
  {
    id: "media",
    label: { hi: "मीडिया", en: "Media" },
    href: "/training",
    children: [
      { label: { hi: "प्रशिक्षण कार्यक्रम", en: "Training Programmes" }, href: "/training" },
      { label: { hi: "प्रशिक्षण प्रदाता पैनलबद्धता", en: "Provider Empanelment" }, href: "/training/provider" },
    ],
  },
  {
    id: "contact",
    label: { hi: "संपर्क करें", en: "Contact Us" },
    href: "/contact",
  },
];
