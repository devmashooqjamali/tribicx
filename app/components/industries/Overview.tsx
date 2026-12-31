import type { Industry } from "../../lib/industries";
import type { IndustrySystem } from "../../lib/industrySystems";
import { standardsByName } from "../../lib/standards";
import { IconGrid, NumberedSteps, Offers, PageHero, Screens, ShowcaseSection } from "../PageSections";
import { Actions } from "./parts";
import { Dashboard, Phone } from "./screens";

/* The sections of the industry pages, with the text from industrySystems.ts. Their look is in PageSections.tsx; which ones a page uses and their order are set in industrySystems.ts. */

type Props = { industry: Industry; system: IndustrySystem };

/** What the page is about: a title that names the software, and people using it at work */
export function Hero({ system }: { system: IndustrySystem }) {
  const { photo, ...hero } = system.hero;
  return (
    <PageHero {...hero} photo={`industries/${photo}`}>
      <Actions className="mt-9" />
    </PageHero>
  );
}

/** Six systems, each with a link to the service behind it */
export function Builds({ system }: { system: IndustrySystem }) {
  return <Offers heading={system.buildsHeading} items={system.builds.map((b) => ({ ...b, href: `/services/${b.service}` }))} />;
}

/** The software itself: a dashboard with its mobile app in front */
export function Showcase({ industry, system }: Props) {
  const shadow = "shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]";
  return (
    <ShowcaseSection {...system.showcase}>
      <Screens
        dashboard={<Dashboard slug={industry.slug} tone="light" className={shadow} />}
        phone={<Phone phone={system.phone} className={`absolute! bottom-0 right-0 origin-bottom-right max-sm:scale-[0.82] ${shadow}`} />}
        caption="Example screens of the software we build."
      />
    </ShowcaseSection>
  );
}

export function Standards({ industry, system }: Props) {
  const { heading, text, names } = system.standards;
  return (
    <IconGrid
      heading={heading}
      text={`${text} They are not certifications we hold. When you need a formal audit, we prepare the product for it.`}
      photo={`industries/${industry.slug}/standards`}
      items={names.map((name) => ({ title: name, icon: standardsByName[name].icon, text: standardsByName[name].how }))}
    />
  );
}

const steps = [
  { title: "Understand", text: "We learn how your team works today, agree on the scope and give you a price and timeline in writing." },
  { title: "Prototype", text: "You click through the main screens before we write code, so changes are still quick and cheap." },
  { title: "Build", text: "We work in two-week sprints. Each one ends with a working demo you can test." },
  { title: "Launch and improve", text: "We release, train your team and keep improving the system with real feedback." },
];

export function Approach({ industry }: { industry: Industry }) {
  return <NumberedSteps heading={`How your ${industry.title.includes("SaaS") ? "product" : "system"} gets built`} items={steps} />;
}
