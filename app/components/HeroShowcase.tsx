"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

type ShowcaseItem = {
  src: string;
  alt: string;
  href: string;
  label: string;
  category: string;
  span?: string;
  objectPos?: string;
  imgClass?: string;
  tintClass?: string;
  veilClass?: string;
};

type ShowcaseSlide = {
  id: string;
  title: string;
  glow: string;
  items: ShowcaseItem[];
};

const slides: ShowcaseSlide[] = [
  {
    id: "pet-ai",
    title: "Pet AI Coach",
    glow: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(22, 46, 54, 0.62) 0%, rgba(10, 20, 26, 0.22) 55%, rgba(0, 0, 0, 0) 80%)",
    items: [
      {
        src: "/assets/img/portfolio/pet-ai.webp",
        alt: "Pet AI Coach mobile app displayed in a full project mockup",
        href: "/portfolio/pet-ai-coach",
        label: "Pet AI Coach",
        category: "AI Mobile App",
        span: "row-span-2",
        objectPos: "object-center",
        imgClass: "brightness-[0.98] contrast-[1.04] saturate-[0.72]",
        tintClass: "bg-[#0d4a52]/24 mix-blend-color",
      },
      {
        src: "/assets/img/hero/saas-dashboard.jpg",
        alt: "AI SaaS dashboard displayed on a desktop monitor",
        href: "/saas-product",
        label: "AI SaaS Platform",
        category: "Desktop Dashboard",
        objectPos: "object-center",
        imgClass: "brightness-[0.88] contrast-[1.08] saturate-[0.66]",
        tintClass: "bg-[#0d4a52]/38 mix-blend-color",
        veilClass: "bg-[#061318]/12",
      },
      {
        src: "/assets/img/portfolio/gorun-fitness.webp",
        alt: "GoRun Fitness mobile app interface",
        href: "/portfolio/gorun-fitness",
        label: "GoRun Fitness",
        category: "Mobile App",
        objectPos: "object-contain",
        imgClass: "bg-[#061318] p-2 brightness-[0.78] contrast-[1.12] saturate-[0.58]",
        tintClass: "bg-[#0d4a52]/38 mix-blend-color",
        veilClass: "bg-[#061318]/12",
      },
    ],
  },
  {
    id: "tradedge",
    title: "TradEdge FinTech",
    glow: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(16, 48, 50, 0.58) 0%, rgba(10, 22, 30, 0.24) 55%, rgba(0, 0, 0, 0) 80%)",
    items: [
      {
        src: "/assets/img/portfolio/tradedge.webp",
        alt: "TradEdge mobile trading performance app designed by Tribicx",
        href: "/portfolio/tradedge",
        label: "TradEdge FinTech",
        category: "Mobile App",
        span: "row-span-2",
        objectPos: "object-center",
        imgClass: "brightness-[0.94] contrast-[1.06] saturate-[0.78]",
        tintClass: "bg-[#0f4a50]/28 mix-blend-color",
      },
      {
        src: "/assets/img/portfolio/heiston.webp",
        alt: "Heiston LCD supplier website on desktop",
        href: "/portfolio/heiston",
        label: "Heiston",
        category: "Desktop Website",
        objectPos: "object-center",
        imgClass: "brightness-[0.84] contrast-[1.09] saturate-[0.68]",
        tintClass: "bg-[#0f4a50]/42 mix-blend-color",
        veilClass: "bg-[#061318]/14",
      },
      {
        src: "/assets/img/portfolio/gorun-fitness.webp",
        alt: "GoRun Fitness mobile app interface",
        href: "/portfolio/gorun-fitness",
        label: "GoRun Fitness",
        category: "Mobile App",
        objectPos: "object-contain",
        imgClass: "bg-[#061318] p-2 brightness-[0.76] contrast-[1.12] saturate-[0.60]",
        tintClass: "bg-[#0f4a50]/52 mix-blend-color",
        veilClass: "bg-[#061318]/20",
      },
    ],
  },
  {
    id: "sunraysia",
    title: "Sunraysia E-Commerce",
    glow: "radial-gradient(ellipse 75% 70% at 50% 50%, rgba(14, 48, 58, 0.58) 0%, rgba(10, 20, 26, 0.24) 55%, rgba(0, 0, 0, 0) 80%)",
    items: [
      {
        src: "/assets/img/portfolio/sunraysia.webp",
        alt: "Sunraysia Supplements e-commerce store displayed on laptop",
        href: "/portfolio/sunraysia-supplements",
        label: "Sunraysia Store",
        category: "E-Commerce",
        span: "row-span-2",
        objectPos: "object-center",
        imgClass: "brightness-[0.68] contrast-[1.10] saturate-[0.28]",
        tintClass: "bg-[#0f4e54]/85 mix-blend-color",
        veilClass: "bg-[#061217]/36",
      },
      {
        src: "/assets/img/portfolio/velin.webp",
        alt: "Velin e-commerce storefront",
        href: "/portfolio/velin",
        label: "Velin",
        category: "Desktop Store",
        objectPos: "object-center",
        imgClass: "brightness-[0.62] contrast-[1.12] saturate-[0.24]",
        tintClass: "bg-[#0f4e54]/88 mix-blend-color",
        veilClass: "bg-[#061217]/38",
      },
      {
        src: "/assets/img/portfolio/i-have-the-power.webp",
        alt: "I Have The Power responsive website",
        href: "/portfolio/i-have-the-power",
        label: "I Have The Power",
        category: "Responsive Website",
        objectPos: "object-center",
        imgClass: "brightness-[0.58] contrast-[1.14] saturate-[0.20]",
        tintClass: "bg-[#0f4e54]/92 mix-blend-color",
        veilClass: "bg-[#061217]/42",
      },
    ],
  },
];

const AUTO_PLAY_MS = 5500;
const SWIPE_THRESHOLD = 40;

type HeroShowcaseProps = {
  onSlideChange?: (active: number) => void;
};

export default function HeroShowcase({ onSlideChange }: HeroShowcaseProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const pointerStartX = useRef<number | null>(null);

  const count = slides.length;
  const next = () => setActive((prev) => (prev + 1) % count);
  const prev = () => setActive((prev) => (prev - 1 + count) % count);

  useEffect(() => {
    onSlideChange?.(active);
  }, [active, onSlideChange]);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, AUTO_PLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, count, active]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    if (delta < 0) next();
    else prev();
  };

  return (
    <div
      className="rise rise-2 relative"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured digital products showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      {/* Subtle ambient glow matching the active slide's mockups */}
      {slides.map((slide, idx) => (
        <div
          key={slide.id}
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-12 z-0 transition-opacity duration-700 motion-reduce:transition-none ${
            idx === active ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: slide.glow }}
        />
      ))}

      {/* Carousel viewport */}
      <div
        className="relative z-10 overflow-hidden rounded-2xl"
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
      >
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(-${active * 100}%)` }}
        >
          {slides.map((slide, slideIdx) => {
            const isActive = slideIdx === active;
            return (
              <div
                key={slide.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${slideIdx + 1} of ${count}: ${slide.title}`}
                aria-hidden={!isActive}
                className="grid h-[300px] w-full shrink-0 grid-cols-2 grid-rows-2 gap-3 sm:h-[380px] sm:gap-4 lg:h-[420px]"
              >
                {slide.items.map((item, itemIdx) => (
                  <Link
                    key={`${slide.id}-${itemIdx}`}
                    href={item.href}
                    tabIndex={isActive ? 0 : -1}
                    aria-label={`Explore ${item.label}`}
                    className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#070b0f] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-accent/45 ${item.span ?? ""}`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      preload={slideIdx === 0}
                      sizes="(min-width: 1024px) 27vw, 50vw"
                      className={`${item.objectPos ?? "object-cover"} ${item.imgClass ?? ""} transition-[transform,filter] duration-500 group-hover:scale-[1.04] group-hover:brightness-100 group-hover:saturate-100 group-hover:hue-rotate-0`}
                    />
                    {/* Studio color-harmonization overlays: fade away on hover to reveal original artwork */}
                    {item.tintClass && (
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0 ${item.tintClass}`}
                      />
                    )}
                    {item.veilClass && (
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 group-hover:opacity-0 ${item.veilClass}`}
                      />
                    )}
                    {/* Subtle unified edge vignette so every mockup shares the same studio black level */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(5,10,13,0.48)_100%)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-medium uppercase tracking-wider text-accent">
                          {item.category}
                        </p>
                        <p className="truncate text-sm font-medium text-white sm:text-[15px]">
                          {item.label}
                        </p>
                      </div>
                      <span className="ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white backdrop-blur-sm">
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel controls */}
      <div className="relative z-10 mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose showcase slide">
            {slides.map((slide, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                  onClick={() => setActive(idx)}
                  className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                    selected ? "w-7 bg-accent" : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-xs font-medium text-white/70 sm:text-[13px]">
            <span className="text-accent">{String(active + 1).padStart(2, "0")}</span>
            <span className="mx-1 text-white/35">/</span>
            <span>{String(count).padStart(2, "0")}</span>
            <span className="ml-2.5 hidden text-white/60 sm:inline">{slides[active].title}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white backdrop-blur-md transition-all duration-300 hover:border-accent/60 hover:bg-accent/15 hover:text-accent active:scale-95"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-accent/40 bg-[#0d7a76]/35 text-accent backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-[#0d7a76]/60 hover:text-white active:scale-95"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
