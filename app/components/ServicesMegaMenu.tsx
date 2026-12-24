"use client";

import Link from "next/link";
import { useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Boxes,
  Globe,
  Layers,
  Megaphone,
  PanelsTopLeft,
  PenTool,
  Server,
  Smartphone,
  Users,
  type LucideIcon,
} from "lucide-react";
import { serviceMenu } from "../lib/serviceMenu";

/*
  Desktop Services dropdown. Hovering or focusing a service on the left swaps
  the panel beside it: the service name, its sub-services as a ruled grid,
  and the stack it is built with along the bottom.
  It is rendered into <body> so heroes with overflow-hidden do not clip it;
  `top` is the page offset of the navbar's bottom edge.
*/

const icons: Record<string, LucideIcon> = {
  "Website Development": Globe,
  "Application Development": Smartphone,
  "SaaS Development": Layers,
  "CRM Solutions": Users,
  "ERP Systems": Boxes,
  "Internal Systems & AI Integration": Bot,
  "CMS Development": PanelsTopLeft,
  "Graphic Design & Brand Identity": PenTool,
  "DevOps Consulting": Server,
  "Social Media Marketing": Megaphone,
};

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
  const ServiceIcon = icons[service.title] ?? Globe;

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      id="services-menu"
      role="region"
      aria-label="Services"
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      style={{ top }}
      className={`absolute inset-x-0 z-50 hidden px-5 pt-3 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] xl:block xl:px-20 ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1.5 opacity-0"
      }`}
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-[350px_minmax(0,1fr)] overflow-hidden rounded-[20px] border border-[#1f4f4c] bg-[#041212] text-white shadow-[0_28px_70px_-14px_rgba(0,0,0,0.8),0_2px_8px_rgba(0,0,0,0.45)]">
        {/* Main services */}
        <nav aria-label="Service categories" className="flex flex-col gap-0.5 bg-gradient-to-b from-[#0c2b2a] to-[#071d1d] p-3">
          {serviceMenu.map((item, i) => {
            const on = i === active;
            const Icon = icons[item.title] ?? Globe;
            return (
              <Link
                key={item.title}
                href={item.href}
                onClick={onNavigate}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                aria-current={on ? "true" : undefined}
                className={`group/item flex items-center gap-3 rounded-xl px-3 py-2 text-[15px] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent/60 ${
                  on
                    ? "bg-gradient-to-r from-[#0d7a76] to-[#3aa9a6] font-medium text-white shadow-[0_8px_20px_-8px_rgba(13,122,118,0.9)]"
                    : "text-[#b4cfce] hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                <Icon
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`shrink-0 transition-colors duration-200 ${on ? "text-white" : "text-[#5f9c99] group-hover/item:text-accent"}`}
                />
                <span className="flex-1">{item.title}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className={`shrink-0 text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    on ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                  }`}
                />
              </Link>
            );
          })}
          <Link
            href="/services"
            onClick={onNavigate}
            className="mt-2 border-t border-[#1f4f4c]/70 px-3 pt-4 pb-1.5 text-sm font-medium text-white/70 underline decoration-white/20 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white/60"
          >
            View all services
          </Link>
        </nav>

        {/* Selected service */}
        <div className="relative flex flex-col bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,rgba(13,122,118,0.32),transparent_70%)]">
          <div key={service.title} className="mega-swap flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-6 px-10 pt-9">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3aa9a6] to-[#0d7a76] text-white shadow-[0_8px_22px_-8px_rgba(13,122,118,0.95),inset_0_1px_0_rgba(255,255,255,0.25)]">
                <ServiceIcon size={22} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="text-balance text-[28px] font-medium leading-tight tracking-[-0.02em]">{service.title}</h3>
            </div>
            <Link
              href={service.href}
              onClick={onNavigate}
              className="btn-gradient group/explore mt-2 inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-white"
            >
              Explore
              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover/explore:-translate-y-0.5 group-hover/explore:translate-x-0.5"
              />
            </Link>
          </div>

          <ul className="mx-10 mt-8 mb-8 grid grid-cols-2 border-t border-[#1f4f4c]">
            {service.subServices.map((sub, i) => (
              <li
                key={sub.name}
                className={`border-b border-[#1f4f4c] ${i % 2 === 0 ? "border-r pr-4" : "pl-4"}`}
              >
                <Link href={service.href} onClick={onNavigate} className="group/sub -mx-px block rounded-xl px-4 py-6 transition-colors duration-200 hover:bg-[#0d7a76]/15">
                  <span className="flex items-center justify-between gap-3 text-[17px] font-medium text-white transition-colors duration-200 group-hover/sub:text-accent">
                    {sub.name}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-white/25 transition-all duration-200 group-hover/sub:-translate-y-0.5 group-hover/sub:translate-x-0.5 group-hover/sub:text-accent"
                    />
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-[#a9c8c7]">{sub.text}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* Technology stack */}
          <div className="mt-auto flex items-baseline gap-5 border-t border-[#1f4f4c] bg-[#0d7a76]/[0.12] px-10 py-5">
            <span className="shrink-0 text-sm font-medium text-accent">Built with</span>
            <p className="text-sm leading-relaxed text-[#d6ecec]">
              {service.stack.map((tech, i) => (
                <span key={tech}>
                  {tech}
                  {i < service.stack.length - 1 && (
                    <span aria-hidden="true" className="mx-2 text-[#3aa9a6]/60">/</span>
                  )}
                </span>
              ))}
            </p>
          </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
