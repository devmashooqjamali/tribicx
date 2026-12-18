"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import ButtonArrow from "./ButtonArrow";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "SaaS product", href: "/saas-product" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact Us", href: "/contact" },
];

// "SaaS product" also stays active on the pages below it, like /saas-product/product-1
const isActive = (href: string, pathname: string) =>
  href === pathname || (href !== "/" && pathname.startsWith(`${href}/`));

const themes = {
  dark: "bg-black text-white",
  light: "bg-white text-black",
  // For placing over a hero photo
  transparent: "text-white",
};

export default function Navbar({ theme = "dark" }: { theme?: keyof typeof themes }) {
  const pathname = usePathname();
  const light = theme === "light";
  const [open, setOpen] = useState(false);

  return (
    <header className={themes[theme]}>
      <nav className="container-x flex items-center justify-between py-7 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Tribicx home" className="justify-self-start">
          <Image
            src="/assets/img/logo.png"
            alt="Tribicx"
            width={177}
            height={42}
            preload
            // The logo file is made for dark backgrounds; this turns its white letters black.
            className={`h-auto w-36 lg:w-44 ${light ? "[filter:invert(1)_hue-rotate(180deg)_brightness(0.65)]" : ""}`}
          />
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 rounded-full border border-current/80 h-[72px] px-7 xl:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                aria-current={isActive(link.href, pathname) ? "page" : undefined}
                className={`nav-link text-base hover:opacity-100 ${
                  isActive(link.href, pathname) ? "font-semibold" : "opacity-85"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="/schedule-meeting"
          className="btn-gradient hidden h-[52px] items-center gap-2.5 justify-self-end rounded-lg px-8 font-medium text-white xl:inline-flex"
        >
          Schedule a Meeting <ButtonArrow />
        </Link>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="-m-2 p-2 xl:hidden"
        >
          {open ? <X size={28} aria-hidden="true" /> : <Menu size={28} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-current/10 container-x pb-6 xl:hidden">
          <ul className="flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="opacity-85 hover:opacity-100"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/schedule-meeting"
            onClick={() => setOpen(false)}
            className="btn-gradient inline-flex h-[52px] items-center gap-2.5 rounded-lg px-8 font-medium text-white"
          >
            Schedule a Meeting <ButtonArrow />
          </Link>
        </div>
      )}
    </header>
  );
}
