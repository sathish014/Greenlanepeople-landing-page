import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Sections";
import Consent from "@/components/Consent";
import { Icon, Logo } from "@/components/ui";
import { LOCALES, getDictionary, hasLocale } from "@/lib/i18n";
import { LEGAL, LEGAL_SLUGS, isLegalSlug } from "@/lib/legal";

export function generateStaticParams() {
  return LOCALES.flatMap((l) => LEGAL_SLUGS.map((legal) => ({ lang: l.code, legal })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/[legal]">): Promise<Metadata> {
  const { lang, legal } = await params;
  if (!isLegalSlug(legal)) return {};
  return {
    title: `${LEGAL[legal].title} | GreenLane AI`,
    // its own canonical and translations, not the home page ones from the layout
    alternates: { canonical: `/${lang}/${legal}`, languages: Object.fromEntries(LOCALES.map((l) => [l.code, `/${l.code}/${legal}`])) },
  };
}

/** "…through our Contact Page." → the words "Contact Page" link to the contact section. */
function withContactLink(text: string, href: string) {
  const i = text.indexOf("Contact Page");
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <a href={href} className="font-semibold text-green-ink underline underline-offset-2 hover:text-navy">Contact Page</a>
      {text.slice(i + "Contact Page".length)}
    </>
  );
}

export default async function LegalPage({ params }: PageProps<"/[lang]/[legal]">) {
  const { lang, legal } = await params;
  if (!hasLocale(lang) || !isLegalSlug(legal)) notFound();
  const t = await getDictionary(lang);
  const doc = LEGAL[legal];
  const contact = `/${lang}#demo`;

  return (
    <>
      <header id="top" className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          <a href={`/${lang}`} aria-label="GreenLane home" className="shrink-0">
            <Logo />
          </a>
          <a
            href={`/${lang}`}
            className="inline-flex items-center gap-1.5 h-10 sm:h-11 rounded-xl border border-line px-3 sm:px-4 text-sm font-bold text-navy hover:border-green/50 hover:text-green-ink transition"
          >
            <Icon name="arrow_back" className="text-lg" />
            {t.footer.backHome}
          </a>
        </div>
      </header>

      <main id="main" className="bg-gradient-to-b from-mint to-white">
        <article lang="en" className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          {t.footer.englishOnly && (
            <p lang={lang} className="mb-6 inline-flex items-center gap-2 rounded-xl bg-white border border-line px-4 py-2.5 text-sm text-slate">
              <Icon name="translate" className="text-lg text-green-ink" />
              {t.footer.englishOnly}
            </p>
          )}
          <h1 className="text-[2rem] sm:text-5xl font-extrabold text-navy leading-tight">{doc.title}</h1>
          <p className="mt-3 text-xs font-extrabold uppercase tracking-[.14em] text-green-ink">Last updated: {doc.updated}</p>

          <div className="mt-10 rounded-[1.75rem] bg-white border border-line p-6 sm:p-10 shadow-[0_30px_70px_-45px_rgba(11,37,64,.45)] flex flex-col gap-7">
            {doc.blocks.map((b) => (
              <section key={b.h} className="flex flex-col gap-3">
                {b.sub ? (
                  <h3 className="text-base sm:text-lg font-bold text-navy">{b.h}</h3>
                ) : (
                  <h2 className="text-xl sm:text-2xl font-extrabold text-navy">{b.h}</h2>
                )}
                {b.p?.map((p) => (
                  <p key={p} className="text-[15px] sm:text-base text-slate leading-relaxed">
                    {b.contact ? withContactLink(p, contact) : p}
                  </p>
                ))}
                {b.list && (
                  <ul className="flex flex-col gap-2">
                    {b.list.map((li) => (
                      <li key={li} className="flex items-start gap-2.5 text-[15px] sm:text-base text-slate leading-relaxed">
                        <span aria-hidden="true" className="mt-[.6em] w-1.5 h-1.5 shrink-0 rounded-full bg-green" />
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
      </main>

      <Footer t={t.footer} lang={lang} />
      <Consent t={t.consent} />
    </>
  );
}
