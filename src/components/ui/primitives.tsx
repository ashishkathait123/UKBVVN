"use client";

import React from "react";
import { cn } from "@/lib/utils";
import type { ApplicationStatus, Locale } from "@/types";
import { getDictionary } from "@/lib/i18n";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "success";
  size?: "sm" | "md" | "lg";
}

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  const variants = {
    primary: "bg-[#112169] text-white hover:bg-[#0b1648] focus-visible:ring-[#112169]",
    secondary: "bg-slate-100 text-slate-900 hover:bg-slate-200 focus-visible:ring-slate-400",
    outline: "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50 focus-visible:ring-[#112169]",
    ghost: "text-slate-700 hover:bg-slate-100 focus-visible:ring-slate-400",
    danger: "bg-red-700 text-white hover:bg-red-800 focus-visible:ring-red-600",
    success: "bg-emerald-700 text-white hover:bg-emerald-800 focus-visible:ring-emerald-600",
  };
  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-6 text-base",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}

export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-lg border border-slate-200 bg-white shadow-xs", className)}
      {...props}
    />
  );
}

export function Badge({
  className,
  variant = "neutral",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "neutral" | "blue" | "green" | "amber" | "red" | "purple" | "outline";
}) {
  const styles = {
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    blue: "bg-blue-50 text-blue-800 border-blue-200",
    green: "bg-emerald-50 text-emerald-800 border-emerald-200",
    amber: "bg-amber-50 text-amber-900 border-amber-200",
    red: "bg-red-50 text-red-800 border-red-200",
    purple: "bg-indigo-50 text-indigo-800 border-indigo-200",
    outline: "bg-white text-slate-700 border-slate-300",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}

export function StatusBadge({ status, locale }: { status: ApplicationStatus; locale: Locale }) {
  const dict = getDictionary(locale);
  const label = (dict.statuses as Record<string, string>)[status] ?? status;
  const colorMap: Record<ApplicationStatus, "neutral" | "blue" | "green" | "amber" | "red" | "purple"> = {
    draft: "neutral",
    submitted: "blue",
    under_scrutiny: "blue",
    deficiency_raised: "amber",
    correction_submitted: "purple",
    block_verification: "blue",
    under_verification: "blue",
    committee_pending: "purple",
    committee_deferred: "amber",
    recommended: "blue",
    forwarded_to_bank: "purple",
    bank_appraisal: "purple",
    approved: "green",
    partially_approved: "amber",
    rejected: "red",
    sanctioned: "green",
    budget_hold: "amber",
    disbursement_in_progress: "blue",
    disbursed: "green",
    closed: "neutral",
    withdrawn: "neutral",
    duplicate_flagged: "red",
  };
  return <Badge variant={colorMap[status] ?? "neutral"}>{label}</Badge>;
}

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#112169] focus:outline-none focus:ring-2 focus:ring-[#112169]/20 disabled:cursor-not-allowed disabled:bg-slate-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, ...props }, ref) => (
    <select
      ref={ref}
      className={cn(
        "flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#112169] focus:outline-none focus:ring-2 focus:ring-[#112169]/20 disabled:cursor-not-allowed disabled:bg-slate-50",
        className
      )}
      {...props}
    />
  )
);
Select.displayName = "Select";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "flex min-h-[88px] w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#112169] focus:outline-none focus:ring-2 focus:ring-[#112169]/20 disabled:cursor-not-allowed disabled:bg-slate-50",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export function PageHeader({
  title,
  subtitle,
  actions,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-[#112169] sm:text-2xl">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-slate-600">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  hint,
  icon,
  tone = "navy",
}: {
  label: string;
  value: string | number;
  hint?: string;
  icon?: React.ReactNode;
  tone?: "navy" | "blue" | "green" | "amber" | "red";
}) {
  const borderMap = {
    navy: "border-l-[#112169]",
    blue: "border-l-blue-600",
    green: "border-l-emerald-600",
    amber: "border-l-amber-500",
    red: "border-l-red-600",
  };
  return (
    <Card className={cn("border-l-4 p-4", borderMap[tone])}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
          <p className="mt-1.5 text-2xl font-bold text-slate-900">{value}</p>
          {hint ? <p className="mt-1 text-xs text-slate-500">{hint}</p> : null}
        </div>
        {icon ? <div className="rounded-lg bg-slate-100 p-2 text-[#112169]">{icon}</div> : null}
      </div>
    </Card>
  );
}
