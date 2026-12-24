"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/*
  The bar under a service page's hero: links to the page's sections, and it
  stays at the top of the screen while you read. The section in view is marked.
*/

type Props = { links: { id: string; label: string }[] };

export default function SectionNav({ links }: Props) {
  const [active, setActive] = useState(links[0]?.id);

  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter((el): el is HTMLElement => Boolean(el));
    // A section counts as "in view" once it crosses the middle band of the screen
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label="On this page" className="sticky top-0 z-40 border-b border-white/10 bg-[#041111]/95 text-white backdrop-blur-md">
      <div className="container-x flex h-[64px] items-center justify-between gap-6">
        <ul className="-mx-5 flex h-full items-center gap-7 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:px-0 lg:gap-9 [&::-webkit-scrollbar]:hidden">
          {links.map((l) => (
            <li key={l.id} className="h-full shrink-0">
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "location" : undefined}
                className={`flex h-full items-center border-b-2 text-[15px] font-medium transition-colors ${
                  active === l.id ? "border-accent text-white" : "border-transparent text-white/60 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <Link
          href="/contact#contact-form"
          className="hidden shrink-0 rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-colors hover:bg-accent md:inline-flex"
        >
          Get in Touch
        </Link>
      </div>
    </nav>
  );
}
