import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InfoPageView from "../components/InfoPageView";
import { findPage, pagesIn, type Section } from "./sitePages";

type Props = { params: Promise<{ slug: string }> };

/** The three exports a /{section}/[slug] page needs, built from app/lib/sitePages.ts. */
export function infoRoute(section: Section) {
  return {
    generateStaticParams: () =>
      pagesIn(section)
        .filter((p) => !(section === "process" && p.slug === "overview"))
        .map(({ slug }) => ({ slug })),

    generateMetadata: async ({ params }: Props): Promise<Metadata> => {
      const page = findPage(section, (await params).slug);
      return page ? { title: `${page.hero.title} | Tribicx`, description: page.description } : {};
    },

    Page: async function InfoRoutePage({ params }: Props) {
      const page = findPage(section, (await params).slug);
      if (!page) notFound();
      return <InfoPageView page={page} />;
    },
  };
}
