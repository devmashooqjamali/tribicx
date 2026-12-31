import type { Metadata } from "next";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import FormHero from "../components/FormHero";
import MeetingForm from "../components/MeetingForm";
import ScrollReveal from "../components/ScrollReveal";
import StepsSection from "../components/StepsSection";
import { benefits } from "../components/MeetingBenefits";

export const metadata: Metadata = {
  title: "Schedule a Meeting | Tribicx",
  description: "Book a meeting with Tribicx to talk about your website, app or SaaS product.",
};

const callSteps = [
  { title: "Your idea", text: "You tell us what you want to build, who it is for and what it should do for your business." },
  { title: "Your questions", text: "Ask about features, technology, budget or timing. We answer in plain language." },
  { title: "The way forward", text: "We suggest a first version and the right way to work together: fixed cost or a dedicated team." },
  { title: "A clear estimate", text: "After the call you receive the scope, timeline and price in writing." },
];

const faqs = [
  { q: "What should I prepare for the call?", a: "A short description of your idea is enough. If you have designs, documents or a current product, add a link in the form." },
  { q: "How do we communicate?", a: "You get a dedicated project manager, a shared project board, and regular calls on Google Meet or Zoom." },
  { q: "Do you sign an NDA?", a: "Yes. We are happy to sign an NDA before you share any details about your idea." },
  { q: "How much does a project cost?", a: "It depends on scope. After a short call we send a clear estimate. We offer fixed cost projects and dedicated team options." },
];

export default function ScheduleMeetingPage() {
    const key = process.env.RESEND_API_KEY?.trim();
console.log("Resend API Key:", key ? "Available" : "Not Available");
  return (
    <>
      <main>
        <FormHero
          tone="corners"
          title="Book a strategy call"
          intro="Pick a day and time, tell us a little about your product, and we will schedule a meeting with you."
          formId="meeting-form"
          form={<MeetingForm />}
        >
          <ul className="mt-10 border-b border-white/20 lg:mt-14">
            {benefits.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-5 border-t border-white/20 py-5">
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                <div>
                  <p className="text-lg font-medium">{title}</p>
                  <p className="mt-1 max-w-[48ch] text-base leading-relaxed text-white/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </FormHero>

        <ScrollReveal auto>
          <Faq items={faqs} heading="Before the call" />
          <StepsSection
            heading="What we cover on the call"
            text="A practical conversation about your product, so you leave knowing what to do next."
            items={callSteps}
          />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
