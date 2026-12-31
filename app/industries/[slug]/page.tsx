import { Fragment, type ComponentType, type ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CallToAction from "../../components/CallToAction";
import Faq from "../../components/Faq";
import Footer from "../../components/Footer";
import ScrollReveal from "../../components/ScrollReveal";
import Ecommerce from "../../components/industries/Ecommerce";
import Education from "../../components/industries/Education";
import Fintech from "../../components/industries/Fintech";
import Fitness from "../../components/industries/Fitness";
import Healthcare from "../../components/industries/Healthcare";
import Logistics from "../../components/industries/Logistics";
import RealEstate from "../../components/industries/RealEstate";
import Startups from "../../components/industries/Startups";
import Travel from "../../components/industries/Travel";
import Contribution from "../../components/industries/Contribution";
import { Approach, Builds, Hero, Showcase, Standards } from "../../components/industries/Overview";
import { MoreLinks, Work } from "../../components/industries/parts";
import { industries } from "../../lib/industries";
import { industrySystems, type Section } from "../../lib/industrySystems";

// The whole page depends on the slug in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/** The part of the page that only this industry has: how its work flows through the system */
const workflows: Record<string, ComponentType> = {
  healthcare: Healthcare,
  "ecommerce-retail": Ecommerce,
  fintech: Fintech,
  education: Education,
  "real-estate": RealEstate,
  logistics: Logistics,
  "travel-hospitality": Travel,
  "fitness-wellness": Fitness,
  "startups-saas": Startups,
};

const findIndustry = async (params: Props["params"]) => {
  const { slug } = await params;
  return industries.find((i) => i.slug === slug);
};

export const generateStaticParams = () => industries.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await findIndustry(params);
  return industry ? { title: `${industry.metaTitle} | Tribicx`, description: industry.description } : {};
}

export default async function IndustryPage({ params }: Props) {
  const industry = await findIndustry(params);
  const Workflow = industry && workflows[industry.slug];
  const system = industry && industrySystems[industry.slug];
  if (!industry || !Workflow || !system) notFound();

  const sections: Record<Section, ReactNode> = {
    "builds-cards": <Builds industry={industry} system={system} look="cards" />,
    "builds-list": <Builds industry={industry} system={system} look="list" />,
    "builds-dark": <Builds industry={industry} system={system} look="dark" />,
    "showcase-dark": <Showcase industry={industry} system={system} dark />,
    "showcase-light": <Showcase industry={industry} system={system} dark={false} />,
    "problems-rows": <Contribution industry={industry} layout="rows" />,
    "problems-cards": <Contribution industry={industry} layout="cards" />,
    "problems-side": <Contribution industry={industry} layout="side" />,
    "problems-dark": <Contribution industry={industry} layout="cards" dark className="bg-[#061a1a]" />,
    workflow: <Workflow />,
    approach: <Approach industry={industry} />,
    standards: <Standards industry={industry} system={system} />,
    work: <Work industry={industry} layout={industry.work?.items.length === 3 ? "feature" : "row"} />,
  };

  return (
    <>
      <main>
        <ScrollReveal auto>
          <Hero system={system} />
          {system.sections.map((name) => <Fragment key={name}>{sections[name]}</Fragment>)}
          <Faq items={industry.faqs} heading={`${industry.title} Questions`} />
          <MoreLinks industry={industry} />
          <div className="bg-white pt-12 lg:pt-16">
            <CallToAction />
          </div>
        </ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
