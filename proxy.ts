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

// "/" and the legal page URLs of the previous greenlaneai.com site (no locale prefix) go to the locale version.
export function proxy(req: NextRequest) {
  const url = req.nextUrl.clone();
  const rest = url.pathname === "/" ? "" : url.pathname;
  url.pathname = `/${pickLocale(req)}${rest}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/", "/privacy-policy", "/terms-and-conditions", "/gdpr-compliance"] };
