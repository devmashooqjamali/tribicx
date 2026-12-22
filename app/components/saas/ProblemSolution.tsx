import { Check, X } from "lucide-react";
import type { SaasProduct } from "../../lib/saasProducts";

type Props = Pick<SaasProduct, "problems" | "solutions">;

export default function ProblemSolution({ problems, solutions }: Props) {
  const columns = [
    { title: "The Problem", items: problems, Icon: X, heading: "text-[#e5484d]", badge: "bg-[#e5484d]/15 text-[#e5484d]" },
    { title: "The Solution with Tribicx", items: solutions, Icon: Check, heading: "text-[#0d7a76]", badge: "bg-[#0d7a76]/15 text-[#0d7a76]" },
  ];

  return (
    <section className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1070px] gap-12 md:grid-cols-2 md:gap-16 lg:gap-28">
          {columns.map(({ title, items, Icon, heading, badge }) => (
            <div key={title}>
              <h2 className={`text-xl font-medium ${heading}`}>{title}</h2>
              <ul className="mt-9 space-y-8">
                {items.map((item) => (
                  <li key={item.title} className="flex gap-5">
                    <span className={`mt-1 flex size-8 shrink-0 items-center justify-center rounded-full ${badge}`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{item.title}</h3>
                      <p className="mt-1 text-base text-black/80">{item.text}</p>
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
