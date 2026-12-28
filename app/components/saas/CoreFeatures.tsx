import type { SaasProduct } from "../../lib/saasProducts";
import { darkBg, h2, pad } from "../service/styles";

export default function CoreFeatures({ features }: Pick<SaasProduct, "features">) {
  return (
    <section className="text-white" style={{ background: darkBg }}>
      <div className={`container-x ${pad}`}>
        <h2 className={h2}>Core Features</h2>
        <p className="mt-6 text-lg text-white/75">Powerful tools to run and grow your business</p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-[22px] border border-white/15 bg-white/[0.04] p-7">
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
              <h3 className="mt-8 text-xl font-semibold leading-tight">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
