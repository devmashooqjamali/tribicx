import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/projects";

const ease = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Project cards with a line of text each, used on the services pages */
export default function WorkGrid({ items }: { items: { project: Project; text: string }[] }) {
  return (
    <ul className={`mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 ${items.length >= 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map(({ project, text }) => (
        <li key={project.slug}>
          <Link
            href={`/portfolio/${project.slug}`}
            className="group block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px]" style={{ backgroundColor: project.stage ?? "#0b2326" }}>
              <Image
                src={project.image}
                alt={`${project.title} project`}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className={`transition-transform duration-700 ${ease} group-hover:scale-[1.04] ${
                  project.fit === "browser" ? "object-cover object-top" : project.fit === "contain" ? "object-contain p-[8%]" : "object-cover"
                }`}
              />
            </div>
            <div className="mt-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm text-[#0d7a76]">{project.kind}</p>
                <h3 className="mt-1 text-xl font-semibold transition-colors group-hover:text-[#0d7a76]">{project.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-black/65">{text}</p>
              </div>
              <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 bg-white transition-colors group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
