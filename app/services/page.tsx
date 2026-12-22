import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import Guarantees from "../components/Guarantees";
import PageHero from "../components/PageHero";
import TechStack from "../components/TechStack";

export const metadata: Metadata = {
  title: "Services | Tribicx",
  description:
    "Website development, app development, UI/UX design and custom software services by Tribicx.",
};

export default function ServicesPage() {
  return (
    <>
      <main>
        <PageHero
          image="/assets/img/services/hero.webp"
          tagline="Services"
          title="Innovative Airport app integration"
          text="This project delivers a user-friendly digital platform with real-time flight updates, navigation support, and airport services to simplify the passenger experience."
        />
        <ScrollReveal auto>
          <TechStack />
          <Guarantees />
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
