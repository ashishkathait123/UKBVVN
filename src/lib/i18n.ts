import hiMessages from "../../messages/hi.json";
import enMessages from "../../messages/en.json";
import type { BilingualText, Locale } from "@/types";

const dictionaries = {
  hi: hiMessages,
  en: enMessages,
} as const;

export type Dictionary = typeof enMessages;

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries.hi;
}

export function tField(value: BilingualText | undefined, locale: Locale): string {
  if (!value) return "";
  return value[locale] || value.en || value.hi || "";
}

export function tPath(locale: Locale, path: string): string {
  const dict = getDictionary(locale) as unknown as Record<string, unknown>;
  const parts = path.split(".");
  let current: unknown = dict;
  for (const part of parts) {
    if (current && typeof current === "object" && part in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return path;
    }
  }
  return typeof current === "string" ? current : path;
}
