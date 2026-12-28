import { Check, X } from "lucide-react";
import type { SaasProduct } from "../../lib/saasProducts";
import { pad } from "../service/styles";

type Props = Pick<SaasProduct, "problems" | "solutions">;

export default function ProblemSolution({ problems, solutions }: Props) {
  const columns = [
    { title: "The Problem", items: problems, Icon: X, heading: "text-black", badge: "bg-[#c62a2f]/10 text-[#b3261e]" },
    { title: "The Solution with Tribicx", items: solutions, Icon: Check, heading: "text-[#0d7a76]", badge: "bg-[#0d7a76]/15 text-[#0d7a76]" },
  ];

  return (
    <section className="bg-[#f4f8f8] text-black">
      <div className={`container-x ${pad}`}>
        <div className="grid gap-14 md:grid-cols-2 md:gap-12 lg:gap-20">
          {columns.map(({ title, items, Icon, heading, badge }) => (
            <div key={title}>
              <h2 className={`text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[36px] ${heading}`}>{title}</h2>
              <ul className="mt-8 border-b border-black/12">
                {items.map((item) => (
                  <li key={item.title} className="flex gap-5 border-t border-black/12 py-6">
                    <span className={`mt-1 flex size-8 shrink-0 items-center justify-center rounded-full ${badge}`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1.5 text-base leading-relaxed text-black/70">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
