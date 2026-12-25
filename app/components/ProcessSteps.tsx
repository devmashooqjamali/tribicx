"use client";

import { useEffect, useRef, useState } from "react";

type Step = { title: string; text: string };

/** Time (ms) the line takes to reach the next step */
const STEP_MS = 700;

/**
 * Numbered process steps on a timeline. When the steps scroll into view the line
 * draws from one node to the next, each node and card lights up as the line reaches it,
 * and then a soft light keeps running along the line. The line runs across the top on
 * wide screens and down the left side on phones. It plays again each time the steps
 * come back into view from below.
 */
export default function ProcessSteps({ items }: { items: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setOn(true);
        // Reset only when the steps leave below the screen, so scrolling past them does not replay it
        else if (entry.boundingClientRect.top > (entry.rootBounds?.bottom ?? innerHeight)) setOn(false);
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ol
      ref={ref}
      data-on={on || undefined}
      className="process-steps mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4"
      style={{ "--step-ms": `${STEP_MS}ms` } as React.CSSProperties}
    >
      {items.map((step, i) => {
        const last = i === items.length - 1;
        return (
          <li key={step.title} className="relative pl-10 sm:pl-0 sm:pt-12" style={{ "--i": i } as React.CSSProperties}>
            {/* Line to the next step: down the left on phones, across the top from 640px */}
            {!last && (
              <span
                aria-hidden="true"
                className={`process-track absolute left-[7px] top-[46px] h-[calc(100%+1rem-16px)] w-[2px] overflow-hidden rounded-full bg-white/10 sm:left-4 sm:top-[7px] sm:h-[2px] sm:w-[calc(100%+1rem-16px)] ${
                  i % 2 === 1 ? "sm:max-lg:hidden" : ""
                }`}
              >
                <span className="process-fill absolute inset-0 rounded-full bg-gradient-to-b from-accent to-accent/60 sm:bg-gradient-to-r" />
                <span className="process-spark absolute rounded-full" />
              </span>
            )}

            {/* Node */}
            <span
              aria-hidden="true"
              className="process-node absolute left-0 top-[30px] h-4 w-4 rounded-full border-2 border-white/20 bg-[#061a1a] sm:top-0"
            />

            {/* Card */}
            <div className="process-card h-full rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition-[translate,border-color,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-accent/40 hover:bg-white/[0.06] hover:shadow-[0_24px_50px_-24px_rgba(61,250,252,0.35)] lg:p-8">
              <span className="process-number block text-[44px] font-semibold leading-none tracking-[-0.03em] tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 text-[22px] font-semibold tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-white/65">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
