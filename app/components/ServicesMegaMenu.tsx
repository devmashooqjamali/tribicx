"use client";

import Link from "next/link";
import { useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { serviceMenu } from "../lib/serviceMenu";

/*
  Desktop Services dropdown. Hovering or focusing a service on the left swaps
  the sub-services and technology stack beside it, without leaving the page.
  It is rendered into <body> so heroes with overflow-hidden do not clip it;
  `top` is the page offset of the navbar's bottom edge.
*/

type Props = {
  open: boolean;
  top: number;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onNavigate: () => void;
};

export default function ServicesMegaMenu({ open, top, onPointerEnter, onPointerLeave, onNavigate }: Props) {
  const [active, setActive] = useState(0);
  const service = serviceMenu[active];

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      id="services-menu"
      role="region"
      aria-label="Services"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      style={{ top }}
      className={`absolute inset-x-0 z-50 hidden px-5 pt-2 transition-[opacity,transform] duration-300 ease-out xl:block xl:px-20 ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
      }`}
    >
      <div className="mx-auto grid max-w-[1320px] grid-cols-[300px_minmax(0,1fr)_280px] overflow-hidden rounded-2xl border border-white/10 bg-[#061717] text-white shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
        {/* Main services */}
        <div className="flex flex-col border-r border-white/10 py-5">
          <ul>
            {serviceMenu.map((item, i) => {
              const on = i === active;
              return (
                <li key={item.title}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className={`relative flex items-baseline gap-3 px-6 py-[7px] text-[15px] transition-colors duration-200 ${
                      on ? "text-white" : "text-white/55 hover:text-white/85"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute inset-y-1 left-0 w-[3px] rounded-r-full bg-accent transition-opacity duration-200 ${
                        on ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className={`w-5 text-xs tabular-nums ${on ? "text-accent" : "text-white/30"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/services"
            onClick={onNavigate}
            className="mx-6 mt-auto inline-flex items-center gap-2 pt-5 text-sm font-medium text-white/80 underline decoration-white/25 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white/70"
          >
            All services
          </Link>
        </div>

        {/* Sub-services */}
        <div key={service.title} className="mega-swap flex flex-col p-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">{service.title}</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-7">
            {service.subServices.map((sub) => (
              <li key={sub.name}>
                <Link href={service.href} onClick={onNavigate} className="group/sub block">
                  <span className="inline-flex items-center gap-1.5 text-base font-medium text-white transition-colors group-hover/sub:text-accent">
                    {sub.name}
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="opacity-0 transition-all duration-200 group-hover/sub:-translate-y-0.5 group-hover/sub:opacity-100"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-white/55">{sub.text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={service.href}
            onClick={onNavigate}
            className="group/explore mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-medium text-accent"
          >
            Explore {service.title}
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover/explore:translate-x-1" />
          </Link>
        </div>

        {/* Technology stack */}
        <div key={`${service.title}-stack`} className="mega-swap border-l border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/45">Technology stack</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {service.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[13px] text-white/80"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body,
  );
}
