import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import Saas from "../components/company/Saas";
import { CompanyNav } from "../components/company/parts";

export const metadata: Metadata = {
  title: "SaaS Product | Tribicx",
  description: "Tribicx designs, builds and launches SaaS products that are ready to scale.",
};

const faqs = [
  { q: "Can you build a SaaS product from scratch?", a: "Yes. One team covers the plan, design, development, billing and cloud setup, and stays with you after launch." },
  { q: "How long does the first version take?", a: "Most first versions take 8 to 12 weeks. Larger products are delivered in phases." },
  { q: "Do I own the code?", a: "Yes. Once the project is paid for, you own all source code, designs and assets." },
];

export default function SaasProductPage() {
  return (
    <>
      <main>
        <ScrollReveal auto>
          <Saas />
          <Faq items={faqs} heading="SaaS Questions" />
          <CallToAction />
        </ScrollReveal>
      </main>
      <CompanyNav current="/saas-product" />
      <Footer />
    </>
  );
}
