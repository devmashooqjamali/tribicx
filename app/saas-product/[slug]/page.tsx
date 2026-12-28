import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CallToAction from "../../components/CallToAction";
import Faq from "../../components/Faq";
import Footer from "../../components/Footer";
import ScrollReveal from "../../components/ScrollReveal";
import MeetingBenefits from "../../components/MeetingBenefits";
import ServiceHero from "../../components/ServiceHero";
import CoreFeatures from "../../components/saas/CoreFeatures";
import ProblemSolution from "../../components/saas/ProblemSolution";
import ProductReviews from "../../components/saas/ProductReviews";
import ProductShowcase from "../../components/saas/ProductShowcase";
import { saasProducts } from "../../lib/saasProducts";

// Nearly everything here depends on the project in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

const findProduct = async (params: Props["params"]) => {
  const { slug } = await params;
  return saasProducts.find((product) => product.slug === slug);
};

export function generateStaticParams() {
  return saasProducts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct(params);
  return product ? { title: `${product.name} | Tribicx`, description: product.intro } : {};
}

export default async function SaasDetailPage({ params }: Props) {
  const product = await findProduct(params);
  if (!product) notFound();

  return (
    <>
      <main>
        <ServiceHero
          title={product.heading}
          intro={product.intro}
          linksLabel="SaaS products"
          links={saasProducts.map(({ slug, name, intro }) => ({
            name,
            text: intro,
            href: `/saas-product/${slug}`,
            current: slug === product.slug,
          }))}
          design={{ tone: "corners", links: "pills" }}
          actions={[
            { label: "Get Started", href: "/contact#contact-form" },
            { label: "Schedule a Demo", href: "/schedule-meeting" },
          ]}
        />
        <ScrollReveal auto>
          <MeetingBenefits />
          <ProblemSolution problems={product.problems} solutions={product.solutions} />
          <CoreFeatures features={product.features} />
          <ProductReviews reviews={product.reviews} />
          {product.showcase && <ProductShowcase showcase={product.showcase} />}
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
