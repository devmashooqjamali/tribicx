import type { Metadata } from "next";
import InfoPageView from "../components/InfoPageView";
import { findPage } from "../lib/sitePages";

const page = findPage("process", "overview")!;

export const metadata: Metadata = { title: `${page.hero.title} | Tribicx`, description: page.description };

export default function ProcessPage() {
  return <InfoPageView page={page} />;
}
