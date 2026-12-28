import type { Metadata } from "next";
import ServicePageView, { type ServiceView } from "../../components/ServicePageView";
import { serviceLanding } from "../../lib/details/landing";
import { servicePhotos } from "../../lib/servicePhotos";
import { serviceCopy } from "../../lib/serviceCopy";
import { serviceDesign } from "../../lib/serviceDesigns";
import { serviceDetails } from "../../lib/details/services";
import { infoRoute } from "../../lib/infoRoute";
import { projects } from "../../lib/projects";
import { serviceMenu } from "../../lib/serviceMenu";
import { findServicePage, servicePages, type ServicePage } from "../../lib/servicePages";
import { workFor } from "../../lib/serviceWork";
import { steps } from "../../lib/sitePages";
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

function toView(page: ServicePage): ServiceView {
  const menu = serviceMenu.find((m) => m.href === `/services/${page.slug}`);
  const landing = serviceLanding[page.slug];
  const copy = serviceCopy[page.slug];
  // Services without sub-service pages list theirs from serviceLanding instead (no links)
  const subs = menu?.subServices ?? [];
  const offers = menu ? subs.map((s) => ({ ...s, href: subServiceHref(menu, s.name) })) : (landing?.services ?? []).map((s) => ({ name: s.title, text: s.text }));
  const stack = menu?.stack ?? landing?.stack ?? [];

  return {
    slug: page.slug,
    main: true,
    service: page.label,
    title: landing?.title ?? page.heading,
    intro: page.intro,
    links: menu ? subs.map((s) => ({ ...s, href: subServiceHref(menu, s.name) })) : [],
    stack,
    overview: {
      heading: copy?.overview ?? `Your trusted ${page.label.toLowerCase()} partner`,
      text: landing?.trust ?? serviceDetails[page.slug]?.overview ?? page.intro,
      // Figures we can stand behind: the claim on the home page and counts from the site's own data
      stats: !serviceDesign(page.slug).stats ? undefined : [
        { value: "50+", label: "Growing brands served" },
        { value: String(projects.length), label: "Projects in our portfolio" },
        { value: String(offers.length), label: "Specialist services" },
        { value: String(stack.length), label: "Core technologies" },
      ].filter((s) => s.value !== "0"),
    },
    challenges: {
      heading: copy?.challenges ?? `${page.label} challenges we solve`,
      intro: landing?.challengesIntro,
      items: landing?.challenges ?? page.challenges,
    },
    offer: {
      heading: copy?.offer ?? `${page.label} services we offer`,
      intro: landing?.servicesIntro,
      items: offers,
    },
    banner: landing?.banner ?? { heading: "Have a project in mind?", button: "Discuss Your Idea", image: "/assets/img/services/hero.webp" },
    photos: servicePhotos[page.slug],
    features: landing?.features ?? { heading: "What you get", items: page.benefits },
    process: copy?.process ?? { heading: "How we work", text: steps.build.text, items: steps.build.items },
    standards: landing?.standards ?? [],
    related: workFor(page.slug),
    faqs: serviceDetails[page.slug]?.faqs,
  };
}

export default async function ServiceRoute({ params }: Props) {
  const page = findServicePage((await params).slug);
  if (page) return <ServicePageView view={toView(page)} />;
  return route.Page({ params });
}
