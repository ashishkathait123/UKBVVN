import type { BilingualText, NoticeItem } from "@/types";

export const MOCK_NOTICES: NoticeItem[] = [
  {
    id: "ntc-1",
    referenceNo: "UKBVVN/DEMO/2026-27/01",
    category: "scheme",
    publishedDate: "2026-11-15",
    active: true,
    title: {
      hi: "PM-AJAY एवं जीविका अवसर प्रोटोटाइप प्रदर्शन — सूचना",
      en: "PM-AJAY & Jeevika Avsar Prototype Demonstration Notice",
    },
    summary: {
      hi: "यह एक नमूना सूचना है। वास्तविक आवेदन विंडो और पात्रता नियम विभागीय शासनदेश के अनुसार लागू होंगे।",
      en: "This is a sample notice. Actual intake windows and eligibility rules will follow signed departmental Government Orders.",
    },
  },
  {
    id: "ntc-2",
    referenceNo: "UKBVVN/TRG/2024/HIST",
    category: "training",
    publishedDate: "2024-06-13",
    isHistorical: true,
    active: false,
    title: {
      hi: "प्रशिक्षण संस्थान प्रस्ताव आमंत्रण (जून 2024 — ऐतिहासिक संदर्भ)",
      en: "Training Institution Proposal Notice (June 2024 — Historical Reference)",
    },
    summary: {
      hi: "स्रोत दस्तावेज़ TrainingAdvertisementAdd.pdf (13 जून 2024) ऐतिहासिक है। जुलाई 2024 की समय-सीमा व बैंक विवरण सक्रिय नहीं हैं।",
      en: "Source document TrainingAdvertisementAdd.pdf (13 June 2024) is historical. July 2024 deadlines and bank details are not active.",
    },
  },
  {
    id: "ntc-3",
    referenceNo: "SOCW3/40/2022-XVII-A-3",
    category: "circular",
    publishedDate: "2022-12-14",
    active: true,
    title: {
      hi: "PM-AJAY / SCA to SCSP स्वरोजगार संचालन दिशा-निर्देश (संदर्भ)",
      en: "PM-AJAY / SCA to SCSP Self-Employment Operational Guideline (Ref.)",
    },
    summary: {
      hi: "14 दिसंबर 2022 के शासनदेश में जिला स्तरीय चयन समिति और व्यक्तिगत/समूह क्लस्टर परियोजनाओं का उल्लेख है। वर्तमान संशोधन की पुष्टि अपेक्षित है।",
      en: "The 14 Dec 2022 GO references the District Selection Committee and individual/group cluster projects. Latest amendments pending confirmation.",
    },
  },
  {
    id: "ntc-4",
    referenceNo: "UKBVVN/DEMO/2026-27/04",
    category: "general",
    publishedDate: "2026-12-01",
    active: true,
    title: {
      hi: "दस्तावेज़ अपलोड एवं द्विभाषी सहायता निर्देश (डेमो)",
      en: "Document Upload & Bilingual Assistance Guidelines (Demo)",
    },
    summary: {
      hi: "पोर्टल हिन्दी और अंग्रेज़ी दोनों भाषाओं में उपलब्ध है। प्रोटोटाइप में वास्तविक आधार, बैंक या OTP सेवा जुड़ी नहीं है।",
      en: "The portal operates in both Hindi and English. Live Aadhaar, bank, and OTP services are not connected in this prototype.",
    },
  },
];

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export const MOCK_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: {
      hi: "क्या यह वास्तविक सरकारी आवेदन पोर्टल है?",
      en: "Is this a live government application portal?",
    },
    answer: {
      hi: "नहीं। यह प्रस्तुति एवं परीक्षण के लिए बनाया गया फ्रंटएंड प्रोटोटाइप है। सभी आंकड़े, निर्णय, OTP और बैंक प्रतिक्रियाएं सिम्युलेटेड हैं।",
      en: "No. This is a frontend prototype built for discovery and demonstration. All data, decisions, OTPs, and bank responses are simulated.",
    },
  },
  {
    id: "faq-2",
    question: {
      hi: "क्या भाषा बदलने पर मेरा भरा हुआ फ़ॉर्म डेटा सुरक्षित रहता है?",
      en: "Does switching languages preserve my entered form data?",
    },
    answer: {
      hi: "हाँ। हिन्दी और अंग्रेज़ी दोनों एक ही डेटा मॉडल और स्टेट पर कार्य करते हैं, इसलिए भाषा बदलने से कोई जानकारी या फ़िल्टर नहीं खोता।",
      en: "Yes. Both Hindi and English operate on the same underlying state and data model, so switching languages preserves all inputs and filters.",
    },
  },
  {
    id: "faq-3",
    question: {
      hi: "क्या सभी ग्रामीण आवेदनों के लिए खण्ड विकास अधिकारी (BDO) सत्यापन अनिवार्य है?",
      en: "Is BDO verification mandatory for all rural applications?",
    },
    answer: {
      hi: "यह योजना के नियम विन्यास पर निर्भर करता है। प्रोटोटाइप में इसे सशर्त (ग्रामीण + BPL नियम) रखा गया है और विभागीय पुष्टि लंबित है।",
      en: "It depends on the active scheme configuration. In the prototype it is conditional (rural + BPL rule) pending department confirmation.",
    },
  },
  {
    id: "faq-4",
    question: {
      hi: "क्या प्रशिक्षण आवेदन और ऋण आवेदन एक ही प्रक्रिया हैं?",
      en: "Are training applications and loan applications the same workflow?",
    },
    answer: {
      hi: "नहीं। लाभार्थी प्रशिक्षण आवेदन, ऋण आवेदन और प्रशिक्षण प्रदाता पैनलबद्धता तीन अलग-अलग कार्यप्रवाह हैं जिन्हें साझा पोर्टल पर अलग रखा गया है।",
      en: "No. Beneficiary training applications, loan applications, and training-provider empanelment are three distinct workflows maintained separately.",
    },
  },
  {
    id: "faq-5",
    question: {
      hi: "मैं डेमो डेटा को प्रारंभिक स्थिति में कैसे रीसेट कर सकता हूँ?",
      en: "How can I reset demo data to its initial state?",
    },
    answer: {
      hi: "सुपर एडमिन सेटिंग्स या शीर्ष डेमो पट्टी में उपलब्ध 'डेमो डेटा रीसेट करें' बटन का उपयोग करें।",
      en: "Use the 'Reset Demo Data' button in Super Admin Settings or the header utility menu.",
    },
  },
];
