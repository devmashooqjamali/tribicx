import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Handshake, KeyRound, Lightbulb, ShieldCheck, Sprout, Target } from "lucide-react";
import { industriesMenu } from "../../lib/navMenus";
import { projects } from "../../lib/projects";
import { servicePages } from "../../lib/servicePages";
import AutoplayVideo from "../AutoplayVideo";
import { PageHero } from "../PageSections";
import { h2 } from "../service/styles";
import { wrap } from "../industries/parts";
import AgencyProcess from "./AgencyProcess";
import { Buttons, contact, meeting, Photo } from "./parts";
import WorldMap from "./WorldMap";
import ValuePanels, { type Value } from "./ValuePanels";

/* About: the hero of the other pages, then sections with a design of their own: photo panels, beliefs over a video, large industry names, a map of our clients and the process as a wheel that lights up as you scroll. */

// Figures we can stand behind: the claim on the home page and counts from the site's own data
const figures = [
  { value: "50+", label: "Growing brands trust us" },
  { value: String(projects.length), label: "Projects in our portfolio" },
  { value: String(servicePages.length), label: "Services under one roof" },
  { value: "2 weeks", label: "Between working demos" },
];

const values: Value[] = [
  { name: "Curiosity", title: "Ask before we build", text: "We learn your goals, users and limits before anyone opens a design file. Good questions at the start save weeks later.", photo: "process-board", position: "object-[62%_50%]" },
  { name: "Openness", title: "Show, do not promise", text: "You see a working demo every two weeks and follow the work on a shared board. If something is late, you hear it from us first.", photo: "process-desks", position: "object-[60%_50%]" },
  { name: "Simplicity", title: "Fewer features, done well", text: "A short list that people use every day beats a long one that nobody opens. Clear screens, and code that is easy to change.", photo: "accelerator-sketch", position: "object-[50%_50%]" },
  { name: "Teamwork", title: "One team, start to finish", text: "Strategy, design, code and marketing sit together. You talk to one project manager who knows the whole product.", photo: "white-label-team", position: "object-[60%_50%]" },
  { name: "Care", title: "Stay after launch", text: "Every project includes a free bug-fix period. After that we can keep measuring and improving the product with you.", photo: "accelerator-code", position: "object-[55%_50%]" },
];

const beliefs = [
  { icon: Target, title: "Your goals first", text: "We measure our work by what it does for your business, not by how much we build." },
  { icon: Handshake, title: "Honesty", text: "If you do not need a feature, or do not need us, we will tell you." },
  { icon: Lightbulb, title: "New ideas, real use", text: "We use AI and automation where they save real time, not because they are in fashion." },
  { icon: ShieldCheck, title: "Quality", text: "We test on real devices and check speed and security before anything goes live." },
  { icon: KeyRound, title: "Ownership", text: "Once the project is paid for, all source code, designs and assets are yours." },
  { icon: Sprout, title: "Growing together", text: "We share what we learn, inside the team and with the clients we build for." },
];

export default function About() {
  const more = "inline-flex items-center gap-2 text-lg font-medium text-[#0d7a76] underline-offset-[6px] hover:underline";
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
          <h2 className="sr-only">Our story</h2>
          <p className="max-w-[32ch] text-[28px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[38px] lg:text-[52px] lg:leading-[1.18]">
            We started as a small group of creatives with one question: <span className="text-[#0d7a76]">what do modern businesses really need to grow?</span>
          </p>
          <p className="mt-10 max-w-[60ch] text-lg leading-relaxed text-black/75 lg:ml-auto lg:mt-14 lg:text-xl lg:leading-relaxed">
            We kept meeting the same problems: unclear messages, wasted budgets, and design, code and marketing split between separate teams. So we brought them together. Today one team plans, designs, builds and grows your product.
          </p>
        </div>
      </section>

      {/* How we work, in photo panels */}
      <section className="bg-white text-black">
        <div className="container-x pb-20 lg:pb-28">
          <h2 className={`mb-10 lg:mb-14 ${h2}`}>How we work with you</h2>
          <ValuePanels values={values} />
        </div>
      </section>

      {/* Beliefs: glass cards over the office video */}
      <section className="relative isolate overflow-hidden bg-[#041111] text-white">
        <AutoplayVideo src="/assets/video/office-team.mp4" poster="/assets/img/work/office-team.webp" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#041111]/65" />
        <div className={wrap}>
          <h2 className={`text-center ${h2} lg:text-[72px]!`}>
            What we <span className="text-accent">believe</span> in
          </h2>
          {/* On wide screens the middle column stands a little lower */}
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-5 lg:pb-12">
            {beliefs.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className={i % 3 === 1 ? "lg:translate-y-12" : ""}>
                <div className="group h-full rounded-[28px] border border-white/20 bg-[#041111]/55 p-7 backdrop-blur-md transition-colors duration-500 hover:border-transparent hover:bg-[#0d7a76] lg:p-9">
                  <Icon size={40} strokeWidth={1.4} aria-hidden="true" className="text-accent" />
                  <h3 className="mt-8 text-[26px] font-semibold leading-tight tracking-[-0.025em] lg:mt-14 lg:text-[30px]">{title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/85">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Industries, as large names in one running text */}
      <section className="bg-[#0d7a76] text-white">
        <div className={wrap}>
          <h2 className="text-xl font-medium lg:text-2xl">Industries we know well</h2>
          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 lg:mt-12 lg:gap-x-12 lg:gap-y-5">
            {industriesMenu.items.map(({ title, href, icon: Icon }) => (
              <li key={title}>
                <Link href={href} className="group inline-flex items-center gap-3 rounded-lg text-[30px] font-semibold leading-tight tracking-[-0.035em] transition-colors duration-300 hover:text-[#8ff6f4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-[44px] lg:gap-5 lg:text-[64px]">
                  <Icon strokeWidth={1.5} aria-hidden="true" className="h-7 w-7 shrink-0 text-[#8ff6f4] transition-transform duration-300 group-hover:-rotate-12 lg:h-12 lg:w-12" />
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <WorldMap />

      <AgencyProcess />

      {/* Culture: photos of different heights around the invitation */}
      <section className="overflow-hidden bg-white text-black">
        <div className={wrap}>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-[1.2fr_1.3fr_1fr] lg:items-center lg:gap-6">
            <Photo name="careers-lounge" alt="Two colleagues talking in a relaxed office" sizes="(min-width: 1024px) 34vw, 50vw" className="h-[240px] rounded-[28px] sm:h-[360px] lg:h-[560px]" imageClass="object-[25%_50%]" />
            <div className="order-first col-span-2 py-4 lg:order-none lg:col-span-1 lg:px-8 lg:text-center">
              <h2 className={h2}>The people behind the work</h2>
              <p className="mt-6 text-lg leading-relaxed text-black/75">Designers, developers and marketers who share what they learn, ask questions and like to laugh in between.</p>
              <Link href="/company/careers" className={`mt-7 ${more}`}>Join the team <ArrowUpRight size={20} aria-hidden="true" /></Link>
            </div>
            <div className="relative h-[240px] overflow-hidden rounded-[28px] sm:h-[360px] lg:h-[400px]">
              <Image src="/assets/img/agency/agency-3.webp" alt="Team smiling around a laptop" fill sizes="(min-width: 1024px) 28vw, 50vw" className="object-cover object-[50%_60%]" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
