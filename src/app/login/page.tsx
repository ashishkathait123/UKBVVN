"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldAlert, Smartphone, Users } from "lucide-react";
import { toast } from "sonner";
import { GovShell } from "@/components/layout/GovShell";
import { Badge, Button, Card, Input, PageHeader } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { ROLE_HOME_ROUTE } from "@/data/mock/users";

export default function LoginPage() {
  const router = useRouter();
  const locale = usePortalStore((s) => s.locale);
  const users = usePortalStore((s) => s.users);
  const loginAsUser = usePortalStore((s) => s.loginAsUser);
  const loginAsRole = usePortalStore((s) => s.loginAsRole);
  const dict = getDictionary(locale);

  const [tab, setTab] = useState<"roles" | "otp">("roles");
  const [mobile, setMobile] = useState("9800000101");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");

  const handleOtpVerify = () => {
    if (otp !== "123456") {
      toast.error(locale === "hi" ? "गलत डेमो OTP। कृपया 123456 दर्ज करें।" : "Invalid demo OTP. Enter 123456.");
      return;
    }
    loginAsRole("applicant");
    toast.success(locale === "hi" ? "डेमो OTP सत्यापित!" : "Demo OTP verified!");
    router.push("/applicant");
  };

  return (
    <GovShell mode="public">
      <PageHeader title={dict.auth.demoLoginTitle} subtitle={dict.auth.demoLoginSubtitle} />

      <div className="mb-6 flex items-start gap-2.5 rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-950">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <span>
          {locale === "hi"
            ? "प्रस्तुति व परीक्षण हेतु केवल डेमो लॉगिन। वास्तविक पासवर्ड, SSO या SMS गेटवे जुड़ा नहीं है।"
            : "Demo login for prototype presentation only. No real password, SSO, or SMS gateway is connected."}
        </span>
      </div>

      <div className="mb-6 flex gap-2">
        <Button variant={tab === "roles" ? "primary" : "outline"} onClick={() => setTab("roles")}>
          <Users className="h-4 w-4" />
          {dict.auth.selectRolePrompt}
        </Button>
        <Button variant={tab === "otp" ? "primary" : "outline"} onClick={() => setTab("otp")}>
          <Smartphone className="h-4 w-4" />
          {dict.auth.mobileOtpTab}
        </Button>
      </div>

      {tab === "roles" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((u) => (
            <Card key={u.id} className="flex flex-col justify-between p-4 hover:border-[#112169]/50 transition-colors">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="blue">{(dict.roles as Record<string, string>)[u.role] ?? u.role}</Badge>
                  {u.districtCode && <Badge variant="neutral">{u.districtCode}</Badge>}
                </div>
                <h2 className="mt-2 text-sm font-bold text-[#112169]">{tField(u.name, locale)}</h2>
                <p className="mt-0.5 text-xs text-slate-600">{tField(u.designation, locale)}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-500">{u.email}</p>
              </div>
              <Button
                size="sm"
                className="mt-4 w-full"
                onClick={() => {
                  loginAsUser(u.id);
                  toast.success(`${tField(u.name, locale)}`);
                  router.push(ROLE_HOME_ROUTE[u.role]);
                }}
              >
                {dict.auth.enterPortal} →
              </Button>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="max-w-md p-6 space-y-4">
          <Badge variant="amber">{dict.common.simulated}</Badge>
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-700">{dict.auth.mobileLabel}</label>
            <Input
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              maxLength={10}
              placeholder="9800000101"
            />
          </div>
          {!otpSent ? (
            <Button
              className="w-full"
              onClick={() => {
                if (mobile.replace(/\D/g, "").length !== 10) {
                  toast.error(locale === "hi" ? "कृपया 10 अंकों का मोबाइल नंबर दर्ज करें" : "Enter a 10-digit mobile number");
                  return;
                }
                setOtpSent(true);
                toast.info(locale === "hi" ? "डेमो OTP जारी: 123456 (कोई वास्तविक SMS नहीं)" : "Demo OTP generated: 123456 (no real SMS sent)");
              }}
            >
              {dict.auth.sendOtp}
            </Button>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">{dict.auth.otpLabel}</label>
                <Input value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} placeholder="123456" />
              </div>
              <Button className="w-full" onClick={handleOtpVerify}>
                {dict.auth.verifyOtp}
              </Button>
            </div>
          )}
          <div className="border-t pt-3 text-xs text-slate-600">
            <Link href="/register" className="text-[#112169] hover:underline">
              {dict.auth.registerTitle} →
            </Link>
          </div>
        </Card>
      )}
    </GovShell>
  );
}
