"use client";

import { useRef, useState } from "react";
import { Check } from "lucide-react";

type Tab = { title: string; text: string; items: string[] };

/** A list of solutions on the left; the chosen one opens on the right. Arrow keys move between them. */
export default function SolutionTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className="grid gap-8 border-t border-black/12 pt-8 lg:grid-cols-[340px_1fr] lg:gap-0 lg:pt-0">
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="flex flex-wrap gap-2 lg:flex-col lg:border-r lg:border-black/12 lg:py-10 lg:pr-8">
        {tabs.map((t, i) => (
          <button
            key={t.title}
            ref={(el) => { buttons.current[i] = el; }}
            type="button"
            role="tab"
            id={`solution-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`solution-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`cursor-pointer rounded-full px-5 py-3 text-left text-base transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a76] lg:px-6 lg:py-4 lg:text-lg ${
              i === active ? "bg-[#d6ebe8] font-semibold text-black" : "bg-[#f4f8f8] text-black/75 hover:text-black lg:bg-transparent lg:hover:bg-[#f4f8f8]"
            }`}
          >
            {t.title}
          </button>
        ))}
      </div>
      {/* All panels share one cell, so the height does not jump when you switch */}
      <div className="grid lg:py-12 lg:pl-16">
        {tabs.map((t, i) => (
          <div
            key={t.title}
            role="tabpanel"
            id={`solution-panel-${i}`}
            aria-labelledby={`solution-tab-${i}`}
            className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${i === active ? "opacity-100" : "invisible opacity-0"}`}
          >
            <p className="max-w-[52ch] text-xl leading-relaxed text-black/80 lg:text-2xl lg:leading-normal">{t.text}</p>
            <ul className="mt-8 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:mt-10">
              {t.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#0d7a76] text-white"><Check size={14} strokeWidth={3} aria-hidden="true" /></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
