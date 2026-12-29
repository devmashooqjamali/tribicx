import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../lib/projects";
import { ease, h2, pad } from "./service/styles";

type Props = { heading: string; text?: string; items: { industry: string; slug: string }[] };

/**
 * Projects with their pictures, each under the industry it was built for: two large ones, then rows of three.
 * A project that is not in projects.ts is left out.
 */
export default function IndustryWork({ heading, text, items }: Props) {
  const work = items.flatMap(({ industry, slug }) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [{ industry, project }] : [];
  });

  return (
    <section className="bg-white text-black">
      <div className={`container-x ${pad}`}>
        <h2 className={`max-w-[820px] ${h2}`}>{heading}</h2>
        {text && <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">{text}</p>}
        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-6 lg:gap-y-16">
          {work.map(({ industry, project }, i) => {
            const large = i < 2;
            return (
              <li key={project.slug} className={large ? "lg:col-span-3" : "sm:last:odd:col-span-2 lg:last:odd:col-span-2 lg:col-span-2"}>
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="group block rounded-[22px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0d7a76]"
                >
                  <div className="overflow-hidden rounded-[22px] bg-[#e9ecef]">
                    <Image
                      src={project.image}
                      alt=""
                      width={1200}
                      height={900}
                      sizes={large ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                      className={`aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${ease}`}
                    />
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-6">
                    <div>
                      <p className="text-base font-medium text-[#0d7a76]">{industry}</p>
                      <h3
                        className={`mt-2 font-semibold leading-tight tracking-[-0.015em] transition-colors group-hover:text-[#0d7a76] ${
                          large ? "text-2xl lg:text-[32px]" : "text-2xl"
                        }`}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-[44ch] text-base leading-relaxed text-black/70">{project.headline}</p>
                    </div>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/15 transition-colors group-hover:border-[#0d7a76] group-hover:bg-[#0d7a76] group-hover:text-white">
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
