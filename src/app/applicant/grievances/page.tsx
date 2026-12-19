"use client";

import { useState } from "react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, Select, Textarea } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { formatDate } from "@/lib/utils";
import type { GrievanceItem } from "@/types";

export default function ApplicantGrievancesPage() {
  const locale = usePortalStore((s) => s.locale);
  const currentUser = usePortalStore((s) => s.currentUser);
  const grievances = usePortalStore((s) => s.grievances);
  const submitGrievance = usePortalStore((s) => s.submitGrievance);
  const dict = getDictionary(locale);

  const [subject, setSubject] = useState("");
  const [appRef, setAppRef] = useState("");
  const [category, setCategory] = useState<GrievanceItem["category"]>("delay");
  const [description, setDescription] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      toast.error(dict.applicant.validationError);
      return;
    }
    const created = submitGrievance({
      applicantId: currentUser?.id ?? "usr-applicant-1",
      applicationRef: appRef.trim() || undefined,
      subject: { hi: subject.trim(), en: subject.trim() },
      description: description.trim(),
      category,
      assignedToRole: "district_officer",
    });
    setSubject("");
    setAppRef("");
    setDescription("");
    toast.success(`${created.ticketNo}`);
  };

  return (
    <GovShell mode="applicant">
      <PageHeader title={dict.nav.grievances} />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="p-5">
          <h2 className="mb-3 text-sm font-bold text-[#112169]">
            {locale === "hi" ? "नई शिकायत दर्ज करें (डेमो)" : "Submit New Grievance (Demo)"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-3">
            <Input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder={locale === "hi" ? "विषय *" : "Subject *"} />
            <Input value={appRef} onChange={(e) => setAppRef(e.target.value)} placeholder={locale === "hi" ? "आवेदन संदर्भ संख्या (वैकल्पिक)" : "Application Ref (Optional)"} />
            <Select value={category} onChange={(e) => setCategory(e.target.value as GrievanceItem["category"])}>
              <option value="delay">{locale === "hi" ? "विलंब" : "Delay"}</option>
              <option value="document">{locale === "hi" ? "दस्तावेज़" : "Document"}</option>
              <option value="bank">{locale === "hi" ? "बैंक" : "Bank"}</option>
              <option value="technical">{locale === "hi" ? "तकनीकी" : "Technical"}</option>
              <option value="other">{locale === "hi" ? "अन्य" : "Other"}</option>
            </Select>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder={locale === "hi" ? "विवरण लिखें *" : "Describe your grievance *"} />
            <Button type="submit" className="w-full">{dict.common.submit}</Button>
          </form>
        </Card>

        <div className="space-y-3 lg:col-span-2">
          {grievances.map((g) => (
            <Card key={g.id} className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#112169]">{g.ticketNo}</span>
                  <Badge variant={g.status === "resolved" ? "green" : g.status === "in_progress" ? "blue" : "amber"}>{g.status}</Badge>
                </div>
                <span className="text-xs text-slate-500">{formatDate(g.createdAt, locale)}</span>
              </div>
              <h3 className="mt-1.5 text-sm font-semibold text-slate-900">{tField(g.subject, locale)}</h3>
              <p className="mt-1 text-xs text-slate-600">{g.description}</p>
              {g.applicationRef && <p className="mt-1 font-mono text-[11px] text-slate-500">Ref: {g.applicationRef}</p>}
            </Card>
          ))}
        </div>
      </div>
    </GovShell>
  );
}
