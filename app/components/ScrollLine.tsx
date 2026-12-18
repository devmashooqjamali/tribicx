"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/app/lib/gsap";

/** Vertical grey line that fills with teal from top to bottom as you scroll past it. */
export default function ScrollLine({ className = "" }: { className?: string }) {
  const track = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // With "reduce motion" on, the line simply stays full
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        fill.current,
        { yPercent: -100 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: track.current,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        },
      );
    });

    return () => mm.revert();
  });

  return (
    <div
      ref={track}
      aria-hidden="true"
      className={`overflow-hidden rounded-full bg-[#d9d9d9] ${className}`}
    >
      <div ref={fill} className="h-full rounded-full bg-gradient-to-b from-[#3aa9a6] to-[#0d7a76]" />
    </div>
  );
}
