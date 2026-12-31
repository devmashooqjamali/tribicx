import type { ComponentType } from "react";
import { notFound } from "next/navigation";
import CallToAction from "../../components/CallToAction";
import Footer from "../../components/Footer";
import ScrollReveal from "../../components/ScrollReveal";
import Accelerator from "../../components/company/Accelerator";
import Careers from "../../components/company/Careers";
import Referral from "../../components/company/Referral";
import WhiteLabel from "../../components/company/WhiteLabel";
import { CompanyNav } from "../../components/company/parts";
import { infoRoute } from "../../lib/infoRoute";

// The whole page depends on the slug in the address, so there is no shared shell to show first.
export const instant = false;

// Names and descriptions come from app/lib/sitePages.ts; each page has its own design below.
const route = infoRoute("company");
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;

/** `cta` adds the general call to action to pages that do not end in their own */
const designs: Record<string, { Design: ComponentType; cta?: boolean }> = {
  careers: { Design: Careers },
  "white-label-partnership": { Design: WhiteLabel, cta: true },
  "referral-program": { Design: Referral },
  "startup-accelerator": { Design: Accelerator, cta: true },
};

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = designs[slug];
  if (!page) notFound();

  return (
    <>
      <main>
        <ScrollReveal auto>
          <page.Design />
          {page.cta && (
            <div className="bg-white pt-12 lg:pt-16">
              <CallToAction />
            </div>
          )}
        </ScrollReveal>
      </main>
      <CompanyNav current={`/company/${slug}`} />
      <Footer />
    </>
  );
}
