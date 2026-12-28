import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Approach from "../components/Approach";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import OurStory from "../components/OurStory";
import ScrollReveal from "../components/ScrollReveal";
import ServiceHero from "../components/ServiceHero";
import { h2, pad } from "../components/service/styles";
import { companyLinks } from "../lib/navMenus";
import { serviceGroups } from "../lib/serviceGroups";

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
        <ServiceHero
          title="Building Powerful Digital Solutions"
          intro="We create modern, scalable, and user-focused digital products that help businesses grow, improve customer experience, and achieve long-term success."
          linksLabel="Company pages"
          links={companyLinks("/about")}
          design={{ tone: "framed", links: "row" }}
        />
        <ScrollReveal auto>
          <OurStory />
          <Approach />

          {/* What we do */}
          <section className="bg-[#f4f8f8] text-black">
            <div className={`container-x ${pad}`}>
              <h2 className={h2}>What we do</h2>
              <ul className="mt-12 border-b border-black/12 lg:mt-16">
                {serviceGroups.map(({ id, name, text }) => (
                  <li key={id} className="border-t border-black/12">
                    <Link href={`/services#${id}`} className="group grid gap-3 py-8 lg:grid-cols-12 lg:items-center lg:gap-16 lg:py-10">
                      <span className="text-[26px] font-semibold leading-tight tracking-[-0.02em] transition-colors duration-300 group-hover:text-[#0d7a76] lg:col-span-5 lg:text-[36px]">
                        {name}
                      </span>
                      <span className="flex items-center justify-between gap-8 lg:col-span-7">
                        <span className="max-w-[54ch] text-lg leading-relaxed text-black/70">{text}</span>
                        <ArrowUpRight
                          size={28}
                          aria-hidden="true"
                          className="shrink-0 text-[#0d7a76] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* CallToAction has no top padding of its own */}
          <div className="bg-white pt-12 lg:pt-16">
            <CallToAction />
          </div>
          <Faq items={faqs} />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
