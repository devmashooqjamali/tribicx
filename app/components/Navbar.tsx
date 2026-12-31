"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import ButtonArrow from "./ButtonArrow";
import NavDropdown from "./NavDropdown";
import ServicesMegaMenu from "./ServicesMegaMenu";
import { companyMenu, industriesMenu } from "../lib/navMenus";

type MenuId = "services" | "industries" | "company";

/** `menu` opens a dropdown on desktop; `also` lists other paths the link counts as active on */
const navLinks: { label: string; href: string; menu?: MenuId; also?: string[] }[] = [
  { label: "Services", href: "/services", menu: "services" },
  { label: "Work", href: "/portfolio" },
  { label: "Industries", href: industriesMenu.href, menu: "industries", also: ["/industries"] },
  { label: "Company", href: companyMenu.href, menu: "company", also: ["/company", "/process", "/saas-product"] },
  { label: "Contact", href: "/contact" },
];

const dropdowns = { industries: industriesMenu, company: companyMenu };

const noop = () => () => {};

// A link also stays active on the pages below it, like /saas-product/product-1
const under = (href: string, pathname: string) => href === pathname || (href !== "/" && pathname.startsWith(`${href}/`));
const isActive = (link: (typeof navLinks)[number], pathname: string) =>
  [link.href, ...(link.also ?? [])].some((href) => under(href, pathname));

const themes = {
  dark: "bg-black text-white",
  light: "bg-white text-black",
  // For placing over a hero gradient or photo
  transparent: "text-white",
};

export default function Navbar({ theme = "dark" }: { theme?: keyof typeof themes }) {
  const pathname = usePathname();
  const light = theme === "light";
  const [open, setOpen] = useState(false);

  // Desktop dropdowns (Services, Industries, Company): one opens on hover or focus, closes after a short grace period
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);
  // true only in the browser, so the menus (portalled into <body>) are not rendered on the server
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [menuTop, setMenuTop] = useState(0);
  const menuOpen = menu !== null;

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const openMenu = (id: MenuId) => {
    cancelClose();
    const nav = navRef.current;
    if (nav) setMenuTop(nav.getBoundingClientRect().bottom + window.scrollY);
    setMenu(id);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setMenu(null), 160);
  };

  const closeMenu = useCallback(() => {
    cancelClose();
    setMenu(null);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", closeMenu);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", closeMenu);
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => closeMenu, [pathname, closeMenu]);

  // A click outside the open menu closes it, except on its own navbar link
  const menuItems = useRef<Partial<Record<MenuId, HTMLLIElement | null>>>({});
  const onOutsideClick = useCallback(
    (target: Node) => {
      const own = menu ? menuItems.current[menu] : null;
      if (!own?.contains(target)) closeMenu();
    },
    [menu, closeMenu],
  );

  return (
    <header className={themes[theme]}>
      <nav ref={navRef} className="container-x flex items-center justify-between py-4 lg:py-5 xl:grid xl:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label="Tribicx home" className="justify-self-start">
          <Image
            src="/assets/img/logo.png"
            alt="Tribicx"
            width={177}
            height={42}
            preload
            // The logo file is made for dark backgrounds; this turns its white letters black.
            className={`h-auto w-32 lg:w-[148px] ${light ? "[filter:invert(1)_hue-rotate(180deg)_brightness(0.65)]" : ""}`}
          />
        </Link>

        {/* Desktop links */}
        <ul
          className={`hidden items-center gap-1 rounded-full border p-1.5 xl:flex ${
            light
              ? "border-black/12 bg-black/[0.03]"
              : "border-white/15 bg-white/[0.05] backdrop-blur-md"
          }`}
        >
          {navLinks.map((link) => {
            const active = isActive(link, pathname);
            const id = link.menu;
            return (
              <li
                key={link.label}
                ref={id ? (el) => void (menuItems.current[id] = el) : undefined}
                onPointerEnter={id ? () => openMenu(id) : undefined}
                onPointerLeave={id ? scheduleClose : undefined}
              >
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  aria-expanded={id ? menu === id : undefined}
                  aria-controls={id ? `${id}-menu` : undefined}
                  onFocus={id ? () => openMenu(id) : undefined}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm transition-colors ${
                    active
                      ? light
                        ? "bg-black font-medium text-white"
                        : "bg-white/15 font-medium text-white"
                      : light
                        ? "text-black/75 hover:bg-black/[0.05] hover:text-black"
                        : "text-white/80 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  {link.label}
                  {id && (
                    <ChevronDown
                      size={14}
                      aria-hidden="true"
                      className={`transition-transform duration-300 ${menu === id ? "rotate-180" : ""}`}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <Link
          href="/schedule-meeting"
          className="btn-gradient hidden h-[44px] items-center gap-2 justify-self-end rounded-lg px-5 text-sm font-medium text-white xl:inline-flex"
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
          {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className={`border-t container-x pb-6 xl:hidden ${
            light ? "border-black/10" : "border-white/10 bg-black/70 backdrop-blur-md"
          }`}
        >
          <ul className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => {
              const active = isActive(link, pathname);
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      active
                        ? light
                          ? "bg-black/8 font-medium text-black"
                          : "bg-white/12 font-medium text-white"
                        : light
                          ? "text-black/75 hover:text-black"
                          : "text-white/80 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/schedule-meeting"
            onClick={() => setOpen(false)}
            className="btn-gradient inline-flex h-[46px] items-center gap-2 rounded-lg px-6 text-sm font-medium text-white"
          >
            Schedule a Meeting <ButtonArrow />
          </Link>
        </div>
      )}
      {mounted && (
        <>
          <ServicesMegaMenu
            open={menu === "services"}
            theme="light"
            top={menuTop}
            onPointerEnter={cancelClose}
            onPointerLeave={scheduleClose}
            onNavigate={closeMenu}
            onOutsideClick={onOutsideClick}
          />
          {(Object.keys(dropdowns) as (keyof typeof dropdowns)[]).map((id) => (
            <NavDropdown
              key={id}
              menu={dropdowns[id]}
              open={menu === id}
              top={menuTop}
              onPointerEnter={cancelClose}
              onPointerLeave={scheduleClose}
              onNavigate={closeMenu}
              onOutsideClick={onOutsideClick}
            />
          ))}
        </>
      )}
    </header>
  );
}
