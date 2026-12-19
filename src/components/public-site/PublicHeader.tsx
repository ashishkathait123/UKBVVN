"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Accessibility,
  ChevronDown,
  Contrast,
  LogIn,
  Menu,
  RotateCcw,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { PUBLIC_NAV_ITEMS } from "@/config/navigation";
import { GovernmentSearch } from "@/components/public-site/GovernmentSearch";
import { usePortalStore } from "@/store/usePortalStore";
import { getDictionary, tField } from "@/lib/i18n";
import { ROLE_HOME_ROUTE } from "@/data/mock/users";
import { Select } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/types";

const emptySub = () => () => {};

export function PublicHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const mounted = useSyncExternalStore(emptySub, () => true, () => false);

  const locale = usePortalStore((s) => s.locale);
  const setLocale = usePortalStore((s) => s.setLocale);
  const currentUser = usePortalStore((s) => s.currentUser);
  const loginAsRole = usePortalStore((s) => s.loginAsRole);
  const resetDemoData = usePortalStore((s) => s.resetDemoData);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [fontScale, setFontScale] = useState<14 | 16 | 18>(16);
  const [highContrast, setHighContrast] = useState(false);

  const activeLocale = mounted ? locale : "hi";
  const dict = getDictionary(activeLocale);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = activeLocale;
    }
  }, [activeLocale]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.fontSize = `${fontScale}px`;
    }
  }, [fontScale]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("high-contrast", highContrast);
    }
  }, [highContrast]);

  const handleRoleSwitch = (role: UserRole) => {
    loginAsRole(role);
    toast.success(`${dict.common.switchRole}: ${(dict.roles as Record<string, string>)[role] ?? role}`);
    setA11yOpen(false);
    router.push(ROLE_HOME_ROUTE[role]);
  };

  const handleReset = () => {
    if (window.confirm(dict.common.resetDemoConfirm)) {
      resetDemoData();
      setA11yOpen(false);
      toast.success(dict.common.resetSuccess);
    }
  };

  return (
    <header className="no-print bg-white border-b border-[#c2cee8] shadow-xs">
      {/* Level 1: Top Identity Bar (Matches MSME Reference Screenshots) */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        {/* Left: Official Uttarakhand Government Logo + Org Name */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/uttarakhand-govt-logo.png"
            alt="उत्तराखण्ड शासन — Government of Uttarakhand"
            className="h-14 w-auto shrink-0 object-contain"
          />
          <div>
            <div className="text-[11px] font-semibold leading-tight text-[#c8102e]">
              {activeLocale === "hi"
                ? "उत्तराखण्ड शासन | समाज कल्याण विभाग"
                : "Government of Uttarakhand | Social Welfare Dept."}
            </div>
            <div className="mt-0.5 text-sm font-extrabold leading-snug text-[#112169] sm:text-base">
              {dict.brand.fullName}
            </div>
          </div>
        </Link>

        {/* Center: Search Input */}
        <div className="hidden lg:flex flex-1 justify-center px-4">
          <GovernmentSearch />
        </div>

        {/* Right: Digital Portal Placeholder + Icon Utility Strip (Login | अ/A | Accessibility) */}
        <div className="flex items-center gap-3">
          {/* Neutral digital portal placeholder badge (no unauthorized third-party logos) */}
          <div className="hidden xl:flex flex-col items-center rounded-sm border border-[#d4dceb] bg-[#eef2fb] px-3 py-1 text-center">
            <span className="text-[10px] font-extrabold tracking-wide text-[#112169]">UKBVVN DIGITAL</span>
            <span className="text-[9px] text-slate-500">
              {activeLocale === "hi" ? "डेमो प्रोटोटाइप v5.0" : "Demo Prototype v5.0"}
            </span>
          </div>

          <div className="flex items-center divide-x divide-[#c2cee8] text-[#112169]">
            {/* Login / My Portal icon */}
            <Link
              href={mounted && currentUser ? ROLE_HOME_ROUTE[currentUser.role] : "/login"}
              title={mounted && currentUser ? `${tField(currentUser.name, activeLocale)}` : dict.common.login}
              aria-label={dict.common.login}
              className="flex items-center gap-1.5 px-2.5 py-1 hover:bg-[#eef2fb] rounded-sm"
            >
              <LogIn className="h-5 w-5" />
            </Link>

            {/* Language Switcher अ / A matching MSME screenshot */}
            <button
              type="button"
              onClick={() => setLocale(activeLocale === "hi" ? "en" : "hi")}
              title={activeLocale === "hi" ? "Switch to English" : "हिन्दी में बदलें"}
              aria-label="Toggle language between Hindi and English"
              className="flex items-center gap-0.5 px-2.5 py-1 text-sm font-bold hover:bg-[#eef2fb] rounded-sm cursor-pointer"
            >
              <span className={activeLocale === "hi" ? "underline decoration-2" : "opacity-60"}>अ</span>
              <span className="text-xs opacity-50">/</span>
              <span className={activeLocale === "en" ? "underline decoration-2" : "opacity-60"}>A</span>
            </button>

            {/* Accessibility & Demo Controls Popover */}
            <div className="relative pl-2">
              <button
                type="button"
                onClick={() => setA11yOpen((o) => !o)}
                title={activeLocale === "hi" ? "सुलभता एवं डेमो विकल्प" : "Accessibility & Demo Controls"}
                aria-label="Accessibility controls"
                aria-expanded={a11yOpen}
                className="flex items-center justify-center p-1 hover:bg-[#eef2fb] rounded-sm cursor-pointer"
              >
                <Accessibility className="h-5 w-5" />
              </button>

              {a11yOpen && (
                <div className="absolute right-0 top-9 z-50 w-64 rounded-sm border border-[#b5c3e3] bg-white p-3.5 text-xs text-slate-800 shadow-xl">
                  <div className="mb-2 flex items-center justify-between border-b pb-1.5">
                    <span className="font-bold text-[#112169]">
                      {activeLocale === "hi" ? "सुलभता एवं डेमो" : "Accessibility & Demo"}
                    </span>
                    <button type="button" onClick={() => setA11yOpen(false)} aria-label="Close" className="cursor-pointer">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Font controls */}
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-medium">{activeLocale === "hi" ? "फ़ॉन्ट आकार:" : "Font Size:"}</span>
                    <div className="flex gap-1">
                      {([14, 16, 18] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setFontScale(sz)}
                          className={cn(
                            "rounded-sm border px-2 py-0.5 text-xs font-semibold cursor-pointer",
                            fontScale === sz
                              ? "border-[#112169] bg-[#112169] text-white"
                              : "border-slate-300 hover:bg-slate-100"
                          )}
                        >
                          {sz === 14 ? "A-" : sz === 16 ? "A" : "A+"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* High contrast */}
                  <button
                    type="button"
                    onClick={() => setHighContrast((c) => !c)}
                    className="mb-3 flex w-full items-center justify-between rounded-sm border border-slate-300 px-2.5 py-1.5 hover:bg-slate-50 cursor-pointer"
                  >
                    <span className="flex items-center gap-1.5 font-medium">
                      <Contrast className="h-3.5 w-3.5 text-[#112169]" />
                      {activeLocale === "hi" ? "उच्च कंट्रास्ट" : "High Contrast"}
                    </span>
                    <span className="font-bold text-[#112169]">{highContrast ? "ON" : "OFF"}</span>
                  </button>

                  {/* Demo Role Switcher */}
                  <div className="mb-2 border-t pt-2">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      {dict.common.switchRole}
                    </label>
                    <Select
                      value={mounted ? (currentUser?.role ?? "applicant") : "applicant"}
                      onChange={(e) => handleRoleSwitch(e.target.value as UserRole)}
                      className="h-8 text-xs"
                    >
                      <option value="applicant">{dict.roles.applicant}</option>
                      <option value="block_officer">{dict.roles.block_officer}</option>
                      <option value="district_officer">{dict.roles.district_officer}</option>
                      <option value="committee_member">{dict.roles.committee_member}</option>
                      <option value="bank_officer">{dict.roles.bank_officer}</option>
                      <option value="state_officer">{dict.roles.state_officer}</option>
                      <option value="finance_officer">{dict.roles.finance_officer}</option>
                      <option value="training_officer">{dict.roles.training_officer}</option>
                      <option value="training_provider">{dict.roles.training_provider}</option>
                      <option value="auditor">{dict.roles.auditor}</option>
                      <option value="super_admin">{dict.roles.super_admin}</option>
                    </Select>
                  </div>

                  {/* Reset demo */}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex w-full items-center justify-center gap-1.5 rounded-sm bg-[#e4eaf8] py-1.5 text-xs font-semibold text-[#0b1648] hover:bg-[#d0dcf2] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {dict.common.resetDemo}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="rounded-sm border border-[#b5c3e3] p-1.5 text-[#112169] md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Level 2: Main Horizontal Navigation Bar (White + Maroon Thick Active Underline + Dark Dropdowns) */}
      <nav
        aria-label="Main Navigation"
        className="border-t border-[#e4eaf8] bg-white"
        onMouseLeave={() => setOpenDropdown(null)}
      >
        <div className="mx-auto hidden max-w-7xl items-center justify-between px-4 md:flex">
          <ul className="flex items-center">
            {PUBLIC_NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(item.href + "/");
              const isOpen = openDropdown === item.id;
              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(item.id)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1 whitespace-nowrap border-b-[3px] px-4 py-3 text-sm font-semibold transition-colors",
                      isActive
                        ? "border-[#112169] text-[#112169]"
                        : isOpen
                          ? "border-[#112169] bg-[#eef2fb] text-[#112169]"
                          : "border-transparent text-[#292524] hover:bg-[#eef2fb]/70 hover:text-[#112169]"
                    )}
                  >
                    {tField(item.label, activeLocale)}
                    {item.children && <ChevronDown className="h-3.5 w-3.5 opacity-70" />}
                  </Link>

                  {/* Dark charcoal dropdown matching MSME screenshot 3 */}
                  {item.children && isOpen && (
                    <div className="absolute left-0 top-full z-40 min-w-[230px] bg-black/90 py-1 text-white shadow-xl backdrop-blur-xs">
                      {item.children.map((child) => (
                        <Link
                          key={child.href + child.label.en}
                          href={child.href}
                          onClick={() => setOpenDropdown(null)}
                          className="block border-b border-white/10 px-4 py-2.5 text-xs font-medium text-white/95 last:border-b-0 hover:bg-[#112169]"
                        >
                          {tField(child.label, activeLocale)}
                        </Link>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:flex items-center gap-2 text-xs">
            <Link
              href={mounted && currentUser ? ROLE_HOME_ROUTE[currentUser.role] : "/login"}
              className="rounded-sm bg-[#112169] px-3 py-1.5 font-semibold text-white hover:bg-[#0b1648]"
            >
              {mounted && currentUser
                ? (activeLocale === "hi" ? "मेरा पोर्टल →" : "My Portal →")
                : dict.common.login}
            </Link>
          </div>
        </div>

        {/* Mobile Search + Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#e4eaf8] bg-white px-4 py-3 md:hidden space-y-3">
            <GovernmentSearch />
            <ul className="divide-y divide-slate-100 text-sm">
              {PUBLIC_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2 font-semibold text-slate-900 hover:text-[#112169]"
                  >
                    {tField(item.label, activeLocale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
