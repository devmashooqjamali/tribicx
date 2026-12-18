import type { SaasProduct } from "../../lib/saasProducts";

export default function CoreFeatures({ features }: Pick<SaasProduct, "features">) {
  return (
    <section className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        <div className="text-center">
          <h2 className="text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">Core Features</h2>
          <p className="mt-4 text-base text-black/80">Powerful tools to run and grow your business</p>
        </div>

        <ul className="mt-11 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card-lift rounded-lg border border-[#0d7a76]/40 p-6">
              <span className="flex size-[42px] items-center justify-center rounded-md bg-[#0d7a76] text-white">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-base leading-snug text-black/80">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
