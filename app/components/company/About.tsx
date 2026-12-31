import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  siFigma,
  siFlutter,
  siLaravel,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siShopify,
  siTypescript,
  siWordpress,
} from "simple-icons";
import { industriesMenu } from "../../lib/navMenus";
import { projects } from "../../lib/projects";
import { servicePages } from "../../lib/servicePages";
import AutoplayVideo from "../AutoplayVideo";
import { IconGrid, NumberedSteps, Offers, PageHero } from "../PageSections";
import { darkBg, h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";
import { MockupMarquee } from "../project/Shots";
import { Buttons, contact, meeting, Photo } from "./parts";
import ValueTabs, { type Value } from "./ValueTabs";

/* About: the same hero as the industry pages, our story, how we work in tabs, the work, the culture and what we believe in. */

// Figures we can stand behind: the claim on the home page and counts from the site's own data
const figures = [
  { value: "50+", label: "Growing brands trust us" },
  { value: String(projects.length), label: "Projects in our portfolio" },
  { value: String(servicePages.length), label: "Services under one roof" },
  { value: "2 weeks", label: "Between working demos" },
];

const values: Value[] = [
  {
    name: "Curiosity",
    title: "Ask before we build",
    text: [
      "We learn your goals, your users and your limits before anyone opens a design file.",
      "Good questions at the start save weeks later. They show which features matter now and which can wait.",
    ],
  },
  {
    name: "Openness",
    title: "Show, do not promise",
    text: [
      "You see a working demo every two weeks and can follow the work on a shared board.",
      "If something is late or harder than we thought, you hear it from us first, with a way forward.",
    ],
  },
  {
    name: "Simplicity",
    title: "Fewer features, done well",
    text: [
      "A short list that people use every day beats a long one that nobody opens.",
      "We keep screens clear and code easy to read, so the product stays easy to change as you grow.",
    ],
  },
  {
    name: "Teamwork",
    title: "One team, from idea to launch",
    text: [
      "Strategy, design, code and marketing sit together, so nothing gets lost between separate agencies.",
      "You talk to one project manager who knows the whole product.",
    ],
  },
  {
    name: "Care",
    title: "Stay after launch",
    text: [
      "Launch is when real people start using the product, so we do not disappear that day.",
      "Every project includes a free bug-fix period. After that we can keep measuring and improving it with you.",
    ],
  },
];

const beliefs = [
  { title: "Your goals first", text: "We measure our work by what it does for your business, not by how much we build." },
  { title: "Honesty", text: "If you do not need a feature, or do not need us, we will tell you." },
  { title: "New ideas, real use", text: "We use AI and automation where they save real time, not because they are in fashion." },
  { title: "Quality", text: "We test on real devices and check speed and security before anything goes live." },
  { title: "Ownership", text: "Once the project is paid for, all source code, designs and assets are yours." },
  { title: "Growing together", text: "We share what we learn, inside the team and with the clients we build for." },
];

const services = [
  { title: "Websites", text: "Fast sites that explain and sell.", items: ["Custom web apps", "Landing pages", "Content you can edit"], href: "/services/web-development" },
  { title: "Mobile apps", text: "One product for iOS and Android.", items: ["App design", "Backend and admin", "Store release"], href: "/services/mobile-app-development" },
  { title: "SaaS platforms", text: "Software your customers pay for monthly.", items: ["Accounts and teams", "Plans and billing", "Analytics"], href: "/services/saas-development" },
  { title: "AI and automation", text: "Less repeated work for your team.", items: ["Assistants", "Document handling", "Connected tools"], href: "/services/ai-machine-learning" },
  { title: "Online stores", text: "Shops that are easy to buy from.", items: ["Shopify and WooCommerce", "Payments and shipping", "Stock and orders"], href: "/services/ecommerce-development" },
  { title: "Brand and marketing", text: "A clear identity people remember.", items: ["Logo and brand guide", "Social content", "Paid campaigns"], href: "/services/graphic-design" },
];

const steps = [
  { title: "Talk", text: "A call about your goals, your users and your budget. We tell you honestly if we are the right team." },
  { title: "Plan", text: "You get the scope, the price and the timeline in writing before work begins." },
  { title: "Build", text: "We design and develop in two-week sprints. Each one ends with a working demo." },
  { title: "Launch and grow", text: "We release the product, hand everything over and keep improving it with you." },
];

const lines = ["Ideas into products", "Design, code and growth in one team", "Built with care in Karachi", "Working with clients worldwide"];

const tech = [siNextdotjs, siReact, siNodedotjs, siTypescript, siFlutter, siLaravel, siMongodb, siShopify, siWordpress, siFigma];

const reel = ["noire/devices", "click-to-integrate/dashboard-monitor", "tradedge/screens", "mapalu/laptop-phone", "kajnow/app", "global-select/monitor", "house-of-play/laptop-phone", "gorun-fitness/screens"].map(
  (f) => `/assets/img/portfolio/${f}.webp`,
);

export default function About() {
  return (
    <>
      <PageHero
        title="Curious minds, building together"
        text="Tribicx is a full-stack product team based in Karachi. We design, build and grow software for founders and businesses in the US, the UK and Europe."
        photo="company/about-office"
        alt="Developers working at their desks in an office"
        position="max-lg:h-[440px]! object-[60%_50%]"
        facts={figures}
      >
        <Buttons className="rise rise-3 mt-9" actions={[{ label: "Start Your Project", href: contact }, meeting]} />
      </PageHero>

      {/* Story */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-20">
            <h2 className={`max-w-[14ch] ${h2}`}>Building software people enjoy using</h2>
            <div className="space-y-5 text-lg leading-relaxed text-black/75">
              <p>
                We started as a small group of creatives with one question: what do modern businesses really need to grow? Again and again we met unclear messages, wasted budgets, and design, code and marketing split between separate teams.
              </p>
              <p>So we brought them together. Today one team plans, designs, builds and grows your product.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How we work, in tabs */}
      <section className="bg-white text-black">
        <div className="container-x pb-20 lg:pb-28">
          <h2 className={`mb-10 lg:mb-16 ${h2}`}>How we work with you</h2>
          <ValueTabs values={values} label="How we work" />
        </div>
      </section>

      {/* Our promise, over the office video */}
      <section className="bg-white text-white">
        <div className="container-x">
          <div className="relative isolate overflow-hidden rounded-[28px] bg-[#041111] px-7 py-16 sm:px-12 lg:rounded-[40px] lg:px-20 lg:py-28">
            <AutoplayVideo src="/assets/video/office-team.mp4" poster="/assets/img/work/office-team.webp" className="absolute inset-0 -z-10 h-full w-full object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-[#041111]/95 via-[#041111]/80 to-[#041111]/45" />
            <p className="max-w-[24ch] text-balance text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] sm:text-[38px] lg:text-[48px]">
              Good software starts with a real problem. We stay with it until your users feel the difference.
            </p>
            <p className="mt-8 text-lg text-white/80">The Tribicx team</p>
          </div>
        </div>
      </section>

      <Offers heading="What we can build for you" items={services} />

      {/* Work */}
      <section className="overflow-hidden bg-[#f4f8f8] py-20 text-black lg:py-28">
        <div className="container-x flex flex-col gap-6 pb-12 md:flex-row md:items-end md:justify-between lg:pb-16">
          <h2 className={`max-w-[16ch] ${h2}`}>Work we are proud of</h2>
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-lg font-medium text-[#0d7a76] underline-offset-[6px] hover:underline">
            View all projects <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <MockupMarquee srcs={reel} />
        {/* Running line. Twice the list, so the loop has no gap; read out once. */}
        <div className="marquee-pause pt-16 lg:pt-24">
          <div className="marquee-track marquee-left flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex">
                {lines.map((line) => (
                  <li key={line} className="flex items-center whitespace-nowrap text-[36px] tracking-[-0.03em] lg:text-[64px]">
                    {line}
                    <span aria-hidden="true" className="mx-8 h-3 w-3 rounded-full bg-[#0d7a76] lg:mx-12" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <IconGrid
        heading="Industries we know well"
        text="Every field has its own rules, habits and problems. We have pages on the ones we work with most, with example systems for each."
        photo="company/about-team"
        items={industriesMenu.items}
      />
      <NumberedSteps heading="How a project runs with us" items={steps} />

      {/* Culture */}
      <section className="bg-white text-black">
        <div className="container-x pb-20 lg:pb-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className={h2}>People and culture</h2>
            <Link href="/company/careers" className="inline-flex items-center gap-2 text-lg font-medium text-[#0d7a76] underline-offset-[6px] hover:underline">
              Join the team <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:mt-16 lg:h-[640px] lg:grid-cols-[2.6fr_1fr] lg:grid-rows-2 lg:gap-5">
            <Photo name="careers-lounge" alt="Two colleagues talking in a relaxed office" sizes="(min-width: 1024px) 65vw, 100vw" className="col-span-2 h-[280px] rounded-[28px] sm:h-[420px] lg:col-span-1 lg:row-span-2 lg:h-auto" />
            <div className="relative h-[200px] overflow-hidden rounded-[28px] sm:h-[300px] lg:h-auto">
              <Image src="/assets/img/agency/agency-3.webp" alt="Team smiling around a laptop" fill sizes="(min-width: 1024px) 26vw, 50vw" className="object-cover object-[50%_60%]" />
            </div>
            <Photo name="careers-developer" alt="Developer working on code" sizes="(min-width: 1024px) 26vw, 50vw" className="h-[200px] rounded-[28px] sm:h-[300px] lg:h-auto" imageClass="object-[90%_50%]" />
          </div>
        </div>
      </section>

      {/* Beliefs, with the tools we build with below */}
      <section className="text-white" style={{ background: darkBg }}>
        <div className={wrap}>
          <h2 className={h2}>
            What we <span className="text-accent">believe</span> in
          </h2>
          <ul className="mt-12 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-y-16">
            {beliefs.map((b) => (
              <li key={b.title}>
                <h3 className={h3}>{b.title}</h3>
                <p className="mt-3 max-w-[38ch] text-lg leading-relaxed text-white/75">{b.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-20 border-t border-white/15 pt-14 lg:mt-28 lg:pt-20">
            <h2 className={`${h3} lg:text-[32px]!`}>Technology we build with</h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:mt-14 lg:grid-cols-5 lg:gap-y-14">
              {tech.map((t) => (
                <li key={t.slug} className="flex items-center gap-3.5 text-white/85">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 shrink-0 fill-current lg:h-9 lg:w-9">
                    <path d={t.path} />
                  </svg>
                  <span className="text-lg font-medium">{t.title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
