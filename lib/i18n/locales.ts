// Client-safe locale metadata (no dictionaries here).
export const LOCALES = [
  { code: "en", label: "English" },
  { code: "fr", label: "French" },
  { code: "nl", label: "Dutch" },
  { code: "pl", label: "Polish" },
  { code: "es", label: "Spanish" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];
export const DEFAULT_LOCALE: Locale = "en";
export const LANG_COOKIE = "gl_lang";

export const hasLocale = (l: string): l is Locale => LOCALES.some((x) => x.code === l);
