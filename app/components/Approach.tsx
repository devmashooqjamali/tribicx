import Link from "next/link";
import { ArrowUpRight, Compass, Hammer, Search, Users, type LucideIcon } from "lucide-react";
import { darkBg, h2, pad } from "./service/styles";

const parts: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Search, title: "Research", text: "We learn your goals, users and constraints before anyone opens a design file." },
  { icon: Compass, title: "Strategy", text: "We agree on scope, timeline and budget, and pick the features that matter first." },
  { icon: Users, title: "Collaboration", text: "You follow the work on a shared board and approve designs before we write code." },
  { icon: Hammer, title: "Execution", text: "Two-week sprints with working demos, code reviews and testing at every step." },
];

export default function Approach() {
  return (
    <section className="text-white" style={{ background: darkBg }}>
      <div className={`container-x ${pad}`}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h2 className={`lg:col-span-6 ${h2}`}>User needs and business goals, working together</h2>
          <div className="lg:col-span-6">
            <p className="max-w-[54ch] text-lg leading-relaxed text-white/75">
              Our process combines research, strategy, collaboration, and
              execution to create digital products that are user-friendly,
              impactful, and built to scale.
            </p>
            <Link
              href="/process"
              className="mt-5 inline-flex items-center gap-2 font-medium text-accent underline-offset-[6px] hover:underline"
            >
              See our process <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {parts.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col justify-between gap-12 rounded-[22px] border border-white/15 bg-white/[0.04] p-7 lg:min-h-[300px]">
              <Icon size={30} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
              <div>
                <h3 className="text-[23px] font-semibold leading-tight">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/70">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
