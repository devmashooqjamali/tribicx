import Image from "next/image";
import Link from "next/link";
import { BadgeCheck } from "lucide-react";
import { siFacebook, siInstagram, siX } from "simple-icons";
import { servicePages } from "../lib/servicePages";
import { pageHref, pagesIn, type Section } from "../lib/sitePages";
import ContactNumbers from "./ContactNumbers";

// simple-icons no longer ships LinkedIn, so its path is kept here.
const linkedinPath =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

// Replace "#" with the real profile links.
const socials = [
  { label: "X", path: siX.path, href: "#" },
  { label: "Facebook", path: siFacebook.path, href: "#" },
  { label: "LinkedIn", path: linkedinPath, href: "https://www.linkedin.com/company/109303923/" },
  { label: "Instagram", path: siInstagram.path, href: "https://www.instagram.com/tribicx" },
];

const pageLink = (section: Section) => pagesIn(section).map((p) => ({ label: p.label, href: pageHref(p) }));
const legal = pageLink("legal");

// Only the main services are listed here; the rest are reached through "All Services".
const mainServices = [
  "web-development",
  "mobile-app-development",
  "saas-development",
  "ecommerce-development",
  "ai-machine-learning",
  "graphic-design",
  "social-media-marketing",
];

const columns = [
  { title: "Services", links: [
      { label: "All Services", href: "/services" },
      ...servicePages
        .filter((p) => mainServices.includes(p.slug))
        .map((p) => ({ label: p.label, href: `/services/${p.slug}` })),
    ],
  },
  { title: "Process", links: pageLink("process") },
  {
    title: "Company",
    links: [{ label: "About Us", href: "/about" }, ...pageLink("company"), { label: "SaaS Products", href: "/saas-product" }, { label: "Contact", href: "/contact" }],
  },
  {
    title: "Resources",
    links: [
      ...pageLink("resources").filter((l) => l.label !== "FAQs"),
      { label: "Case Studies", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
      ...pageLink("resources").filter((l) => l.label === "FAQs"),
      ...legal,
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-black text-white">
      <Image
        src="/assets/img/footer/footer-bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="container-x relative py-12 lg:py-16">
        <div className="flex flex-col gap-12 xl:flex-row xl:justify-between xl:gap-16">
          {/* Brand */}
          <div className="max-w-[400px] xl:max-w-[340px]">
            <Link href="/" aria-label="Tribicx home">
              <Image src="/assets/img/logo.png" alt="Tribicx" width={177} height={42} className="h-auto w-40" />
            </Link>
            <p className="mt-8 text-base leading-relaxed text-white/80">
              We create modern websites, mobile apps, and digital solutions that
              help businesses grow through smart design, innovative technology,
              and user-friendly experiences.
            </p>
            <ContactNumbers callLinks={false} className="mt-6 text-base text-white/90" />
            <ul className="mt-6 flex gap-5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target={s.href === "#" ? undefined : "_blank"} rel="noopener" aria-label={s.label} className="text-white transition-colors hover:text-accent">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4 lg:gap-x-12">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">{col.title}</h3>
                <ul className="mt-3.5 space-y-0">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link href={link.href} className="inline-block py-1.5 text-sm text-white/80 transition-colors hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/20 pt-8 text-sm text-white/80 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2">
            <BadgeCheck size={18} aria-hidden="true" className="mt-px shrink-0 text-accent" />
            Registered with the Pakistan Software Export Board (PSEB)
          </p>
          <div className="flex gap-8">
            {legal.map((l) => (
              <Link key={l.href} href={l.href} className="py-1.5 hover:text-accent">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
