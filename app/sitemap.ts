import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { LEGAL_SLUGS } from "@/lib/legal";
import { SITE_URL } from "@/lib/site";

// Home page and legal pages in every language, each listing its translations.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...LEGAL_SLUGS.map((s) => `/${s}`)];
  return paths.flatMap((path) =>
    LOCALES.map((l) => ({
      url: `${SITE_URL}/${l.code}${path}`,
      changeFrequency: "monthly" as const,
      priority: path ? 0.3 : 1,
      alternates: { languages: Object.fromEntries(LOCALES.map((o) => [o.code, `${SITE_URL}/${o.code}${path}`])) },
    })),
  );
}
