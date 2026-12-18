"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** How far (px) each element rises while fading in */
  distance?: number;
  /** Also animate headings, their text, cards and photos inside, without marking them */
  auto?: boolean;
};

const SKIP = "nav, dialog, [class*=marquee], .sticky, [data-no-reveal]";

/** Headings with the text and buttons next to them, then cards, forms and photos. */
function findTargets(root: HTMLElement) {
  const found = new Set<HTMLElement>();
  root.querySelectorAll<HTMLElement>("h2").forEach((h2) => {
    found.add(h2);
    for (const el of h2.parentElement?.children ?? []) {
      if (el.matches("p, a") || (el.matches("div") && el.querySelector(":scope > a"))) {
        found.add(el as HTMLElement);
      }
    }
  });
  root.querySelectorAll<HTMLElement>("li, article, form").forEach((el) => {
    // An article that holds headings is a page of text, not a card
    if (!el.querySelector("h2")) found.add(el);
  });
  root.querySelectorAll("img").forEach((img) => {
    const box = img.parentElement;
    if (box && !box.querySelector("h2")) found.add(box);
  });
  return [...found];
}

/**
 * Every element marked `data-reveal` inside (or found by `auto`) fades in and slides up
 * when it scrolls into view. It hides again when you scroll back above it, so it plays
 * again every time you scroll down. Elements that enter together play one after another.
 */
export default function ScrollReveal({ children, className, distance = 60, auto = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const mm = gsap.matchMedia();

      // Skip the animation for people who turned on "reduce motion"
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const all = new Set(root.querySelectorAll<HTMLElement>("[data-reveal]"));
        if (auto) findTargets(root).forEach((el) => all.add(el));
        const items = [...all].filter((el) => {
          if (el.closest("[data-reveal-scope]") !== root) return false;
          if (auto && el.closest(SKIP)) return false;
          // Leave out anything inside another animated element
          for (let p = el.parentElement; p && p !== root; p = p.parentElement) if (all.has(p)) return false;
          return true;
        });

        const hidden = { opacity: 0, y: distance };
        gsap.set(items, hidden);

        // An observer keeps working when the page height changes, for example after filtering projects
        const observer = new IntersectionObserver(
          (entries) => {
            const enter = entries.filter((e) => e.isIntersecting).map((e) => e.target);
            const left = entries.filter((e) => !e.isIntersecting);
            // Cards that are only off to the side, in a slider, keep their state
            const below = left.filter((e) => e.boundingClientRect.top >= (e.rootBounds?.bottom ?? innerHeight)).map((e) => e.target);
            const above = left.filter((e) => e.boundingClientRect.top <= 0).map((e) => e.target);

            if (enter.length) {
              gsap.to(enter, {
                opacity: 1,
                y: 0,
                duration: 0.9,
                ease: "power3.out",
                // Many at once (a fast scroll) still finish within half a second of each other
                stagger: Math.min(0.1, 0.5 / enter.length),
                overwrite: true,
                clearProps: "opacity,transform",
              });
            }
            if (below.length) gsap.to(below, { ...hidden, duration: 0.4, ease: "power2.in", overwrite: true });
            if (above.length) gsap.set(above, { clearProps: "opacity,transform", overwrite: true });
          },
          { rootMargin: "0px 0px -8% 0px" },
        );
        items.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
      });

      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} data-reveal-scope className={className}>
      {children}
    </div>
  );
}
