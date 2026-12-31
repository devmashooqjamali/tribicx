import Image from "next/image";
import Link from "next/link";
import { BellRing, ChartColumn, Check, CreditCard, LayoutDashboard, Minus, Sparkles, UserRoundPlus } from "lucide-react";
import { industrySystems } from "../../lib/industrySystems";
import { projects } from "../../lib/projects";
import Faq from "../Faq";
import { IconGrid, Journey, Offers, PageHero, Screens, ShowcaseSection, SideList } from "../PageSections";
import { ease, h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";
import { Dashboard, Phone } from "../industries/screens";
import { Buttons, contact, meeting, Photo } from "./parts";

/* Accelerator: what a founder gets, from the idea to the first users. */

const facts = [
  { value: "8-12 weeks", label: "For most first versions" },
  { value: "2 weeks", label: "Between working demos" },
  { value: "4 stages", label: "From idea to first users" },
  { value: "100%", label: "Of the code is yours" },
];

const problems = [
  { title: "The list of features never ends", text: "We help you cut the idea down to the few features that prove it works, and put the rest in order for later." },
  { title: "Investors want to see something", text: "You get a clickable prototype early, and then a product you can open in the meeting." },
  { title: "There is no technical person in the team", text: "We explain the choices in plain words and guide you through them, so you never sign off on something you do not understand." },
];

const programme = [
  { title: "Idea validation", text: "Define your users, their problem and the smallest useful product.", items: ["User and problem statement", "Feature list in order of value", "Fixed scope for version one"] },
  { title: "Design sprint", text: "A prototype for user tests and investors.", items: ["Main screens in your brand", "Clickable prototype", "Feedback from real people"] },
  { title: "MVP build", text: "A production-ready first version that can grow.", items: ["Demo every two weeks", "Accounts, payments and admin", "Code that belongs to you"] },
  { title: "Launch support", text: "The release and a plan for your first users.", items: ["App store or web release", "Analytics from day one", "Fixes while people start using it"] },
];

const path = [
  { title: "Idea", text: "One call to understand the problem, the users and your budget." },
  { title: "Prototype", text: "Screens you can click, test and show before anything is built." },
  { title: "MVP", text: "The core product, built in short sprints and tested on real devices." },
  { title: "Launch", text: "The first release, the first users and the first real feedback." },
];

const included = [
  { icon: UserRoundPlus, title: "Accounts", text: "Sign-up, login and roles that work from the first user." },
  { icon: CreditCard, title: "Payments", text: "Plans, trials or one-off payments, ready to charge." },
  { icon: LayoutDashboard, title: "Admin panel", text: "Manage users and content without asking a developer." },
  { icon: ChartColumn, title: "Analytics", text: "See what people use and where they leave." },
  { icon: BellRing, title: "Notifications", text: "Emails and push messages at the right moment." },
  { icon: Sparkles, title: "AI features", text: "Only where they make the product more useful." },
];

const fits = ["You know the problem well and want to solve it", "You need a first version within months, not years", "You want technical guidance next to the build"];
const misfits = ["You need funding only; we build, we do not invest", "You want every feature in the first release", "You already have a large team in place"];

const examples = ["why-not", "pet-ai-coach"].flatMap((slug) => projects.find((p) => p.slug === slug) ?? []);

const faqs = [
  { q: "Do you invest in startups?", a: "No. We build, we do not invest. You keep full ownership of your company and your product." },
  { q: "How much does a first version cost?", a: "It depends on the scope. We agree on scope and price in writing before the work begins." },
  { q: "What if my idea changes on the way?", a: "That is normal. We show a demo every two weeks, so you can change the order of the work as you learn." },
  { q: "Who owns the code?", a: "You do. Once the project is paid for, all source code, designs and assets are yours." },
];

export default function Accelerator() {
  const shadow = "shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)]";
  return (
    <>
      <PageHero
        title="From idea to MVP, fast"
        text="Startup-friendly packages to design, build and launch your first product, with guidance at every step."
        photo="company/accelerator-code"
        alt="Two developers looking at code on a monitor"
        position="max-lg:h-[440px]! object-[55%_50%]"
        facts={facts}
      >
        <Buttons className="rise rise-3 mt-9" actions={[{ label: "Start Your Project", href: contact }, meeting]} />
      </PageHero>
      <SideList heading="Built for founders" text="Early-stage startups need speed, focus and smart spending. We help you build what proves the idea, and nothing more." items={problems} />
      <ShowcaseSection
        heading="A real product, not a demo that falls over"
        text="Your first version runs on the same foundations as a large product, so you can keep building on it when customers arrive."
        points={["Sign-ups, plans and feedback in one view", "Built on a stack other developers know", "Ready to show to users and investors"]}
      >
        <Screens
          dashboard={<Dashboard slug="startups-saas" tone="light" className={shadow} />}
          phone={<Phone phone={industrySystems["startups-saas"].phone} className={`absolute! bottom-0 right-0 origin-bottom-right max-sm:scale-[0.82] ${shadow}`} />}
          caption="Example screens of the software we build."
        />
      </ShowcaseSection>
      <Offers heading="What the programme includes" items={programme} />
      <Journey heading="Four stops between idea and launch" text="Each one ends with something you can test, so you only move on when it makes sense." photo="company/accelerator-sketch" imageClass="object-[50%_45%]" items={path} />

      {/* Fit */}
      <section className="bg-[#f4f8f8] text-black">
        <div className={`${wrap} grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
          <Photo name="accelerator-team" alt="Startup team talking at a table" sizes="(min-width: 1024px) 45vw, 100vw" className="min-h-[300px] rounded-[28px]" />
          <div>
            <h2 className={h2}>Is it right for you?</h2>
            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              {[{ title: "A good fit", items: fits, Icon: Check }, { title: "Probably not", items: misfits, Icon: Minus }].map(({ title, items, Icon }) => (
                <div key={title}>
                  <h3 className={h3}>{title}</h3>
                  <ul className="mt-5 grid gap-4">
                    {items.map((t) => <li key={t} className="flex gap-3 text-lg leading-snug text-black/80"><Icon size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-[#0d7a76]" /> {t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-10 border-t border-black/15 pt-6 text-lg leading-relaxed text-black/75">Most first versions take 8 to 12 weeks. We agree on scope and price before the work begins.</p>
          </div>
        </div>
      </section>

      <IconGrid heading="What a first version can include" text="You will not need all of it on day one. We pick what your idea needs and leave room for the rest." photo="company/accelerator-team" imageClass="object-[50%_40%]" items={included} />

      {/* Examples */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>New products we helped bring to life</h2>
          <ul className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-6">
            {examples.map((p) => (
              <li key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="group block rounded-[28px]">
                  <div className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${ease}`} />
                  </div>
                  <h3 className="mt-6 text-[28px] font-semibold leading-tight tracking-[-0.02em] group-hover:text-[#0d7a76]">{p.title}</h3>
                  <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-black/70">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <Faq items={faqs} heading="Founder Questions" />
    </>
  );
}
