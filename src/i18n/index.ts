import { en, type Dictionary } from "./en";
import { nl } from "./nl";

export const locales = ["en", "nl"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

const dictionaries: Record<Locale, Dictionary> = { en, nl };

/** Each language lives in its own folder: `/en/` and `/nl/`. */
export function getLocale(url: URL): Locale {
  const segment = url.pathname.split("/")[1];
  return segment === "nl" || segment === "en" ? segment : defaultLocale;
}

export function getDictionary(url: URL): Dictionary {
  return dictionaries[getLocale(url)];
}

export function localePath(locale: Locale, path = ""): string {
  return `/${locale}/${path}`.replace(/\/{2,}/g, "/");
}
