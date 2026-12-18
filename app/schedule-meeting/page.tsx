import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import MeetingBenefits from "../components/MeetingBenefits";
import MeetingForm from "../components/MeetingForm";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Schedule a Meeting | Tribicx",
  description: "Book a meeting with Tribicx to talk about your website, app or SaaS product.",
};

export default function ScheduleMeetingPage() {
  return (
    <>
      <main>
        <PageHero
          wide
          shade
          image="/assets/img/schedule/hero.webp"
          tagline="Trusted by 50+ SaaS Startups & Enterprises"
          title={"SaaS Products That\nDrive Growth"}
          text="We design and develop scalable SaaS solutions that help businesses enhance user experience, and accelerate growth in the digital world."
          button={{ label: "Schedule a Meeting", href: "#meeting-form" }}
          secondButton={{ label: "View Our Work", href: "/portfolio" }}
        />
        <ScrollReveal auto>
          <MeetingBenefits />
          <MeetingForm />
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
