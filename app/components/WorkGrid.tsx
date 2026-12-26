import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../lib/projects";

/** Projects as text cards, used on the services pages */
export default function WorkGrid({ items }: { items: { project: Project; text: string }[] }) {
  return (
    <ul className={`mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-6 ${items.length >= 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map(({ project, text }) => (
        <li key={project.slug}>
          <Link
            href={`/portfolio/${project.slug}`}
            className="group flex h-full flex-col rounded-[22px] border border-black/10 bg-white p-7 transition-colors duration-300 hover:border-[#0d7a76] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76] lg:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <p className="pt-2 text-sm font-medium text-[#0d7a76]">{project.kind}</p>
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/10 transition-colors group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
            <h3 className="mt-6 text-2xl font-medium leading-snug transition-colors group-hover:text-[#0d7a76]">{project.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-black/70">{text}</p>
            <p className="mt-auto pt-6 text-sm text-black/60">{project.tags.join(", ")}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
