import Image from "next/image";
import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, Work, wrap } from "./parts";

/* Fitness: black, loud and physical. Very large type, progress rings and a real app of ours. */

const rings = [
  { r: 132, value: 0.82, color: "#3dfafc" },
  { r: 104, value: 0.64, color: "#3aa9a6" },
  { r: 76, value: 0.45, color: "#ffffff" },
];

const goals = [
  { title: "Move", color: "bg-accent", text: "We build workouts, routes and plans that match the user's level and time." },
  { title: "Eat", color: "bg-[#3aa9a6]", text: "We design meal, water and nutrition logs that take seconds to fill in." },
  { title: "Rest", color: "bg-white", text: "We add sleep, breathing and recovery, so progress does not end in burnout." },
];

const loop = [
  { day: "Day 1", title: "A quick win", text: "A short set-up and a first workout within minutes." },
  { day: "Day 7", title: "A first streak", text: "Reminders and small rewards that make the week feel complete." },
  { day: "Day 30", title: "Visible progress", text: "Charts that show how far they have come." },
  { day: "Day 90", title: "A community", text: "Challenges, groups and coaches that make it hard to leave." },
];

export default function Fitness({ industry }: { industry: Industry }) {
  return (
    <>
      <section data-no-reveal className="relative isolate flex min-h-[680px] flex-col overflow-hidden bg-black text-white lg:min-h-[860px]">
        <Photo name="fitness-lift" sizes="100vw" preload className="absolute! inset-0 -z-10" imageClass="object-[70%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/45 to-black/50" />
        <Navbar theme="transparent" />
        <div className="container-x mt-auto pb-12 pt-40 lg:pb-16">
          <h1 className={`rise ${h1} max-w-[10ch] text-[60px]! leading-[0.92]! sm:text-[96px]! lg:text-[128px]! xl:text-[150px]!`}>Made to keep moving</h1>
          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="rise rise-2 max-w-[46ch] text-lg leading-relaxed text-white/90">
              Tribicx designs and builds workout, nutrition and coaching apps that people still want to open after the first week.
            </p>
            <Actions />
          </div>
        </div>
      </section>

      <Contribution industry={industry} layout="rows" />

      {/* Rings */}
      <section className="bg-black text-white">
        <div className={`${wrap} grid items-center gap-14 lg:grid-cols-2 lg:gap-24`}>
          <svg aria-hidden="true" viewBox="0 0 300 300" className="mx-auto w-full max-w-[480px] -rotate-90" fill="none" strokeWidth="22" strokeLinecap="round">
            {rings.map(({ r, value, color }) => {
              const length = 2 * Math.PI * r;
              return (
                <g key={r}>
                  <circle cx="150" cy="150" r={r} stroke={color} strokeOpacity="0.14" />
                  <circle cx="150" cy="150" r={r} stroke={color} strokeDasharray={`${(length * value).toFixed(1)} ${length.toFixed(1)}`} />
                </g>
              );
            })}
          </svg>
          <div>
            <h2 className={h2}>We design for the whole person</h2>
            <ul className="mt-10">
              {goals.map((g) => (
                <li key={g.title} className="flex gap-6 border-t border-white/15 py-7">
                  <span aria-hidden="true" className={`mt-2 h-4 w-4 shrink-0 rounded-full ${g.color}`} />
                  <div>
                    <h3 className="text-[30px] font-semibold leading-none tracking-[-0.02em]">{g.title}</h3>
                    <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-white/75">{g.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 90 days */}
      <section className="bg-accent text-[#041111]">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>Designed for day&nbsp;90, not only day&nbsp;one</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
            {loop.map((l) => (
              <li key={l.day} className="border-t-4 border-[#041111] pt-6">
                <p className="text-[44px] font-semibold leading-none tracking-[-0.04em] lg:text-[56px]">{l.day}</p>
                <h3 className={`mt-6 ${h3}`}>{l.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-[#041111]/85">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Studio and app */}
      <section className="bg-white text-black">
        <div className={`${wrap} grid gap-5 lg:grid-cols-[1.4fr_1fr]`}>
          <div className="relative min-h-[460px] overflow-hidden rounded-[28px] lg:min-h-[640px]">
            <Photo name="fitness-yoga" alt="Woman stretching on a yoga mat" sizes="(min-width: 1024px) 58vw, 100vw" className="absolute! inset-0" imageClass="object-[60%_50%]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white lg:p-12">
              <h2 className="text-balance text-[32px] font-semibold leading-[1.06] tracking-[-0.03em] lg:text-[46px]">For studios, coaches and brands</h2>
              <p className="mt-4 max-w-[50ch] text-lg leading-relaxed text-white/90">We build class booking, memberships, video lessons and client plans, with payments included.</p>
            </div>
          </div>
          <div className="flex flex-col overflow-hidden rounded-[28px] bg-[#0b2b1c] text-white">
            <div className="p-8 pb-0 lg:p-10 lg:pb-0">
              <h3 className={h3}>In practice: GoRun Fitness</h3>
              <p className="mt-3 text-lg leading-relaxed text-white/80">Live routes, plans and communities, with a chatbot when runners need help.</p>
            </div>
            <Image
              src="/assets/img/services/app-screens/gorun-fitness.webp"
              alt="GoRun Fitness app screen"
              width={600}
              height={1300}
              sizes="300px"
              className="mx-auto mt-10 h-[420px] w-[250px] rounded-t-[32px] border-x-[7px] border-t-[7px] border-black object-cover object-top lg:mt-auto"
            />
          </div>
        </div>
      </section>

      <Work industry={industry} dark />
    </>
  );
}
