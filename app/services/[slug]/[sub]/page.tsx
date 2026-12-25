import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageView from "../../../components/ServicePageView";
import { serviceLanding } from "../../../lib/details/landing";
import { servicePhotos } from "../../../lib/servicePhotos";
import { findServicePage } from "../../../lib/servicePages";
import { findSubServicePage, subServiceHref, subServicePages } from "../../../lib/subServicePages";

// The whole page depends on the slugs in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string; sub: string }> };

const serviceSlug = (href: string) => href.replace("/services/", "");

export const generateStaticParams = () =>
  subServicePages.map((p) => ({ slug: serviceSlug(p.service.href), sub: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, sub } = await params;
  const page = findSubServicePage(slug, sub);
  return page ? { title: `${page.name} | ${page.service.title} | Tribicx`, description: page.intro } : {};
}

export default async function SubServiceRoute({ params }: Props) {
  const { slug, sub } = await params;
  const page = findSubServicePage(slug, sub);
  if (!page) notFound();
  const parent = findServicePage(slug);
  // The parent service supplies the banner and the standards
  const landing = serviceLanding[slug];

  return (
    <ServicePageView
      view={{
        crumbs: [
          { label: "Services", href: "/services" },
          { label: parent?.label ?? page.service.title, href: page.service.href },
          { label: page.name },
        ],
        service: page.service.title,
        title: page.heading,
        intro: page.intro,
        links: page.service.subServices.map((s) => ({
          ...s,
          href: subServiceHref(page.service, s.name),
          current: s.name === page.name,
        })),
        stack: page.tech.map((t) => t.name),
        overview: { heading: `${page.name}, done properly`, text: page.overview, audience: page.audience },
        challenges: { heading: "Challenges we solve", items: page.challenges },
        offer: {
          heading: `More ${page.service.title} services`,
          items: page.siblings,
          link: { label: `${page.service.title} overview`, href: page.service.href },
        },
        banner: landing?.banner ?? { heading: "Have a project in mind?", button: "Discuss Your Idea", image: "/assets/img/services/hero.webp" },
        photos: servicePhotos[slug],
        features: { heading: "What you get", items: page.benefits },
        process: { heading: "How we deliver", items: page.process },
        tech: page.tech,
        standards: landing?.standards ?? [],
        related: page.related ?? [],
        faqs: page.faqs,
      }}
    />
  );
}
