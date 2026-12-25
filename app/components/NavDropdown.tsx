"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import type { NavMenu } from "../lib/navMenus";

/*
  Desktop dropdown for a navbar link (Industries, Company): a white sheet with a
  grid of links, each with an icon, a title and one line of text.
  Like the services menu it is rendered into <body> so heroes with overflow-hidden
  do not clip it; `top` is the page offset of the navbar's bottom edge.
  Only the sheet itself keeps it open: leaving it, or clicking outside it, closes it.
*/

type Props = {
  menu: NavMenu;
  open: boolean;
  top: number;
  onPointerEnter: () => void;
  onPointerLeave: () => void;
  onNavigate: () => void;
  /** Called on a click anywhere outside the sheet */
  onOutsideClick: (target: Node) => void;
};

export default function NavDropdown({ menu, open, top, onPointerEnter, onPointerLeave, onNavigate, onOutsideClick }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!panelRef.current?.contains(target)) onOutsideClick(target);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, onOutsideClick]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      id={`${menu.id}-menu`}
      role="region"
      aria-label={menu.label}
      style={{ top }}
      className={`pointer-events-none absolute inset-x-0 z-50 hidden px-5 pt-3 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] xl:block xl:px-20 ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
      }`}
    >
      <div
        ref={panelRef}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        className={`mx-auto max-w-[1240px] overflow-hidden rounded-[22px] border border-black/10 bg-white text-[#0b1a1a] shadow-[0_24px_60px_-24px_rgba(6,26,26,0.35)] ${
          open ? "pointer-events-auto" : ""
        }`}
      >
        <ul className="grid grid-cols-3 gap-1 p-4">
          {menu.items.map((item, i) => (
            <li
              key={item.title}
              // Each link slides in a little after the one before it
              style={{ transitionDelay: open ? `${60 + i * 25}ms` : "0ms" }}
              className={`transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"}`}
            >
              <Link
                href={item.href}
                onClick={onNavigate}
                className="group flex h-full items-start gap-4 rounded-2xl p-4 outline-none transition-colors duration-200 hover:bg-[#f2f7f7] focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#eef5f5] text-[#0d7a76] transition-[background-color,color,scale] duration-300 group-hover:scale-105 group-hover:bg-[#0d7a76] group-hover:text-white">
                  <item.icon size={20} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0 pt-0.5">
                  <span className="flex items-center gap-1.5 text-[16px] font-medium">
                    {item.title}
                    <ArrowRight
                      size={14}
                      aria-hidden="true"
                      className="-translate-x-1.5 text-[#0d7a76] opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-black/55">{item.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between border-t border-black/10 px-8 py-4">
          <p className="text-sm text-black/55">
            {menu.id === "industries" ? "Don't see your industry? We likely work with it too." : "Want to work with us?"}
          </p>
          <Link
            href={menu.footer.href}
            onClick={onNavigate}
            className="text-sm font-medium text-black/70 underline decoration-black/20 underline-offset-[6px] transition-colors hover:text-black hover:decoration-black/60"
          >
            {menu.footer.label}
          </Link>
        </div>
      </div>
    </div>,
    document.body,
  );
}
