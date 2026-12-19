"use client";

import Link from "next/link";
import { GovShell } from "@/components/layout/GovShell";
import { Button, Card } from "@/components/ui/primitives";
import { usePortalStore } from "@/store/usePortalStore";

export default function NotFound() {
  const locale = usePortalStore((s) => s.locale);

  return (
    <GovShell mode="public">
      <Card className="mx-auto my-10 max-w-lg p-8 text-center">
        <div className="text-4xl font-bold text-[#112169]">404</div>
        <h1 className="mt-2 text-lg font-bold text-slate-900">
          {locale === "hi" ? "पृष्ठ नहीं मिला" : "Page Not Found"}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {locale === "hi"
            ? "आपके द्वारा खोजा गया पृष्ठ उपलब्ध नहीं है या हटा दिया गया है।"
            : "The page you requested could not be found or does not exist."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/">
            <Button>{locale === "hi" ? "मुख्य पृष्ठ पर जाएं" : "Back to Home"}</Button>
          </Link>
          <Link href="/schemes">
            <Button variant="outline">{locale === "hi" ? "योजनाएं देखें" : "Browse Schemes"}</Button>
          </Link>
        </div>
      </Card>
    </GovShell>
  );
}
