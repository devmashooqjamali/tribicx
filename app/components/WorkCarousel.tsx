"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { WorkItem } from "../lib/serviceWork";
import { h2 } from "./service/styles";

/** Projects as a row of cards that scrolls sideways: by swipe, trackpad, keyboard or the two arrow buttons. */
export default function WorkCarousel({ heading, items }: { heading: string; items: WorkItem[] }) {
  const ref = useRef<HTMLUListElement>(null);
  // Which ends the row is at; when it is at both, everything fits and the arrows are hidden
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const row = ref.current;
    if (!row) return;
    const update = () => {
      const start = row.scrollLeft < 4;
      const end = row.scrollLeft > row.scrollWidth - row.clientWidth - 4;
      setEnds((old) => (old.start === start && old.end === end ? old : { start, end }));
    };
    update();
    row.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(row);
    return () => {
      row.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const row = ref.current;
    const card = row?.querySelector("li");
    if (!row || !card) return;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: smooth ? "smooth" : "auto" });
  };

  const arrow =
    "grid h-12 w-12 place-items-center rounded-full border border-black/20 transition-colors duration-300 enabled:hover:border-[#0d7a76] enabled:hover:bg-[#0d7a76] enabled:hover:text-white disabled:opacity-35";

  return (
    <>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
        <h2 className={h2}>{heading}</h2>
        <div className="flex items-center justify-between gap-8">
          <Link
            href="/portfolio"
            className="group/all inline-flex shrink-0 items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline"
          >
            View all projects
            <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5" />
          </Link>
          {!(ends.start && ends.end) && (
            <div className="flex gap-2.5">
              <button type="button" aria-label="Previous projects" disabled={ends.start} onClick={() => move(-1)} className={arrow}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next projects" disabled={ends.end} onClick={() => move(1)} className={arrow}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* The padding leaves room for the focus outline, which the scrolling row would cut off */}
      <ul
        ref={ref}
        data-no-reveal
        aria-label={heading}
        className="-mx-1.5 mt-10 flex snap-x snap-mandatory scroll-px-1.5 gap-5 overflow-x-auto px-1.5 py-1.5 [scrollbar-width:none] lg:mt-14 lg:gap-6"
      >
        {items.map((item) => (
          <li key={item.slug} className="w-[86%] shrink-0 snap-start sm:w-[calc((100%-20px)/2)] lg:w-[calc((100%-48px)/3)]">
            <Link
              href={`/portfolio/${item.slug}`}
              className="group flex h-full flex-col rounded-[22px] border border-black/10 bg-white p-7 transition-colors duration-300 hover:border-[#0d7a76] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a76] lg:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="pt-2 text-sm font-medium text-[#0d7a76]">{item.kind}</p>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 transition-colors group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-medium leading-snug transition-colors group-hover:text-[#0d7a76]">{item.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-black/70">{item.text}</p>
              <p className="mt-auto pt-6 text-sm text-black/60">{item.tags.join(", ")}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
