"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { h3 } from "../industries/parts";

export type Value = { name: string; title: string; text: string[] };

/** The names on the left, the chosen one explained on the right. On phones the names sit above it in a row you can swipe. */
export default function ValueTabs({ values, label }: { values: Value[]; label: string }) {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: KeyboardEvent) => {
    const last = values.length - 1;
    const next = {
      ArrowDown: current === last ? 0 : current + 1,
      ArrowRight: current === last ? 0 : current + 1,
      ArrowUp: current === 0 ? last : current - 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setCurrent(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="border-t border-black/15 lg:grid lg:grid-cols-[280px_1fr]">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 py-6 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:border-r lg:border-black/15 lg:py-10 lg:pl-0 lg:pr-8 [&::-webkit-scrollbar]:hidden"
      >
        {values.map((v, i) => (
          <button
            key={v.name}
            ref={(el) => void (tabs.current[i] = el)}
            type="button"
            role="tab"
            id={`value-tab-${i}`}
            aria-selected={i === current}
            aria-controls={`value-${i}`}
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
            className={`shrink-0 cursor-pointer rounded-xl px-5 py-3.5 text-left text-lg outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#0d7a76] ${
              i === current ? "bg-[#d6ebe8] font-semibold text-black" : "text-black/65 hover:bg-black/[0.04] hover:text-black"
            }`}
          >
            {v.name}
          </button>
        ))}
      </div>
      {/* All panels share one grid cell, so the section keeps its height when you switch */}
      <div className="grid pt-4 lg:py-12 lg:pl-16">
        {values.map((v, i) => (
          <div
            key={v.name}
            role="tabpanel"
            id={`value-${i}`}
            aria-labelledby={`value-tab-${i}`}
            className={`col-start-1 row-start-1 transition-[opacity,translate,visibility] duration-500 ${i === current ? "" : "invisible translate-y-2 opacity-0 duration-0!"}`}
          >
            <h3 className={`${h3} lg:text-[32px]!`}>{v.title}</h3>
            {v.text.map((t) => (
              <p key={t} className="mt-5 max-w-[58ch] text-lg leading-relaxed text-black/75">{t}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
