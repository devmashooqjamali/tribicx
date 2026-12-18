import type { Metadata } from "next";
import Approach from "../components/Approach";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import OurStory from "../components/OurStory";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "About Us | Tribicx",
  description:
    "Meet Tribicx, a full-service digital agency for UI/UX design, web development and digital marketing.",
};

export default function AboutPage() {
  return (
    <>
      <main>
        <PageHero
          image="/assets/img/about/hero.webp"
          tagline="ABOUT US"
          title="Building Powerful Digital Solutions"
          text="We create modern, scalable, and user-focused digital products that help businesses grow, improve customer experience, and achieve long-term success."
        />
        <ScrollReveal auto>
          <Approach />
          <OurStory />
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
