"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";

type Step = { title: string; text: string };

/**
 * Numbered process steps down one line. The line fills as you scroll, tied to
 * the scrollbar, with a small light at its tip; each step lights up when the
 * line reaches it and goes dark again when you scroll back above it.
 * With "reduce motion" the whole line and every step are shown lit.
 */
export default function ProcessSteps({ items }: { items: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const list = ref.current;
      if (!list) return;
      const track = list.querySelector<HTMLElement>("[data-track]")!;
      const fill = list.querySelector<HTMLElement>("[data-fill]")!;
      const tip = list.querySelector<HTMLElement>("[data-tip]")!;
      const steps = [...list.querySelectorAll<HTMLElement>(":scope > li")];

      // The line runs from the centre of the first number to the centre of the last
      const fit = () => {
        const last = steps[steps.length - 1];
        track.style.bottom = `${last.offsetHeight - 24}px`;
      };
      fit();
      ScrollTrigger.addEventListener("refreshInit", fit);

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scrub = { trigger: track, start: "top 60%", end: "bottom 60%", scrub: 0.5 };
        gsap.fromTo(fill, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: scrub });
        gsap.fromTo(tip, { y: 0 }, { y: () => track.offsetHeight, ease: "none", scrollTrigger: { ...scrub, invalidateOnRefresh: true } });
        steps.forEach((li) =>
          ScrollTrigger.create({
            trigger: li,
            start: "top 60%",
            onEnter: () => li.classList.add("is-on"),
            onLeaveBack: () => li.classList.remove("is-on"),
          }),
        );
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(fill, { scaleY: 1 });
        gsap.set(tip, { autoAlpha: 0 });
        steps.forEach((li) => li.classList.add("is-on"));
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", fit);
        mm.revert();
      };
    },
    { scope: ref },
  );

  return (
    <ol ref={ref} data-no-reveal className="relative">
      <span data-track aria-hidden="true" className="absolute left-[23px] top-6 w-px bg-white/12">
        <span data-fill className="absolute inset-0 origin-top bg-gradient-to-b from-[#0d7a76] to-accent" style={{ transform: "scaleY(0)" }} />
        <span
          data-tip
          className="absolute -left-[3px] -top-[3px] h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_14px_3px_rgba(61,250,252,0.55)]"
        />
      </span>

      {items.map((step, i) => (
        <li key={step.title} className="group relative grid grid-cols-[48px_minmax(0,1fr)] gap-6 pb-14 last:pb-0 sm:gap-8 lg:pb-16">
          <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#061a1a] text-sm font-semibold tabular-nums text-white/55 transition-[background-color,border-color,color,box-shadow] duration-500 group-[.is-on]:border-accent group-[.is-on]:bg-accent group-[.is-on]:text-[#041111] group-[.is-on]:shadow-[0_8px_30px_-6px_rgba(61,250,252,0.55)]">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="pt-2.5">
            <h3 className="text-[22px] font-semibold leading-tight tracking-[-0.01em] text-white/60 transition-colors duration-500 group-[.is-on]:text-white sm:text-[26px]">
              {step.title}
            </h3>
            <p className="mt-3 max-w-[52ch] text-base leading-relaxed text-white/60">{step.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
