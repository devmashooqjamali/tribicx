import type { ComponentType } from "react";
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
import { MoreLinks } from "../../components/industries/parts";
import { industries, type Industry } from "../../lib/industries";

// The whole page depends on the slug in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/** Each industry has its own design: the hero and the sections up to the questions */
const designs: Record<string, ComponentType<{ industry: Industry }>> = {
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
  const Design = industry && designs[industry.slug];
  if (!industry || !Design) notFound();

  return (
    <>
      <main>
        <ScrollReveal auto>
          <Design industry={industry} />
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
