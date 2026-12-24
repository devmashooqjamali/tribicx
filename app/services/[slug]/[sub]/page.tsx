import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageView from "../../../components/ServicePageView";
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

  return (
    <ServicePageView
      view={{
        crumbs: [
          { label: "Services", href: "/services" },
          { label: parent?.label ?? page.service.title, href: page.service.href },
          { label: page.name },
        ],
        service: page.service.title,
        sub: page.name,
        index: page.service.subServices.map((s) => ({
          name: s.name,
          href: subServiceHref(page.service, s.name),
          current: s.name === page.name,
        })),
        heading: page.heading,
        intro: page.intro,
        challenges: page.challenges,
        benefits: page.benefits,
        build: {
          title: `More in ${page.service.title}`,
          items: page.siblings,
          link: { label: `${page.service.title} overview`, href: page.service.href },
        },
        // The technology section lists the stack with what each tool is for
        stack: [],
        related: page.related ?? [],
        overview: page.overview,
        audience: page.audience,
        process: page.process,
        tech: page.tech,
        faqs: page.faqs,
      }}
    />
  );
}
