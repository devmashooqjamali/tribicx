import type { Metadata } from "next";
import ServicePageView from "../../components/ServicePageView";
import { serviceDetails } from "../../lib/details/services";
import { infoRoute } from "../../lib/infoRoute";
import { serviceMenu } from "../../lib/serviceMenu";
import { findServicePage, servicePages, type ServicePage } from "../../lib/servicePages";
import { subServiceHref } from "../../lib/subServicePages";

// The whole page depends on the slug in the address, so there is no shared shell to show first.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

// Main services use the service page layout (app/lib/servicePages.ts);
// the remaining older pages still come from app/lib/sitePages.ts.
const route = infoRoute("services");

export const generateStaticParams = () => [
  ...servicePages.map(({ slug }) => ({ slug })),
  ...route.generateStaticParams(),
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = findServicePage((await params).slug);
  if (page) return { title: `${page.label} | Tribicx`, description: page.intro };
  return route.generateMetadata({ params });
}

function toView(page: ServicePage) {
  // One page can cover more than one menu entry (Graphic Design and Social Media Marketing)
  const entries = serviceMenu.filter((m) => m.href === `/services/${page.slug}`);
  return {
    crumbs: [{ label: "Services", href: "/services" }, { label: page.label }],
    service: page.label,
    index: entries.flatMap((m) => m.subServices.map((s) => ({ name: s.name, href: subServiceHref(m, s.name) }))),
    heading: page.heading,
    intro: page.intro,
    challenges: page.challenges,
    benefits: page.benefits,
    build: {
      title: "What we build",
      items: entries.flatMap((m) => m.subServices.map((s) => ({ ...s, href: subServiceHref(m, s.name) }))),
    },
    stack: [...new Set(entries.flatMap((m) => m.stack))],
    related: page.related,
    overview: serviceDetails[page.slug]?.overview,
    faqs: serviceDetails[page.slug]?.faqs,
  };
}

export default async function ServiceRoute({ params }: Props) {
  const page = findServicePage((await params).slug);
  if (page) return <ServicePageView view={toView(page)} />;
  return route.Page({ params });
}
