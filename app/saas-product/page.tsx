import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import ServiceHero from "../components/ServiceHero";
import ClientStories from "../components/saas/ClientStories";
import SaasFeatures from "../components/saas/SaasFeatures";
import SaasProducts from "../components/saas/SaasProducts";
import SaasScale from "../components/saas/SaasScale";
import SaasVideo from "../components/saas/SaasVideo";
import { companyLinks } from "../lib/navMenus";

export const metadata: Metadata = {
  title: "SaaS Product | Tribicx",
  description: "Tribicx designs, builds and launches SaaS products that are ready to scale.",
};

export default function SaasProductPage() {
  return (
    <>
      <main>
        <ServiceHero
          title="SaaS Products That Drive Growth"
          intro="We design and develop scalable SaaS solutions that help businesses enhance user experience, and accelerate growth in the digital world."
          linksLabel="Company pages"
          links={companyLinks("/saas-product")}
          design={{ tone: "rise", links: "row" }}
          actions={[
            { label: "Schedule a Meeting", href: "/schedule-meeting" },
            { label: "View Our Work", href: "/portfolio" },
          ]}
        />
        <ScrollReveal auto>
          <SaasVideo />
          <SaasFeatures />
          <SaasScale />
          <ClientStories />
          <SaasProducts />
          {/* CallToAction has no top padding of its own */}
          <div className="bg-white pt-12 lg:pt-16">
            <CallToAction />
          </div>
          <Faq />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
