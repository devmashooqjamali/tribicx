"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/app/lib/gsap";
import { categories, projectsIn, projects, type Category, type Project } from "../lib/projects";

/*
  Project grid with filters, used on the home page (first few projects and a
  "View all" button) and on /portfolio (every project).
  Rows alternate between two wide-and-narrow cards and three equal cards, so the
  grid reads as a curated selection rather than a wall of thumbnails.
  The one motion moment: each card's picture wipes up from the bottom while the
  picture settles from a slight zoom, card after card. It plays when the grid
  scrolls into view and again every time the filter changes.
*/

const ROWS: number[][] = [
  [7, 5],
  [4, 4, 4],
  [5, 7],
  [4, 4, 4],
];

/* Column span (out of 12, desktop) and row size for every card */
function layout(count: number) {
  const cells: { span: number; inRow: number }[] = [];
  let r = 0;
  while (cells.length < count) {
    const left = count - cells.length;
    let row = ROWS[r % ROWS.length];
    // A short last row gets its own split instead of leaving holes
    if (left < row.length) row = left === 1 ? [12] : [7, 5];
    row.forEach((span) => cells.push({ span, inRow: row.length }));
    r++;
  }
  return cells;
}

const SPAN: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

type Props = {
  /** Show only this many projects per filter, with a link to all of them */
  limit?: number;
  as?: "h1" | "h2";
  eyebrow: React.ReactNode;
  title: React.ReactNode;
  intro: string;
  /** Page-load animation classes for the heading block (used on /portfolio) */
  rise?: boolean;
};

export default function ProjectsShowcase({ limit, as: Heading = "h2", eyebrow, title, intro, rise = false }: Props) {
  // `selected` moves the filter indicator at once; `active` swaps the cards after they leave
  const [selected, setSelected] = useState<Category>("All Projects");
  const [active, setActive] = useState<Category>("All Projects");
  const gridRef = useRef<HTMLDivElement>(null);
  const firstRun = useRef(true);

  const matching = projectsIn(active);
  const visible = limit ? matching.slice(0, limit) : matching;
  const cells = layout(visible.length);

  // Reveal the cards: on first scroll into view, then on every filter change
  useGSAP(
    () => {
      const grid = gridRef.current;
      if (!grid) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-card]", grid);
        const media = cards.map((c) => c.querySelector("[data-media]"));
        const pics = cards.map((c) => c.querySelector("[data-pic]"));
        const text = cards.map((c) => c.querySelector("[data-text]"));

        const tl = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        tl.fromTo(
          media,
          { clipPath: "inset(100% 0% 0% 0% round 22px)" },
          { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.2, stagger: 0.09, clearProps: "clipPath" },
        )
          .fromTo(pics, { scale: 1.16 }, { scale: 1, duration: 1.6, stagger: 0.09, clearProps: "transform" }, 0)
          .fromTo(
            text,
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.09, clearProps: "opacity,visibility,transform" },
            0.25,
          );
        gsap.set(cards, { autoAlpha: 1, y: 0 });

        if (firstRun.current) {
          firstRun.current = false;
          ScrollTrigger.create({ trigger: grid, start: "top 85%", once: true, onEnter: () => tl.play() });
        } else {
          tl.play();
        }
      });
      return () => mm.revert();
    },
    { dependencies: [active], scope: gridRef, revertOnUpdate: true },
  );

  const choose = (category: Category) => {
    if (category === selected) return;
    setSelected(category);
    const cards = gridRef.current?.querySelectorAll("[data-card]");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!cards?.length || calm) {
      setActive(category);
      return;
    }
    gsap.to(cards, {
      autoAlpha: 0,
      y: 14,
      duration: 0.28,
      ease: "power2.in",
      stagger: 0.03,
      overwrite: true,
      onComplete: () => setActive(category),
    });
  };

  return (
    <section id="portfolio" className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        {/* Heading, with a link to every project beside it on wider screens */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="max-w-[640px]">
            <p className={`text-lg text-[#0d7a76] md:text-2xl ${rise ? "rise rise-down" : ""}`}>{eyebrow}</p>
            <Heading
              className={`mt-4 text-balance text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl ${rise ? "rise rise-1" : ""}`}
            >
              {title}
            </Heading>
            <p className={`mt-5 max-w-[58ch] text-base leading-relaxed text-black/70 ${rise ? "rise rise-2" : ""}`}>
              {intro}
            </p>
          </div>
          {limit && (
            <Link
              href="/portfolio"
              className="group/all hidden shrink-0 items-center gap-2 text-base font-medium text-[#0d7a76] underline-offset-[6px] hover:underline md:inline-flex"
            >
              All {projects.length} projects
              <ArrowRight size={18} aria-hidden="true" className={`transition-transform duration-300 ${EASE} group-hover/all:translate-x-1`} />
            </Link>
          )}
        </div>

        <Filters selected={selected} onChange={choose} />
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {matching.length} {active === "All Projects" ? "" : active} projects
        </p>

        <div ref={gridRef} data-no-reveal className="mt-10 grid grid-cols-1 gap-x-5 gap-y-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
          {visible.map((project, i) => (
            <ProjectTile key={project.slug} project={project} span={cells[i].span} inRow={cells[i].inRow} priority={i < 2} />
          ))}
        </div>

        {limit && (
          <div className="mt-14 flex justify-center">
            <Link
              href="/portfolio"
              className="btn-gradient inline-flex items-center gap-2.5 rounded-lg px-8 py-3.5 text-base font-semibold text-white"
            >
              View all projects
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* Filter buttons on one track, with a dark pill that slides to the chosen one */
function Filters({ selected, onChange }: { selected: Category; onChange: (c: Category) => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    if (!track || !pill) return;
    const place = () => {
      const btn = track.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (!btn) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
      pill.style.opacity = "1";
    };
    place();
    // Fonts loading or a resize change the button widths
    const ro = new ResizeObserver(place);
    ro.observe(track);
    return () => ro.disconnect();
  }, [selected]);

  return (
    <div className="-mx-5 mt-10 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
      <div
        ref={trackRef}
        role="group"
        aria-label="Filter projects"
        className="relative inline-flex gap-1 rounded-full bg-[#eef3f3] p-1.5"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          className={`absolute bottom-1.5 left-0 top-1.5 rounded-full bg-[#061a1a] opacity-0 shadow-[0_6px_16px_-6px_rgba(6,26,26,0.6)] transition-[transform,width] duration-500 ${EASE}`}
        />
        {categories.map((cat) => {
          const on = cat === selected;
          return (
            <button
              key={cat}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(cat)}
              className={`relative z-10 flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-[15px] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a76] md:px-5 ${
                on ? "text-white" : "text-black/65 hover:text-black"
              }`}
            >
              {cat}
              <span className={`text-xs tabular-nums ${on ? "text-[#3dfafc]" : "text-black/40"}`}>
                {projectsIn(cat).length}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ProjectTile({ project, span, inRow, priority }: { project: Project; span: number; inRow: number; priority: boolean }) {
  const { title, kind, headline, tags, image, fit = "cover", stage = "#0b2326" } = project;
  const tall = inRow < 3;
  const sizes = span >= 7 ? "(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw" : "(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw";

  return (
    <article data-card className={`group ${SPAN[span]}`}>
      <Link
        href={`/portfolio/${project.slug}`}
        className="block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
      >
        <div
          data-media
          className={`relative overflow-hidden rounded-[22px] ${tall ? "h-[260px] sm:h-[340px] lg:h-[440px]" : "h-[260px] sm:h-[340px] lg:h-[330px]"}`}
          style={{ backgroundColor: stage }}
        >
          <div data-pic className="absolute inset-0">
            {fit === "cover" && (
              <Image
                src={image}
                alt={`${title} project`}
                fill
                sizes={sizes}
                priority={priority}
                className={`object-cover transition-transform duration-[900ms] ${EASE} group-hover:scale-[1.04]`}
              />
            )}
            {fit === "contain" && (
              <div className={`absolute inset-[7%] transition-transform duration-[900ms] ${EASE} group-hover:-translate-y-1.5 group-hover:scale-[1.03]`}>
                <Image src={image} alt={`${title} project`} fill sizes={sizes} priority={priority} className="object-contain" />
              </div>
            )}
            {fit === "browser" && (
              <>
                <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_110%,rgba(61,250,252,0.22),transparent_60%)]" />
                <div
                  className={`absolute inset-x-[8%] -bottom-[3%] top-[11%] overflow-hidden rounded-t-[14px] bg-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-[900ms] ${EASE} group-hover:-translate-y-2`}
                >
                  <div aria-hidden="true" className="flex h-7 items-center gap-1.5 bg-[#e8edf1] px-3.5">
                    <span className="h-2 w-2 rounded-full bg-[#ff6b6b]" />
                    <span className="h-2 w-2 rounded-full bg-[#f2c879]" />
                    <span className="h-2 w-2 rounded-full bg-[#4ade80]" />
                  </div>
                  <div className="relative h-[calc(100%-28px)]">
                    <Image src={image} alt={`${title} project`} fill sizes={sizes} priority={priority} className="object-cover object-top" />
                  </div>
                </div>
              </>
            )}
          </div>
          <span className="absolute left-4 top-4 rounded-full border border-black/5 bg-white px-3 py-1.5 text-xs font-semibold text-black shadow-[0_4px_14px_-6px_rgba(0,0,0,0.35)]">
            {kind}
          </span>
        </div>

        <div data-text className="mt-5 flex items-start justify-between gap-5">
          <div className="min-w-0">
            <h3 className="text-xl font-medium leading-snug lg:text-[26px]">{title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed text-black/65">{headline}</p>
            <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#0d7a76]">
              {tags.map((tag, i) => (
                <li key={tag} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-current opacity-50" />}
                  {tag}
                </li>
              ))}
            </ul>
          </div>
          <span
            aria-hidden="true"
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full border border-black/15 transition-colors duration-300 group-hover:border-[#061a1a] group-hover:bg-[#061a1a] group-hover:text-[#3dfafc]`}
          >
            <ArrowUpRight size={20} className={`transition-transform duration-500 ${EASE} group-hover:rotate-45`} />
          </span>
        </div>
      </Link>
    </article>
  );
}
