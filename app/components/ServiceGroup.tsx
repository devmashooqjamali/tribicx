import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { serviceLanding } from "../lib/details/landing";
import type { ServiceGroup as Group } from "../lib/serviceGroups";
import { serviceMenu, subServiceHref } from "../lib/serviceMenu";
import { servicePages } from "../lib/servicePages";
import ServiceIcon from "./ServiceIcon";

/** Sub-services with a page of their own, or just their names when there is none */
function subServices(slug: string): { name: string; href?: string }[] {
  const menu = serviceMenu.find((m) => m.href === `/services/${slug}`);
  if (menu) return menu.subServices.map(({ name }) => ({ name, href: subServiceHref(menu, name) }));
  return (serviceLanding[slug]?.services ?? []).slice(0, 4).map(({ title }) => ({ name: title }));
}

/**
 * One group on /services: what it is for and a mockup on the left, which stays
 * in view on desktop, and its services as a ruled list on the right.
 */
export default function ServiceGroup({ group, dark = false }: { group: Group; dark?: boolean }) {
  const line = dark ? "border-white/15" : "border-black/12";
  const services = group.slugs.flatMap((slug) => servicePages.find((p) => p.slug === slug) ?? []);

  return (
    <section id={group.id} className={`scroll-mt-20 ${dark ? "bg-[#061a1a] text-white" : "bg-white text-black"}`}>
      <div className="container-x grid gap-10 py-16 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="text-balance text-3xl font-medium leading-tight tracking-[-0.02em] sm:text-4xl lg:text-5xl">{group.heading}</h2>
            <p className={`mt-5 max-w-[46ch] text-base leading-relaxed lg:text-lg ${dark ? "text-white/70" : "text-black/70"}`}>{group.text}</p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[22px]">
              <Image src={group.image} alt={group.imageAlt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>

        <ul className={`border-b lg:col-span-8 ${line}`}>
          {services.map((service) => (
            <li key={service.slug} className={`group relative grid gap-5 border-t py-8 sm:grid-cols-[56px_1fr_48px] sm:gap-7 lg:py-10 ${line}`}>
              <span
                className={`grid h-14 w-14 place-items-center rounded-2xl transition-colors duration-300 ${
                  dark
                    ? "bg-white/[0.07] text-accent group-hover:bg-accent group-hover:text-[#041111]"
                    : "bg-[#e6f1f0] text-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white"
                }`}
              >
                <ServiceIcon name={service.label} size={26} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-2xl font-medium leading-snug lg:text-[28px]">
                  {/* The link covers the whole row; the sub-service links sit above it */}
                  <Link
                    href={`/services/${service.slug}`}
                    className={`transition-colors after:absolute after:inset-0 ${dark ? "group-hover:text-accent" : "group-hover:text-[#0d7a76]"}`}
                  >
                    {service.label}
                  </Link>
                </h3>
                <p className={`mt-2 max-w-[60ch] text-base leading-relaxed ${dark ? "text-white/70" : "text-black/70"}`}>{service.intro}</p>
                <div className="mt-5 grid gap-x-8 gap-y-2.5 text-[15px] sm:grid-cols-2">
                  {subServices(service.slug).map(({ name, href }) =>
                    href ? (
                      <Link
                        key={name}
                        href={href}
                        className={`relative z-10 w-fit underline-offset-4 hover:underline ${dark ? "text-white/85 hover:text-accent" : "text-black/80 hover:text-[#0d7a76]"}`}
                      >
                        {name}
                      </Link>
                    ) : (
                      <span key={name} className={dark ? "text-white/85" : "text-black/80"}>
                        {name}
                      </span>
                    ),
                  )}
                </div>
              </div>
              <span
                aria-hidden="true"
                className={`hidden h-12 w-12 place-items-center rounded-full border transition-colors duration-300 sm:grid ${
                  dark
                    ? "border-white/25 group-hover:border-accent group-hover:bg-accent group-hover:text-[#041111]"
                    : "border-black/15 group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white"
                }`}
              >
                <ArrowUpRight size={20} />
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
