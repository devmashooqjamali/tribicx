"use client";

import { useRef } from "react";
import { type LucideIcon, ClipboardList, Code, MousePointerClick, Rocket, Search, TrendingUp } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";
import { h2 } from "../service/styles";
import { wrap } from "../industries/parts";

type Stage = { icon: LucideIcon; title: string; text: string; tone: string };

const stages: Stage[] = [
  { icon: Search, title: "Discover", text: "We learn your goals, users and budget, and tell you honestly if we are the right team.", tone: "group-[.is-on]:bg-[#041111]" },
  { icon: ClipboardList, title: "Plan", text: "You get the scope, the price and the timeline in writing before work begins.", tone: "group-[.is-on]:bg-[#0b3b39]" },
  { icon: MousePointerClick, title: "Design", text: "You click through a prototype in your brand and ask for changes before we write code.", tone: "group-[.is-on]:bg-[#0b5350]" },
  { icon: Code, title: "Build", text: "We develop in two-week sprints. Each one ends with a working demo.", tone: "group-[.is-on]:bg-[#0d6a66]" },
  { icon: Rocket, title: "Launch", text: "We test on real devices, release the product and hand over all code and files.", tone: "group-[.is-on]:bg-[#0d7a76]" },
  { icon: TrendingUp, title: "Grow", text: "We fix, measure and plan the next version with you. Then the circle starts again.", tone: "group-[.is-on]:bg-[#0a8883]" },
];

// The wheel is drawn in a box of 1120 x 820 with its centre in the middle
const cx = 560;
const cy = 410;
const radius = 230;
const round = (n: number) => Math.round(n * 10) / 10;
const point = (degrees: number, r = radius) => [round(cx + r * Math.cos((degrees * Math.PI) / 180)), round(cy + r * Math.sin((degrees * Math.PI) / 180))];
const angle = (i: number) => -90 + (i * 360) / stages.length;

/** Dashed arrow from one stage to the next */
const arrow = (i: number) => {
  const [x1, y1] = point(angle(i) + 16);
  const [x2, y2] = point(angle(i + 1) - 17);
  return `M${x1} ${y1} A${radius} ${radius} 0 0 1 ${x2} ${y2}`;
};

/** Where the text stands next to its circle on the wheel: top, two on the right, bottom, two on the left */
const sides = [
  "xl:bottom-full xl:left-1/2 xl:w-[360px] xl:-translate-x-1/2 xl:pb-4 xl:text-center",
  "xl:left-full xl:top-1/2 xl:w-[270px] xl:-translate-y-1/2 xl:pl-6",
  "xl:left-full xl:top-1/2 xl:w-[270px] xl:-translate-y-1/2 xl:pl-6",
  "xl:left-1/2 xl:top-full xl:w-[360px] xl:-translate-x-1/2 xl:pt-4 xl:text-center",
  "xl:right-full xl:top-1/2 xl:w-[270px] xl:-translate-y-1/2 xl:pr-6 xl:text-right",
  "xl:right-full xl:top-1/2 xl:w-[270px] xl:-translate-y-1/2 xl:pr-6 xl:text-right",
];

/**
 * The stages of a project as a wheel. They light up one after another while you scroll.
 * Below 1280px the same stages stand along a vertical line. With "reduce motion" all are lit.
 */
export default function AgencyProcess() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const box = ref.current;
      if (!box) return;
      const parts = [...box.querySelectorAll<Element>("[data-stage]")];
      const show = (progress: number) => {
        box.style.setProperty("--progress", String(progress));
        parts.forEach((el) => el.classList.toggle("is-on", progress >= (Number(el.getAttribute("data-stage")) / stages.length) * 0.98));
      };
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", wheel: "(min-width: 1280px)" }, (context) => {
        const { motion, wheel } = context.conditions as { motion: boolean; wheel: boolean };
        if (!motion) return show(1);
        show(0);
        ScrollTrigger.create({
          trigger: box,
          start: wheel ? "top 65%" : "top 60%",
          end: wheel ? "bottom 95%" : "bottom 60%",
          onUpdate: (self) => show(self.progress),
          onRefresh: (self) => show(self.progress),
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section className="overflow-hidden bg-[#eef4f3] text-black">
      <div className={wrap}>
        <h2 className={`xl:sr-only ${h2}`}>Our process</h2>
        <div ref={ref} data-no-reveal className="relative mt-12 xl:mx-auto xl:mt-0 xl:h-[820px] xl:w-[1120px]" style={{ "--progress": 1 } as React.CSSProperties}>
          {/* Phones and tablets: the line */}
          <span aria-hidden="true" className="absolute bottom-16 left-[31px] top-4 w-0.5 bg-[#0d7a76]/20 xl:hidden">
            <span className="absolute inset-0 origin-top bg-[#0d7a76]" style={{ transform: "scaleY(var(--progress))" }} />
          </span>

          {/* Wide screens: the wheel */}
          <svg aria-hidden="true" viewBox="0 0 1120 820" className="absolute inset-0 hidden h-full w-full xl:block" fill="none">
            <defs>
              <marker id="process-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M1 1 L8 5 L1 9" fill="none" stroke="#041111" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </marker>
            </defs>
            <circle cx={cx} cy={cy} r={radius} stroke="#d3e6e3" strokeWidth="58" />
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              stroke="#8fd6d1"
              strokeWidth="58"
              pathLength="1"
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ strokeDasharray: "var(--progress) 1" }}
            />
            <circle cx={cx} cy={cy} r={radius - 29} fill="#fff" />
            {stages.map((s, i) => (
              <path key={s.title} data-stage={i} d={arrow(i)} stroke="#041111" strokeWidth="1.8" strokeDasharray="5 6" markerEnd="url(#process-arrow)" className="opacity-25 transition-opacity duration-500 [&.is-on]:opacity-100" />
            ))}
          </svg>
          <p aria-hidden="true" className="absolute left-1/2 top-1/2 hidden w-[330px] -translate-x-1/2 -translate-y-1/2 text-center text-[54px] font-semibold leading-[0.98] tracking-[-0.045em] xl:block">
            Our <span className="block text-[#0d7a76]">process</span>
            <span className="mt-4 block text-lg font-normal leading-snug tracking-normal text-black/70">From first call to growth</span>
          </p>

          <ol className="grid gap-10 xl:block">
            {stages.map(({ icon: Icon, title, text, tone }, i) => {
              const [x, y] = point(angle(i));
              return (
                <li
                  key={title}
                  data-stage={i}
                  className="group is-on relative flex items-start gap-6 xl:absolute xl:left-(--x) xl:top-(--y) xl:block xl:h-[104px] xl:w-[104px] xl:-translate-x-1/2 xl:-translate-y-1/2"
                  style={{ "--x": `${x}px`, "--y": `${y}px` } as React.CSSProperties}
                >
                  <span className={`relative grid h-16 w-16 shrink-0 place-items-center rounded-full border-4 border-white bg-[#b9d5d1] text-white shadow-[0_12px_30px_-10px_rgba(4,17,17,0.45)] transition-[background-color,scale] duration-500 group-[.is-on]:scale-105 xl:h-full xl:w-full xl:border-[6px] ${tone}`}>
                    <Icon strokeWidth={1.6} aria-hidden="true" className="h-7 w-7 xl:h-10 xl:w-10" />
                  </span>
                  <div className={`transition-opacity duration-500 xl:absolute xl:opacity-45 xl:group-[.is-on]:opacity-100 ${sides[i]}`}>
                    <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.025em] text-[#0b5f5c] xl:text-[28px]">{title}</h3>
                    <p className="mt-1.5 max-w-[48ch] text-base leading-relaxed text-black/75">{text}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
