import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CallToAction from "../components/CallToAction";
import Faq from "../components/Faq";
import Footer from "../components/Footer";
import ProcessSteps from "../components/ProcessSteps";
import ScrollReveal from "../components/ScrollReveal";
import ServiceGroup from "../components/ServiceGroup";
import ServiceHero from "../components/ServiceHero";
import TechStack from "../components/TechStack";
import WorkGrid from "../components/WorkGrid";
import { steps } from "../lib/sitePages";
import { projects } from "../lib/projects";
import { serviceGroups } from "../lib/serviceGroups";

export const metadata: Metadata = {
  title: "Services | Tribicx",
  description:
    "Website, app and SaaS development, CRM and ERP systems, AI integration, design and social media marketing by Tribicx.",
};

const h2 = "text-balance text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl";

// Projects shown here, by slug. One that is no longer in projects.ts is left out.
const featured = ["click-to-integrate", "lunar-solar", "kajnow"];

const faqs = [
  { q: "Can you build an MVP first?", a: "Yes. We help you choose the smallest set of features that proves the idea, then grow from there." },
  { q: "Can one team handle design, development and launch?", a: "Yes. The same team covers design, development, testing and deployment, so nothing is lost between separate agencies." },
  { q: "Can you work with our existing website or systems?", a: "Yes. We review your current setup first, keep what works and improve or connect the rest." },
  { q: "Do you help after launch?", a: "Yes. We handle updates, fixes and new features after your product is live." },
];

export default function ServicesPage() {
  const work = featured.flatMap((slug) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [{ project, text: project.headline }] : [];
  });

  return (
    <>
      <main>
        <ServiceHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
          service="Our"
          title="One team to design, build and grow your product"
          intro="Websites, mobile apps, SaaS platforms and business systems, with AI built in where it helps. Tell us what you need and we take it from the first idea to launch."
          links={serviceGroups.map(({ id, name, summary }) => ({ name, text: summary, href: `#${id}` }))}
          photo={{ src: "/assets/img/portfolio/i-have-the-power/devices.webp", alt: "I Have The Power website on a laptop, tablet and phone" }}
        />
        <ScrollReveal auto>
          {serviceGroups.map((group, i) => (
            <ServiceGroup key={group.id} group={group} dark={i % 2 === 1} />
          ))}

          {/* Work */}
          <section className="bg-[#f4f8f8] text-black">
            <div className="container-x py-16 lg:py-28">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
                <h2 className={h2}>Products we have shipped</h2>
                <Link
                  href="/portfolio"
                  className="group/all inline-flex shrink-0 items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline"
                >
                  View all projects
                  <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5" />
                </Link>
              </div>
              <WorkGrid items={work} />
            </div>
          </section>

          {/* Process */}
          <section className="bg-[#061a1a] text-white">
            <div className="container-x grid gap-14 py-16 lg:grid-cols-12 lg:gap-16 lg:py-28">
              <div className="lg:col-span-5">
                <div className="lg:sticky lg:top-32">
                  <h2 className={h2}>How we work</h2>
                  <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/70">
                    One team from the first workshop to launch day, with a working build to review at the end of every stage.
                  </p>
                  <Link
                    href="/schedule-meeting"
                    className="btn-gradient mt-9 inline-flex h-[50px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium text-white"
                  >
                    Plan your project with us
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-7 lg:pt-2">
                <ProcessSteps items={steps.build.items} />
              </div>
            </div>
          </section>

          <TechStack />
          <div className="bg-white">
            <CallToAction />
          </div>
          <Faq items={faqs} />
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
