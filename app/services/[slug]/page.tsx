import type { Metadata } from "next";
import ServicePageView from "../../components/ServicePageView";
import { infoRoute } from "../../lib/infoRoute";
import { findServicePage, servicePages } from "../../lib/servicePages";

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

export default async function ServiceRoute({ params }: Props) {
  const page = findServicePage((await params).slug);
  if (page) return <ServicePageView page={page} />;
  return route.Page({ params });
}
