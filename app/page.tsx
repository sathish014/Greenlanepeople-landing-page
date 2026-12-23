import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Challenge from "@/components/Challenge";
import Platform from "@/components/Platform";
import Capabilities from "@/components/Capabilities";
import HowItWorks from "@/components/HowItWorks";
import DemoCTA from "@/components/DemoCTA";
import Consent from "@/components/Consent";
import { About, ChannelStrip, Engagement, Faq, Footer, GlobalTrust, Implementation, WhoWeServe } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <ChannelStrip />
        <Challenge />
        <Platform />
        <Capabilities />
        <HowItWorks />
        <WhoWeServe />
        <GlobalTrust />
        <Implementation />
        <About />
        <Engagement />
        <Faq />
        <DemoCTA />
      </main>
      <Footer />
      <Consent />
    </>
  );
}
