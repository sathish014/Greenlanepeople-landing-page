import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Challenge from "@/components/Challenge";
import Platform from "@/components/Platform";
import Capabilities from "@/components/Capabilities";
import HowItWorks from "@/components/HowItWorks";
import DemoCTA from "@/components/DemoCTA";
import DemoModal from "@/components/DemoModal";
import PerfGuard from "@/components/PerfGuard";
import Consent from "@/components/Consent";
import EqualLines from "@/components/EqualLines";
import { About, ChannelStrip, Engagement, Faq, Footer, GlobalTrust, Implementation, WhoWeServe } from "@/components/Sections";
import { getDictionary, hasLocale } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <Header t={t.nav} lang={lang} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero t={t.hero} />
        <ChannelStrip t={t.channels} />
        <Challenge t={t.challenge} />
        <Platform t={t.platform} />
        <Capabilities t={t.caps} illustrative={t.ui.illustrative} />
        <HowItWorks t={t.how} />
        <WhoWeServe t={t.who} />
        <GlobalTrust t={t.global} trust={t.trust} />
        <Implementation t={t.impl} />
        <About t={t.about} />
        <Engagement t={t.engagement} />
        <Faq t={t.faq} />
        <DemoCTA t={t.demo} />
      </main>
      <Footer t={t.footer} lang={lang} />
      <DemoModal t={t.demo} />
      <PerfGuard />
      <Consent t={t.consent} />
      <EqualLines />
    </>
  );
}
