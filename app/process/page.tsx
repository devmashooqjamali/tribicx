import type { Metadata } from "next";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";
import ScrollReveal from "../components/ScrollReveal";
import Process from "../components/company/Process";
import { CompanyNav } from "../components/company/parts";
import { findPage } from "../lib/sitePages";

const page = findPage("process", "overview")!;

export const metadata: Metadata = { title: `${page.hero.title} | Tribicx`, description: page.description };

export default function ProcessPage() {
  return (
    <>
      <main>
        <ScrollReveal auto>
          <Process />
          <div className="bg-white pt-12 lg:pt-16">
            <CallToAction />
          </div>
        </ScrollReveal>
      </main>
      <CompanyNav current="/process" />
      <Footer />
    </>
  );
}
