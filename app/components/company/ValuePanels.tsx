"use client";

import { useState } from "react";
import { ease } from "../service/styles";
import { Photo } from "./parts";

export type Value = { name: string; title: string; text: string; photo: string; position?: string };

/** Photo panels side by side, stacked on phones. The chosen one opens and shows its text; pointing at a panel or pressing it opens it. */
export default function ValuePanels({ values }: { values: Value[] }) {
  const [current, setCurrent] = useState(0);

  return (
    <ul data-no-reveal className="flex flex-col gap-3 lg:h-[560px] lg:flex-row">
      {values.map((v, i) => {
        const open = i === current;
        return (
          <li
            key={v.name}
            onPointerEnter={(e) => e.pointerType === "mouse" && setCurrent(i)}
            className={`relative isolate min-w-0 overflow-hidden rounded-[24px] bg-[#041111] text-white transition-[flex-grow,height] duration-700 motion-reduce:transition-none lg:h-auto lg:basis-0 lg:rounded-[32px] ${ease} ${open ? "h-[400px] lg:grow-[5]" : "h-[76px] lg:grow"}`}
          >
            <Photo name={v.photo} sizes="(min-width: 1024px) 55vw, 100vw" className="absolute! inset-0 -z-10" imageClass={v.position} />
            <div aria-hidden="true" className={`absolute inset-0 -z-10 transition-colors duration-700 ${open ? "bg-[#041111]/20" : "bg-[#06302e]/75"}`} />
            <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t from-[#041111] via-[#041111]/60 to-transparent transition-opacity duration-700 ${open ? "" : "opacity-0"}`} />

            <button
              type="button"
              aria-expanded={open}
              aria-controls={`value-${i}`}
              onClick={() => setCurrent(i)}
              onFocus={() => setCurrent(i)}
              className="absolute inset-0 cursor-pointer rounded-[inherit] text-left outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-accent"
            >
              <span className={`absolute left-6 top-6 text-xl font-semibold leading-7 transition-opacity duration-300 lg:bottom-8 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:rotate-180 lg:text-2xl lg:[writing-mode:vertical-rl] ${open ? "lg:opacity-0" : "delay-200"}`}>
                {v.name}
              </span>
            </button>

            {/* A fixed width, so the lines do not change while the panel opens */}
            <div
              id={`value-${i}`}
              className={`pointer-events-none absolute bottom-0 left-0 w-full p-6 transition-[opacity,translate,visibility] duration-500 lg:w-[440px] lg:p-10 xl:w-[600px] ${open ? "delay-200" : "invisible translate-y-4 opacity-0 duration-150!"}`}
            >
              <p className="hidden text-lg font-medium text-accent lg:block">{v.name}</p>
              <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.025em] lg:mt-2 lg:text-[40px]">{v.title}</h3>
              <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-white/90 lg:text-lg">{v.text}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
