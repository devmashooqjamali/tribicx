import Image from "next/image";
import Link from "next/link";
import { companyMenu } from "../../lib/navMenus";
import ButtonArrow from "../ButtonArrow";

/* Small pieces shared by the company pages. The sections that give each page its own look are in its own file. */

type Action = { label: string; href: string };

export const contact = "/contact#contact-form";
export const meeting: Action = { label: "Book a Strategy Call", href: "/schedule-meeting" };

/** One or two buttons, the first one filled. `light` is for a light background, `solid` makes the first one black for teal and yellow backgrounds. */
export function Buttons({ actions, light = false, solid = false, className = "" }: { actions: Action[]; light?: boolean; solid?: boolean; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3.5 ${className}`}>
      {actions.map(({ label, href }, i) => (
        <Link
          key={label}
          href={href}
          className={`inline-flex h-[52px] items-center gap-2 rounded-lg px-6 text-[15px] font-medium ${
            i === 0 ? (solid ? "bg-[#041111] text-white transition-colors duration-300 hover:bg-white hover:text-black" : "btn-gradient text-white") : `btn-outline border ${light ? "border-black/50 text-black hover:text-white" : "border-white/70 text-white"}`
          }`}
        >
          {label} <ButtonArrow />
        </Link>
      ))}
    </div>
  );
}

/** A photo from public/assets/img/company that fills its box; className gives the box its size */
export function Photo({ name, alt = "", sizes, className = "", imageClass = "", preload }: { name: string; alt?: string; sizes: string; className?: string; imageClass?: string; preload?: boolean }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image src={`/assets/img/company/${name}.webp`} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${imageClass}`} />
    </div>
  );
}

/** Links to the other company pages, above the footer */
export function CompanyNav({ current }: { current: string }) {
  return (
    <nav aria-label="Company pages" className="border-t border-black/10 bg-white text-black">
      <ul className="container-x flex flex-wrap gap-x-10 gap-y-2 py-10 lg:justify-between">
        {companyMenu.items.filter((i) => i.href !== current).map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="inline-flex items-center gap-2.5 py-2 text-lg font-medium underline-offset-[6px] transition-colors hover:text-[#0d7a76] hover:underline">
              <i.icon size={20} strokeWidth={1.75} aria-hidden="true" className="text-[#0d7a76]" /> {i.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
