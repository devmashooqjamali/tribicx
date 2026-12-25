"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import ServiceIcon from "./ServiceIcon";
import { serviceMenu, subServiceHref } from "../lib/serviceMenu";

// Listed from the last service to the first: design and marketing on top, web and mobile at the bottom
const services = [...serviceMenu].reverse();

/** How long the pointer must rest on a service before it opens, so passing over others on the way to the panel does not switch it */
const HOVER_DELAY = 140;

/*
  Desktop Services dropdown. Clicking, focusing or resting the pointer on a service
  on the left swaps the panel beside it: the service name, its sub-services as a ruled grid,
  and the stack it is built with along the bottom.
  Over dark heroes it is frosted glass, like the navbar pill; on pages with
  the light navbar it is a plain white sheet.
  It is rendered into <body> so heroes with overflow-hidden do not clip it;
  `top` is the page offset of the navbar's bottom edge.
*/

type Props = {
  open: boolean;
  top: number;
  /** "light" matches the white navbar; anything else is the glass version */
  theme?: "light" | "dark";
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onNavigate: () => void;
  /** Called on a click anywhere outside the menu and the Services link */
  onOutsideClick: (target: Node) => void;
};

const palettes = {
  dark: {
    panel:
      "border-white/15 bg-[#0a1c1c]/60 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] backdrop-blur-2xl backdrop-saturate-150",
    rule: "border-white/10",
    itemOn: "bg-white/[0.09] text-white",
    itemOff: "text-white/65 hover:bg-white/[0.05] hover:text-white",
    iconOn: "text-accent",
    iconOff: "text-white/40",
    muted: "text-white/60",
    faint: "text-white/30",
    link: "text-white/75 decoration-white/25 hover:text-white hover:decoration-white/70",
    accent: "text-accent",
    subHover: "hover:bg-white/[0.05]",
  },
  light: {
    panel: "border-black/10 bg-white text-[#0b1a1a] shadow-[0_24px_60px_-24px_rgba(6,26,26,0.35)]",
    rule: "border-black/10",
    itemOn: "bg-[#eef5f5] text-[#0b1a1a]",
    itemOff: "text-black/60 hover:bg-black/[0.03] hover:text-black",
    iconOn: "text-[#0d7a76]",
    iconOff: "text-black/35",
    muted: "text-black/55",
    faint: "text-black/25",
    link: "text-black/70 decoration-black/20 hover:text-black hover:decoration-black/60",
    accent: "text-[#0d7a76]",
    subHover: "hover:bg-[#f4f8f8]",
  },
};

export default function ServicesMegaMenu({ open, top, theme = "dark", onPointerEnter, onPointerLeave, onNavigate, onOutsideClick }: Props) {
  const [active, setActive] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | null>(null);

  const cancelHover = () => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  };
  const hoverService = (i: number) => {
    cancelHover();
    hoverTimer.current = window.setTimeout(() => setActive(i), HOVER_DELAY);
  };

  // Close on a click outside the panel
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target)) onOutsideClick(target);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, onOutsideClick]);

  useEffect(() => cancelHover, []);
  const service = services[active];
  const c = palettes[theme === "light" ? "light" : "dark"];

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      id="services-menu"
      role="region"
      aria-label="Services"
      style={{ top }}
      className={`pointer-events-none absolute inset-x-0 z-50 hidden px-5 pt-3 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] xl:block xl:px-20 ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
      }`}
    >
      {/* Only the panel itself counts as "in the menu": the space beside it does not keep it open */}
      <div
        ref={panelRef}
        onPointerEnter={onPointerEnter}
        onPointerLeave={() => {
          cancelHover();
          onPointerLeave();
        }}
        className={`mx-auto grid max-w-[1240px] ${open ? "pointer-events-auto" : ""} grid-cols-[320px_minmax(0,1fr)] overflow-hidden rounded-[22px] border ${c.panel}`}>
        {/* Main services */}
        <nav aria-label="Service categories" className={`flex flex-col gap-0.5 border-r p-3 ${c.rule}`}>
          {services.map((item, i) => {
            const on = i === active;
            return (
              <Link
                key={item.title}
                href={item.href}
                // A click opens the service in the panel; Ctrl or Cmd click still opens its page in a new tab
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  cancelHover();
                  setActive(i);
                }}
                onPointerEnter={() => hoverService(i)}
                onPointerLeave={cancelHover}
                onFocus={() => setActive(i)}
                aria-current={on ? "true" : undefined}
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-[15px] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent/60 ${
                  on ? `font-medium ${c.itemOn}` : c.itemOff
                }`}
              >
                <ServiceIcon
                  name={item.title}
                  size={18}
                  strokeWidth={1.75}
                  className={`shrink-0 transition-colors duration-200 ${on ? c.iconOn : c.iconOff}`}
                />
                <span className="flex-1">{item.title}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className={`shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${c.accent} ${
                    on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
          <Link
            href="/services"
            onClick={onNavigate}
            className={`mt-2 border-t px-3 pt-4 pb-1.5 text-sm font-medium underline underline-offset-[6px] transition-colors ${c.rule} ${c.link}`}
          >
            View all services
          </Link>
        </nav>

        {/* Selected service */}
        <div key={service.title} className="mega-swap flex flex-col">
          <div className="flex items-end justify-between gap-6 px-10 pt-9">
            <div>
              <ServiceIcon name={service.title} size={26} strokeWidth={1.5} className={c.accent} />
              <h3 className="mt-3 text-balance text-[30px] font-medium leading-tight tracking-[-0.02em]">{service.title}</h3>
            </div>
            <Link
              href={service.href}
              onClick={onNavigate}
              className={`group/explore mb-1.5 inline-flex shrink-0 items-center gap-1.5 text-sm font-medium underline underline-offset-[6px] transition-colors ${c.link}`}
            >
              Explore {service.title}
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/explore:-translate-y-0.5 group-hover/explore:translate-x-0.5"
              />
            </Link>
          </div>

          <ul className={`mx-10 mt-7 mb-8 grid grid-cols-2 border-t ${c.rule}`}>
            {service.subServices.map((sub, i) => (
              <li key={sub.name} className={`border-b ${c.rule} ${i % 2 === 0 ? "border-r pr-3" : "pl-3"}`}>
                <Link
                  href={subServiceHref(service, sub.name)}
                  onClick={onNavigate}
                  className={`group/sub block rounded-xl px-4 py-5 transition-colors duration-200 ${c.subHover}`}
                >
                  <span className="flex items-center justify-between gap-3 text-[16px] font-medium">
                    {sub.name}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className={`shrink-0 transition-all duration-200 group-hover/sub:-translate-y-0.5 group-hover/sub:translate-x-0.5 ${c.faint} group-hover/sub:opacity-100`}
                    />
                  </span>
                  <span className={`mt-1 block text-sm leading-relaxed ${c.muted}`}>{sub.text}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Technology stack */}
          <p className={`mt-auto border-t px-10 py-5 text-sm leading-relaxed ${c.rule} ${c.muted}`}>
            <span className="mr-3 font-medium">Built with</span>
            {service.stack.join(", ")}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
