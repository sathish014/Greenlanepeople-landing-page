import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LANG_COOKIE, hasLocale, type Locale } from "@/lib/i18n/locales";

// Pick a locale for "/": a saved choice first, then the browser's Accept-Language, then English.
function pickLocale(req: NextRequest): Locale {
  const saved = req.cookies.get(LANG_COOKIE)?.value;
  if (saved && hasLocale(saved)) return saved;
  const prefs = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  return prefs.find((p) => hasLocale(p.lang))?.lang as Locale | undefined ?? DEFAULT_LOCALE;
}

export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = `/${pickLocale(req)}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: "/" };
