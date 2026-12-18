import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import Navbar from "../components/Navbar";
import ClientStories from "../components/saas/ClientStories";
import SaasFeatures from "../components/saas/SaasFeatures";
import SaasHero from "../components/saas/SaasHero";
import SaasProducts from "../components/saas/SaasProducts";
import SaasScale from "../components/saas/SaasScale";
import SaasVideo from "../components/saas/SaasVideo";

export const metadata: Metadata = {
  title: "SaaS Product | Tribicx",
  description: "Tribicx designs, builds and launches SaaS products that are ready to scale.",
};

export default function SaasProductPage() {
  return (
    <>
      <Navbar theme="light" />
      <main>
        <SaasHero />
        <ScrollReveal auto>
          <SaasVideo />
          <SaasFeatures />
          <SaasScale />
          <ClientStories />
          <SaasProducts />
          {/* CallToAction has no top padding of its own */}
          <div className="bg-white pt-16 lg:pt-20">
            <CallToAction />
          </div>
          <Faq />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
