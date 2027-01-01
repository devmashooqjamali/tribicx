import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ContactForm from "../components/ContactForm";
import ContactNumbers from "../components/ContactNumbers";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import FormHero from "../components/FormHero";
import ScrollReveal from "../components/ScrollReveal";
import StepsSection from "../components/StepsSection";
import { contactServices } from "../lib/servicePages";

export const metadata: Metadata = {
  title: "Contact Us | Tribicx",
  description: "Tell Tribicx about your website, app, design or software project.",
};

const nextSteps = [
  { title: "We read your message", text: "Someone from the team goes through your idea and notes what we need to ask." },
  { title: "We talk it through", text: "A short call about your goals, users and constraints. We are happy to sign an NDA first." },
  { title: "You get a clear estimate", text: "Scope, timeline and price in writing, as a fixed cost project or a dedicated team." },
  { title: "We start building", text: "Design first, then two-week sprints with a working demo at the end of each one." },
];

const faqs = [
  { q: "How much does a project cost?", a: "It depends on scope. After a short call we send a clear estimate. We offer fixed cost projects and dedicated team options." },
  { q: "How long will my project take?", a: "Websites usually take 3 to 6 weeks and MVP apps 8 to 12 weeks. Larger products are delivered in phases." },
  { q: "Do you sign an NDA?", a: "Yes. We are happy to sign an NDA before you share any details about your idea." },
  { q: "Can you work with my existing team?", a: "Absolutely. We can join your team through Talent on Demand or take ownership of a specific part of the product." },
];

export default function ContactPage() {
  return (
    <>
      <main>
        <FormHero
          tone="grid"
          title="Tell us what you want to build"
          intro="Have a project in mind? Share your idea with us and our team will help you plan, design, and build a digital product that moves your business forward."
          formId="contact-form"
          form={<ContactForm services={contactServices} />}
        >
          <div className="mt-10 border-t border-white/20 pt-8 lg:mt-14">
            <p className="text-xl font-medium">Would you rather talk?</p>
            <p className="mt-2 max-w-[44ch] text-base leading-relaxed text-white/70">
              Call or message us, or pick a day and time that suits you and go through your idea with our team.
            </p>
            <ContactNumbers className="mt-4 text-lg" />
            <Link
              href="/schedule-meeting"
              className="mt-5 inline-flex items-center gap-2 font-medium text-accent underline-offset-[6px] hover:underline"
            >
              Book a strategy call <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </FormHero>

        <ScrollReveal auto>
          <Faq items={faqs} heading="Before you write to us" />
          <StepsSection
            heading="What happens next"
            text="From your first message to the first sprint, you always know where things stand."
            items={nextSteps}
          />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
