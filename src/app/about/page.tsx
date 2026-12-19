"use client";

import { GovShell } from "@/components/layout/GovShell";
import { Badge, Card, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";

export default function AboutPage() {
  const locale = usePortalStore((s) => s.locale);

  return (
    <GovShell mode="public">
      <PageHeader
        title={locale === "hi" ? "UKBVVN के बारे में" : "About UKBVVN"}
        subtitle={
          locale === "hi"
            ? "उत्तराखण्ड बहुउद्देशीय वित्त एवं विकास निगम — प्रोटोटाइप परिचय"
            : "Uttarakhand Bahuuddeshiya Vitt Evam Vikas Nigam — Prototype Overview"
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <Badge variant="amber" className="mb-3">
            {locale === "hi" ? "केवल संदर्भ परिचय (डेमो)" : "Reference Overview (Demo)"}
          </Badge>
          <h2 className="text-lg font-bold text-[#112169]">
            {locale === "hi" ? "निगम का उद्देश्य एवं कार्यक्षेत्र" : "Mandate & Scope"}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            {locale === "hi"
              ? "उत्तराखण्ड बहुउद्देशीय वित्त एवं विकास निगम अनुसूचित जाति (SC), अनुसूचित जनजाति (ST), अन्य पिछड़ा वर्ग (OBC), स्वच्छकार/सफाई कर्मी और दिव्यांगजनों के आर्थिक सशक्तिकरण, स्वरोजगार ऋण, कौशल प्रशिक्षण एवं पुनर्वास कार्यक्रमों के संचालन हेतु राज्य चैनलाइजिंग एजेंसी के रूप में कार्य करता है।"
              : "UKBVVN operates as a state channelising agency supporting economic empowerment, self-employment financing, skill training, and rehabilitation programmes for SC, ST, OBC, sanitation workers, and persons with disabilities."}
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-bold text-[#112169]">
            {locale === "hi" ? "पोर्टल की प्रमुख क्षमताएं" : "Platform Capabilities"}
          </h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-700 list-disc pl-5">
            <li>
              {locale === "hi"
                ? "संस्करण-आधारित योजना नियम और गतिशील द्विभाषी फ़ॉर्म इंजन"
                : "Versioned scheme rules and dynamic bilingual form engine"}
            </li>
            <li>
              {locale === "hi"
                ? "ऋण आवेदन, लाभार्थी प्रशिक्षण और प्रदाता पैनलबद्धता के पृथक कार्यप्रवाह"
                : "Separate workflows for loans, beneficiary training, and provider empanelment"}
            </li>
            <li>
              {locale === "hi"
                ? "बैंक ऋण, मार्जिन मनी और सरकारी अनुदान का अलग-अलग लेखांकन व समाधान"
                : "Independent tracking and reconciliation of bank loan, margin money, and grant"}
            </li>
            <li>
              {locale === "hi"
                ? "भूमिका-आधारित डैशबोर्ड, पारदर्शी समयरेखा और पूर्ण ऑडिट लॉग"
                : "Role-based dashboards, transparent applicant timeline, and immutable audit logs"}
            </li>
          </ul>
        </Card>
      </div>
    </GovShell>
  );
}
