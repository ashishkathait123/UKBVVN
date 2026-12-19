"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader, Select } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { MOCK_DISTRICTS } from "@/data/mock/districts";

export default function RegisterPage() {
  const router = useRouter();
  const locale = usePortalStore((s) => s.locale);
  const registerDemoApplicant = usePortalStore((s) => s.registerDemoApplicant);
  const dict = getDictionary(locale);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [districtCode, setDistrictCode] = useState("DDN");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || mobile.replace(/\D/g, "").length !== 10) {
      toast.error(dict.applicant.validationError);
      return;
    }
    const dist = MOCK_DISTRICTS.find((d) => d.code === districtCode);
    registerDemoApplicant({
      name: name.trim(),
      mobile: mobile.replace(/\D/g, ""),
      email: email.trim() || undefined,
      districtCode,
      blockCode: dist?.blocks[0]?.code,
    });
    toast.success(locale === "hi" ? "डेमो खाता बन गया!" : "Demo applicant account created!");
    router.push("/applicant");
  };

  return (
    <GovShell mode="public">
      <PageHeader title={dict.auth.registerTitle} subtitle={dict.auth.registerSubtitle} />
      <Card className="max-w-lg p-6">
        <Badge variant="amber" className="mb-4">{dict.common.simulated}</Badge>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">{dict.auth.fullName} *</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">{dict.auth.mobileLabel} *</label>
            <Input value={mobile} onChange={(e) => setMobile(e.target.value)} maxLength={10} required />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">{dict.auth.emailOptional}</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">{dict.auth.selectDistrict} *</label>
            <Select value={districtCode} onChange={(e) => setDistrictCode(e.target.value)}>
              {MOCK_DISTRICTS.map((d) => (
                <option key={d.code} value={d.code}>{tField(d.name, locale)}</option>
              ))}
            </Select>
          </div>
          <Button type="submit" className="w-full">{dict.auth.registerButton}</Button>
        </form>
      </Card>
    </GovShell>
  );
}
