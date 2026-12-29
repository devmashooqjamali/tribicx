import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import About from "../components/company/About";
import { CompanyNav } from "../components/company/parts";

export const metadata: Metadata = {
  title: "About Us | Tribicx",
  description:
    "Meet Tribicx, a full-service digital agency for UI/UX design, web development and digital marketing.",
};

const faqs = [
  { q: "What services does Tribicx offer?", a: "Web and mobile app development, UI/UX design, ecommerce, AI solutions, custom software, DevOps and digital marketing." },
  { q: "Do I own the code?", a: "Yes. Once the project is paid for, you own all source code, designs and assets." },
  { q: "Do you offer support after launch?", a: "Yes. Every project includes a free bug-fix period, and we offer monthly maintenance and growth plans." },
  { q: "How do we communicate?", a: "You get a dedicated project manager, a shared project board, and regular calls on Google Meet or Zoom." },
];

export default function AboutPage() {
  return (
    <>
      <main>
        <ScrollReveal auto>
          <About />
          <Faq items={faqs} />
          <CallToAction />
        </ScrollReveal>
      </main>
      <CompanyNav current="/about" />
      <Footer />
    </>
  );
}
