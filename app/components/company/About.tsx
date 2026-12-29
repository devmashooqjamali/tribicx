import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../../lib/projects";
import { serviceGroups } from "../../lib/serviceGroups";
import { servicePages } from "../../lib/servicePages";
import AutoplayVideo from "../AutoplayVideo";
import CountUp from "../CountUp";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import { h3, wrap } from "../industries/parts";
import { MockupMarquee } from "../project/Shots";
import { Buttons, contact, meeting, Photo } from "./parts";

/* About: an editorial page. One very large sentence, the story in reading size, the team at work and the work itself. */

// Figures we can stand behind: the claim on the home page and counts from the site's own data
const figures = [
  { value: "50+", label: "Growing brands trust us" },
  { value: String(projects.length), label: "Projects in our portfolio" },
  { value: String(servicePages.length), label: "Services under one roof" },
];

const beliefs = [
  { title: "Ask before we build", text: "We learn your goals, users and limits before anyone opens a design file." },
  { title: "Show, do not promise", text: "You see a working demo every two weeks and can follow the work on a shared board." },
  { title: "Keep it simple", text: "Fewer features, done well, beat a long list that nobody uses." },
  { title: "Stay after launch", text: "We fix, measure and improve the product with you once real people use it." },
];

const reel = ["noire/devices", "click-to-integrate/dashboard-monitor", "tradedge/screens", "mapalu/laptop-phone", "kajnow/app", "global-select/monitor", "house-of-play/laptop-phone", "gorun-fitness/screens"].map(
  (f) => `/assets/img/portfolio/${f}.webp`,
);

export default function About() {
  return (
    <>
      <section data-no-reveal className="overflow-hidden bg-white text-black">
        <Navbar theme="light" />
        <div className="container-x pt-10 lg:pt-16">
          <h1 className="rise max-w-[13ch] text-balance text-[52px] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-[84px] lg:text-[112px] xl:text-[136px]">
            We turn ideas into products
          </h1>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_1.9fr] lg:gap-16">
            <div className="rise rise-2 flex flex-col justify-between gap-10 lg:pb-16">
              <p className="max-w-[40ch] text-lg leading-relaxed text-black/70">
                Tribicx is a full-stack product team based in Karachi, working with founders and businesses in the US, the UK and Europe.
              </p>
              <Buttons light actions={[{ label: "Start Your Project", href: contact }, meeting]} />
            </div>
            <Photo
              name="about-team"
              alt="Team working on laptops around one table, seen from above"
              sizes="(min-width: 1024px) 66vw, 100vw"
              preload
              className="rise rise-3 h-[320px] rounded-[28px] sm:h-[440px] lg:-mr-20 lg:h-[540px] lg:rounded-r-none"
            />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className="sr-only">Our story</h2>
          <p className="max-w-[30ch] text-[30px] font-medium leading-[1.25] tracking-[-0.02em] sm:text-[40px] lg:text-[54px] lg:leading-[1.18]">
            We started as a small group of passionate creatives with one question: <span className="text-[#0d7a76]">what do modern businesses really need to grow?</span>
          </p>
          <div className="mt-12 grid gap-8 text-lg leading-relaxed text-black/75 lg:mt-20 lg:grid-cols-2 lg:gap-20 lg:pl-[25%]">
            <p>
              Working across many industries, we kept meeting the same problems: unclear messages, money spent in the wrong places and results that came and went. Design, code and marketing often sat with three separate teams.
            </p>
            <p>
              So we brought them together. Today one team plans, designs, builds and grows your product, with AI and automation inside it where they save real time.
            </p>
          </div>
          <dl className="mt-16 grid gap-10 border-t border-black/15 pt-10 sm:grid-cols-3 lg:mt-24">
            {figures.map((f) => (
              <div key={f.label} data-reveal className="flex flex-col-reverse justify-end">
                <dt className="mt-3 text-lg text-black/70">{f.label}</dt>
                <dd className="text-[64px] font-semibold leading-none tracking-[-0.05em] lg:text-[96px]"><CountUp value={f.value} /></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Beliefs over the office video */}
      <section className="relative isolate overflow-hidden bg-[#041111] text-white">
        <AutoplayVideo src="/assets/video/office-team.mp4" poster="/assets/img/work/office-team.webp" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#041111]/80" />
        <div className={wrap}>
          <h2 className={`max-w-[16ch] ${h2}`}>What you can expect from us</h2>
          <ul className="mt-14 grid gap-x-16 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:gap-y-16">
            {beliefs.map((b) => (
              <li key={b.title}>
                <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] lg:text-[40px]">{b.title}</h3>
                <p className="mt-3 max-w-[42ch] text-lg leading-relaxed text-white/80">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Work */}
      <section className="bg-[#f4f8f8] py-20 text-black lg:py-28">
        <div className="container-x flex flex-col gap-6 pb-12 md:flex-row md:items-end md:justify-between lg:pb-16">
          <h2 className={h2}>The work speaks first</h2>
          <Link href="/portfolio" className="inline-flex items-center gap-2 text-lg font-medium text-[#0d7a76] underline-offset-[6px] hover:underline">
            View all projects <ArrowUpRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <MockupMarquee srcs={reel} />
      </section>

      {/* What we do */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={h2}>How we can help</h2>
          <ul className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-3">
            {serviceGroups.map(({ id, name, text }, i) => (
              <li key={id}>
                <Link href={`/services#${id}`} className={`group flex h-full flex-col justify-between gap-16 rounded-[28px] p-8 lg:min-h-[380px] lg:p-10 ${["bg-[#0d7a76] text-white", "bg-[#061a1a] text-white", "bg-[#d6ebe8]"][i]}`}>
                  <ArrowUpRight size={36} strokeWidth={1.5} aria-hidden="true" className="self-end transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  <span>
                    <span className={`block ${h3} lg:text-[32px]!`}>{name}</span>
                    <span className="mt-3 block text-lg leading-relaxed opacity-90">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
