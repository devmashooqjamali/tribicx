import type { Metadata } from "next";
import Image from "next/image";
import CallToAction from "../components/CallToAction";
import ContactForm from "../components/ContactForm";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import PageHero from "../components/PageHero";

export const metadata: Metadata = {
  title: "Contact Us | Tribicx",
  description: "Tell Tribicx about your website, app, design or software project.",
};

export default function ContactPage() {
  return (
    <>
      <main>
        <PageHero
          wide
          image="/assets/img/contact/hero.webp"
          tagline="Let's Build Something Great Together"
          title="Turn Ideas Into Powerful Digital Solutions"
          text="Have a project in mind? Share your idea with us and our team will help you plan, design, and build a digital product that moves your business forward."
        />

        <ScrollReveal auto>
          <section id="contact-form" className="bg-white text-black">
            <div className="container-x grid gap-10 py-16 lg:grid-cols-[545fr_695fr] lg:py-20">
              <div className="relative aspect-[545/553] overflow-hidden rounded-lg lg:aspect-auto">
                <Image
                  src="/assets/img/contact/laptop.webp"
                  alt="Laptop and phone showing a website designed for both screens"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <ContactForm />
            </div>
          </section>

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
