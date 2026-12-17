"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "SaaS product", href: "#saas" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-black">
      <nav className="container-x flex items-center justify-between py-7">
        <Link href="/" aria-label="Tribicx home">
          <Image
            src="/assets/img/logo.png"
            alt="Tribicx"
            width={177}
            height={42}
            preload
            className="h-auto w-36 lg:w-44"
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 rounded-full border border-white/80 px-7 py-5 lg:flex">
          {navLinks.map((link, i) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`text-base transition-colors hover:text-white ${
                  i === 0 ? "font-semibold text-white" : "text-white/85"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className="btn-gradient hidden items-center gap-3 rounded-md px-8 py-4 font-medium text-white lg:inline-flex"
        >
          Schedule a Meeting <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="text-white lg:hidden"
        >
          {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-white/10 px-6 pb-6 lg:hidden">
          <ul className="flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-white/85 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-gradient inline-flex items-center gap-3 rounded-md px-6 py-3 font-medium text-white"
          >
            Schedule a Meeting <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
