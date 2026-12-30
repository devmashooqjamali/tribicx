"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import HeroDevices from "./HeroDevices";

type ShowcaseSlide = {
  id: string;
  title: string;
  description: string;
};

/* Each slide swaps the screens on all three devices to one kind of product we build */
const slides: ShowcaseSlide[] = [
  {
    id: "ai",
    title: "AI Agents & Chatbots",
    description:
      "An AI agent console on laptop, a customer support chatbot on tablet and a voice assistant on phone.",
  },
  {
    id: "software",
    title: "Custom Software",
    description:
      "An inventory management system for the team, and a billing and invoicing app for clients, kept in sync.",
  },
  {
    id: "marketing",
    title: "Mobile Apps",
    description:
      "A social media ad on phone, surrounded by paid campaign, Google ranking, email and website traffic results.",
  },
];

const AUTO_PLAY_MS = 2000;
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
      aria-label="Products we design and build"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      {/* Soft teal light behind the device set */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-12 z-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 62% at 52% 46%, rgba(22, 120, 116, 0.30) 0%, rgba(10, 40, 42, 0.16) 52%, rgba(0, 0, 0, 0) 78%)",
        }}
      />

      <div
        className="relative z-10 touch-pan-y"
        role="group"
        aria-roledescription="slide"
        aria-label={`${active + 1} of ${count}: ${slides[active].title}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
      >
        <p className="sr-only" aria-live="polite">
          {slides[active].description}
        </p>
        <HeroDevices active={active} />
      </div>

      {/* Carousel controls */}
      <div className="relative z-10 mt-5 flex items-center justify-between gap-4">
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
                  className={`relative h-1.5 cursor-pointer rounded-full transition-all after:absolute after:-inset-x-[3px] after:-inset-y-3 after:content-[''] duration-300 ${
                    selected ? "w-7 bg-accent" : "w-1.5 bg-white/25 hover:bg-white/50"
                  }`}
                />
              );
            })}
          </div>
          <span className="text-xs font-medium text-white/70 sm:text-[13px]">
            <span className="tabular-nums text-accent">{String(active + 1).padStart(2, "0")}</span>
            <span className="mx-1 text-white/35">/</span>
            <span className="tabular-nums">{String(count).padStart(2, "0")}</span>
            <span className="ml-2.5 hidden text-white/60 sm:inline">{slides[active].title}</span>
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-all duration-300 hover:border-accent/60 hover:bg-accent/15 hover:text-accent active:scale-95"
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-accent/40 bg-[#0d7a76]/35 text-accent transition-all duration-300 hover:border-accent hover:bg-[#0d7a76]/60 hover:text-white active:scale-95"
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
