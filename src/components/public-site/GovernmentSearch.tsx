"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { usePortalStore } from "@/store/usePortalStore";
import { tField } from "@/lib/i18n";

export function GovernmentSearch() {
  const locale = usePortalStore((s) => s.locale);
  const schemes = usePortalStore((s) => s.schemes);
  const notices = usePortalStore((s) => s.notices);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);

  const q = query.trim().toLowerCase();
  const matchedSchemes = q
    ? schemes.filter((s) => `${s.name.hi} ${s.name.en} ${s.code} ${s.summary.hi} ${s.summary.en}`.toLowerCase().includes(q)).slice(0, 4)
    : [];
  const matchedNotices = q
    ? notices.filter((n) => `${n.title.hi} ${n.title.en} ${n.referenceNo}`.toLowerCase().includes(q)).slice(0, 3)
    : [];

  return (
    <div className="relative w-full max-w-sm">
      <div className="flex items-center overflow-hidden rounded-sm border border-[#8ea3d1] bg-white focus-within:ring-2 focus-within:ring-[#112169]/25">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 180)}
          placeholder={locale === "hi" ? "खोज .........." : "Search schemes, notices..."}
          aria-label={locale === "hi" ? "योजनाएं और सूचनाएं खोजें" : "Search schemes and notices"}
          className="h-9 w-full bg-white px-3 text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={locale === "hi" ? "खोजें" : "Search"}
          className="flex h-9 w-10 shrink-0 items-center justify-center border-l border-[#c2cee8] text-[#112169] hover:bg-[#eef2fb] cursor-pointer"
        >
          <Search className="h-4 w-4" />
        </button>
      </div>

      {open && q.length > 0 && (
        <div className="absolute left-0 right-0 top-10 z-50 rounded-sm border border-[#b5c3e3] bg-white shadow-lg">
          {matchedSchemes.length === 0 && matchedNotices.length === 0 ? (
            <div className="p-3 text-xs text-slate-500">
              {locale === "hi" ? "कोई परिणाम नहीं मिला" : "No matching results"}
            </div>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              {matchedSchemes.map((s) => (
                <Link
                  key={s.code}
                  href={`/schemes/${s.code}`}
                  className="block px-3 py-2 hover:bg-[#eef2fb]"
                >
                  <div className="text-[10px] font-bold uppercase text-[#112169]">
                    {locale === "hi" ? "योजना" : "Scheme"}
                  </div>
                  <div className="font-semibold text-slate-900">{tField(s.name, locale)}</div>
                </Link>
              ))}
              {matchedNotices.map((n) => (
                <Link
                  key={n.id}
                  href="/notices"
                  className="block px-3 py-2 hover:bg-[#eef2fb]"
                >
                  <div className="text-[10px] font-bold uppercase text-amber-800">
                    {locale === "hi" ? "सूचना" : "Notice"}
                  </div>
                  <div className="font-semibold text-slate-900">{tField(n.title, locale)}</div>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
