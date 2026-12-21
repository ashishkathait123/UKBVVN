"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Building2,
  ChevronRight,
  ClipboardCheck,
  FilePlus2,
  FileText,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Lock,
  Menu,
  MessageSquareWarning,
  ScrollText,
  Settings,
  ShieldCheck,
  UserCheck,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Badge, Button, Card } from "@/components/ui/primitives";
import { PublicHeader } from "@/components/public-site/PublicHeader";
import { PublicFooter } from "@/components/public-site/PublicFooter";
import { CookieConsent } from "@/components/public-site/CookieConsent";
import { ROLE_HOME_ROUTE } from "@/data/mock/users";
import type { UserRole } from "@/types";

interface NavItem {
  href: string;
  labelKey: string;
  icon: React.ReactNode;
}

type PortalMode = "public" | "applicant" | "officer" | "district" | "state" | "finance" | "training" | "admin";

const MODE_ALLOWED_ROLES: Record<Exclude<PortalMode, "public">, UserRole[]> = {
  applicant: ["applicant", "assisted_operator", "super_admin"],
  officer: ["block_officer", "district_officer", "committee_member", "state_officer", "super_admin"],
  district: ["district_officer", "committee_member", "state_officer", "super_admin"],
  state: ["state_officer", "super_admin"],
  finance: ["bank_officer", "finance_officer", "state_officer", "super_admin"],
  training: ["training_officer", "training_provider", "state_officer", "super_admin"],
  admin: ["super_admin", "auditor"],
};

const emptySubscribe = () => () => {};

export function GovShell({
  children,
  mode = "public",
  fullWidthPublic = false,
}: {
  children: React.ReactNode;
  mode?: PortalMode;
  fullWidthPublic?: boolean;
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const locale = usePortalStore((s) => s.locale);
  const currentUser = usePortalStore((s) => s.currentUser);
  const activeLocale = mounted ? locale : "hi";
  const dict = getDictionary(activeLocale);

  const isAuthorizedForMode = (() => {
    if (mode === "public") return true;
    if (!mounted) return true;
    if (!currentUser) return false;
    if (currentUser.role === "auditor" && mode === "admin") {
      return pathname === "/admin/audit" || pathname === "/admin";
    }
    return MODE_ALLOWED_ROLES[mode].includes(currentUser.role);
  })();

  const portalNavByMode: Record<Exclude<PortalMode, "public">, NavItem[]> = {
    applicant: [
      { href: "/applicant", labelKey: "dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
      { href: "/applicant/applications", labelKey: "myApplications", icon: <FileText className="h-4 w-4" /> },
      { href: "/applicant/applications/new", labelKey: "newApplication", icon: <FilePlus2 className="h-4 w-4" /> },
      { href: "/applicant/documents", labelKey: "documents", icon: <ClipboardCheck className="h-4 w-4" /> },
      { href: "/applicant/grievances", labelKey: "grievances", icon: <MessageSquareWarning className="h-4 w-4" /> },
      { href: "/applicant/notifications", labelKey: "notifications", icon: <Bell className="h-4 w-4" /> },
      { href: "/applicant/profile", labelKey: "profile", icon: <UserCheck className="h-4 w-4" /> },
    ],
    officer: [
      { href: "/officer", labelKey: "scrutinyQueue", icon: <ClipboardCheck className="h-4 w-4" /> },
      { href: "/district", labelKey: "districtPortal", icon: <Building2 className="h-4 w-4" /> },
      { href: "/district/committee", labelKey: "committee", icon: <Users className="h-4 w-4" /> },
    ],
    district: [
      { href: "/district", labelKey: "dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
      { href: "/district/applications", labelKey: "districtApps", icon: <FileText className="h-4 w-4" /> },
      { href: "/district/committee", labelKey: "committee", icon: <Users className="h-4 w-4" /> },
      { href: "/district/reports", labelKey: "reports", icon: <ScrollText className="h-4 w-4" /> },
      { href: "/officer", labelKey: "scrutinyQueue", icon: <ClipboardCheck className="h-4 w-4" /> },
    ],
    state: [
      { href: "/state", labelKey: "dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
      { href: "/state/schemes", labelKey: "schemeAnalytics", icon: <FileText className="h-4 w-4" /> },
      { href: "/state/districts", labelKey: "districtCompare", icon: <Building2 className="h-4 w-4" /> },
      { href: "/state/approvals", labelKey: "hoApprovals", icon: <ShieldCheck className="h-4 w-4" /> },
      { href: "/state/reports", labelKey: "reports", icon: <ScrollText className="h-4 w-4" /> },
    ],
    finance: [
      { href: "/finance", labelKey: "dashboard", icon: <Wallet className="h-4 w-4" /> },
      { href: "/finance/bank-queue", labelKey: "bankQueue", icon: <Landmark className="h-4 w-4" /> },
      { href: "/finance/sanctions", labelKey: "sanctions", icon: <ClipboardCheck className="h-4 w-4" /> },
      { href: "/finance/disbursements", labelKey: "disbursements", icon: <ScrollText className="h-4 w-4" /> },
    ],
    training: [
      { href: "/training", labelKey: "trainingPortal", icon: <GraduationCap className="h-4 w-4" /> },
      { href: "/training/batches", labelKey: "batches", icon: <Users className="h-4 w-4" /> },
      { href: "/training/provider", labelKey: "providerPortal", icon: <Building2 className="h-4 w-4" /> },
    ],
    admin:
      currentUser?.role === "auditor"
        ? [
            { href: "/admin", labelKey: "dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { href: "/admin/audit", labelKey: "auditLogs", icon: <ScrollText className="h-4 w-4" /> },
          ]
        : [
            { href: "/admin", labelKey: "dashboard", icon: <LayoutDashboard className="h-4 w-4" /> },
            { href: "/admin/users", labelKey: "usersRoles", icon: <Users className="h-4 w-4" /> },
            { href: "/admin/schemes", labelKey: "schemeConfig", icon: <FileText className="h-4 w-4" /> },
            { href: "/admin/masters", labelKey: "masters", icon: <Building2 className="h-4 w-4" /> },
            { href: "/admin/audit", labelKey: "auditLogs", icon: <ScrollText className="h-4 w-4" /> },
            { href: "/admin/data-migration", labelKey: "dataMigration", icon: <Landmark className="h-4 w-4" /> },
            { href: "/admin/settings", labelKey: "settings", icon: <Settings className="h-4 w-4" /> },
          ],
  };

  const sideLinks = mode === "public" ? [] : portalNavByMode[mode];

  const pathSegments = pathname.split("/").filter(Boolean);
  const segLabelMap: Record<string, string> = {
    applicant: dict.nav.applicantPortal,
    applications: dict.nav.myApplications,
    new: dict.nav.newApplication,
    edit: dict.common.edit,
    documents: dict.nav.documents,
    grievances: dict.nav.grievances,
    notifications: dict.nav.notifications,
    profile: dict.nav.profile,
    officer: dict.nav.officerPortal,
    cases: dict.nav.scrutinyQueue,
    district: dict.nav.districtPortal,
    committee: dict.nav.committee,
    reports: dict.nav.reports,
    state: dict.nav.statePortal,
    schemes: dict.nav.schemes,
    districts: dict.nav.districtCompare,
    approvals: dict.nav.hoApprovals,
    finance: dict.nav.financePortal,
    "bank-queue": dict.nav.bankQueue,
    sanctions: dict.nav.sanctions,
    disbursements: dict.nav.disbursements,
    training: dict.nav.trainingPortal,
    batches: dict.nav.batches,
    provider: dict.nav.providerPortal,
    admin: dict.nav.adminPortal,
    users: dict.nav.usersRoles,
    masters: dict.nav.masters,
    audit: dict.nav.auditLogs,
    "data-migration": dict.nav.dataMigration,
    settings: dict.nav.settings,
    about: dict.nav.about,
    eligibility: dict.nav.eligibility,
    notices: dict.nav.notices,
    faqs: dict.nav.faqs,
    contact: dict.nav.contact,
    login: dict.common.login,
    register: dict.common.register,
  };

  const authorizedPortalLinks = [
    { href: "/", label: `← ${dict.nav.home}`, allowed: true },
    { href: "/applicant", label: dict.nav.applicantPortal, allowed: !currentUser || MODE_ALLOWED_ROLES.applicant.includes(currentUser.role) },
    { href: "/officer", label: dict.nav.officerPortal, allowed: !!currentUser && MODE_ALLOWED_ROLES.officer.includes(currentUser.role) },
    { href: "/district", label: dict.nav.districtPortal, allowed: !!currentUser && MODE_ALLOWED_ROLES.district.includes(currentUser.role) },
    { href: "/state", label: dict.nav.statePortal, allowed: !!currentUser && MODE_ALLOWED_ROLES.state.includes(currentUser.role) },
    { href: "/finance", label: dict.nav.financePortal, allowed: !!currentUser && MODE_ALLOWED_ROLES.finance.includes(currentUser.role) },
    { href: "/training", label: dict.nav.trainingPortal, allowed: !!currentUser && MODE_ALLOWED_ROLES.training.includes(currentUser.role) },
    { href: "/admin", label: dict.nav.adminPortal, allowed: !!currentUser && MODE_ALLOWED_ROLES.admin.includes(currentUser.role) },
  ].filter((l) => l.allowed);

  return (
    <div className="min-h-screen flex flex-col bg-[#eef2fb] pb-16 sm:pb-14" lang={activeLocale}>
      <PublicHeader />

      {/* Portal Mobile Sub-Menu Trigger */}
      {mode !== "public" && (
        <div className="no-print border-b border-slate-200 bg-white px-4 py-2 lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 rounded-sm border border-[#b5c3e3] px-3 py-1 text-xs font-semibold text-[#112169]"
          >
            <Menu className="h-4 w-4" />
            {(dict.nav as Record<string, string>)[`${mode}Portal`] ?? mode}
          </button>
        </div>
      )}

      {/* Body */}
      {mode === "public" && fullWidthPublic ? (
        <main id="main-content" className="flex-1 focus:outline-none">
          {children}
        </main>
      ) : (
        <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6">
          {mode !== "public" && (
            <aside className="no-print hidden lg:flex lg:w-60 lg:shrink-0 lg:flex-col gap-4">
              <div className="overflow-hidden rounded-sm border border-[#c2cee8] bg-white shadow-xs">
                <div className="bg-[#112169] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white">
                  {(dict.nav as Record<string, string>)[`${mode}Portal`] ?? mode}
                </div>
                <nav className="flex flex-col divide-y divide-slate-100" aria-label="Portal sidebar">
                  {sideLinks.map((item) => {
                    const active = pathname === item.href || (item.href !== `/${mode}` && pathname.startsWith(item.href + "/"));
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-2.5 border-l-[3px] px-3.5 py-2.5 text-sm font-medium transition-colors",
                          active
                            ? "border-l-[#112169] bg-[#eef2fb] font-semibold text-[#112169]"
                            : "border-l-transparent text-slate-700 hover:bg-slate-50"
                        )}
                      >
                        {item.icon}
                        <span>{(dict.nav as Record<string, string>)[item.labelKey]}</span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="overflow-hidden rounded-sm border border-slate-200 bg-white shadow-xs">
                <div className="border-b border-slate-200 bg-slate-100 px-3.5 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-700">
                  {dict.footer.portals}
                </div>
                <div className="flex flex-col divide-y divide-slate-100 text-xs">
                  {authorizedPortalLinks.map((pl) => (
                    <Link key={pl.href} href={pl.href} className="px-3.5 py-2 text-slate-700 hover:bg-[#eef2fb] hover:text-[#112169]">
                      {pl.label}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          )}

          {drawerOpen && mode !== "public" && (
            <div className="fixed inset-0 z-50 flex lg:hidden">
              <div className="fixed inset-0 bg-slate-900/50" onClick={() => setDrawerOpen(false)} />
              <div className="relative z-10 flex w-72 flex-col bg-white p-4 shadow-xl">
                <div className="mb-4 flex items-center justify-between border-b pb-3">
                  <span className="font-bold text-[#112169]">{dict.brand.shortName}</span>
                  <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <nav className="flex flex-col gap-1">
                  {sideLinks.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-sm px-3 py-2 text-sm font-medium",
                        pathname === item.href ? "bg-[#112169] text-white" : "text-slate-700 hover:bg-slate-100"
                      )}
                    >
                      {item.icon}
                      <span>{(dict.nav as Record<string, string>)[item.labelKey]}</span>
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          )}

          <main id="main-content" className="min-w-0 flex-1 focus:outline-none">
            {pathname !== "/" && pathSegments.length > 0 && (
              <nav aria-label="Breadcrumb" className="no-print mb-3 flex flex-wrap items-center gap-1 rounded-sm border border-[#d4dceb] bg-white px-3 py-1.5 text-xs text-slate-600">
                <Link href="/" className="font-medium hover:text-[#112169] hover:underline">{dict.nav.home}</Link>
                {pathSegments.map((seg, idx) => {
                  const href = "/" + pathSegments.slice(0, idx + 1).join("/");
                  const label = segLabelMap[seg] ?? seg;
                  const isLast = idx === pathSegments.length - 1;
                  return (
                    <span key={href} className="inline-flex items-center gap-1">
                      <ChevronRight className="h-3 w-3 text-slate-400" />
                      {isLast ? (
                        <span className="font-semibold text-[#112169]">{label}</span>
                      ) : (
                        <Link href={href} className="hover:text-[#112169] hover:underline">{label}</Link>
                      )}
                    </span>
                  );
                })}
              </nav>
            )}

            {!isAuthorizedForMode ? (
              <Card className="mx-auto max-w-xl p-8 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-800">
                  <Lock className="h-6 w-6" />
                </div>
                <Badge variant="amber" className="mb-3">{dict.common.simulated}</Badge>
                <h1 className="text-lg font-bold text-[#112169]">
                  {activeLocale === "hi"
                    ? "वर्तमान डेमो भूमिका के लिए पहुंच प्रतिबंधित"
                    : "Access Restricted for Current Demo Role"}
                </h1>
                <p className="mt-2 text-sm text-slate-600">
                  {activeLocale === "hi"
                    ? `आपका वर्तमान डेमो खाता (${currentUser ? (dict.roles as Record<string, string>)[currentUser.role] : "लॉगआउट"}) इस पोर्टल के लिए अधिकृत नहीं है। यह केवल फ्रंटएंड डेमो प्रतिबंध है — उत्पादन सुरक्षा नहीं।`
                    : `Your current demo account (${currentUser ? (dict.roles as Record<string, string>)[currentUser.role] : "Signed Out"}) is not authorized for this portal. This is a frontend prototype restriction only — not production security.`}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {currentUser && (
                    <Link href={ROLE_HOME_ROUTE[currentUser.role]}>
                      <Button>{activeLocale === "hi" ? "अपने पोर्टल पर जाएं" : "Go to My Portal"}</Button>
                    </Link>
                  )}
                  <Link href="/login">
                    <Button variant="outline">{dict.common.switchRole}</Button>
                  </Link>
                </div>
              </Card>
            ) : (
              children
            )}
          </main>
        </div>
      )}

      <PublicFooter />
      <CookieConsent />
    </div>
  );
}
