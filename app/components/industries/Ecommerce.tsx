import Image from "next/image";
import Link from "next/link";
import type { Industry } from "../../lib/industries";
import Navbar from "../Navbar";
import { ease, h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, workOf, wrap } from "./parts";

/* Ecommerce: a white shop window. Our stores hang at different heights under the title. */

const path = [
  { title: "Land", text: "We build a home page that loads fast and puts the right products first." },
  { title: "Find", text: "We plan search, filters and collections around the way your customers shop." },
  { title: "Decide", text: "We put photos, sizes, reviews and delivery details where people look for them." },
  { title: "Pay", text: "We keep the checkout short and add the payment methods your customers already use." },
  { title: "Return", text: "We set up order updates, rewards and offers that give people a reason to come back." },
];

const sides = [
  {
    title: "What your customers get",
    items: ["The same easy shopping on phone, tablet and desktop", "Filters by size, color, brand and price", "Honest stock and delivery information", "Order tracking without having to ask"],
  },
  {
    title: "What your team gets",
    items: ["One place for products, stock and prices", "Offers and collections you can change yourself", "Orders, returns and customers in one view", "Reports that show what sells and what does not"],
  },
];

const platforms = [
  { name: "Shopify", text: "Our choice when you want to launch quickly and run the shop without a technical team." },
  { name: "WooCommerce", text: "Our choice when content and shop belong together and you want more control." },
  { name: "Custom store", text: "Our choice for large catalogs, marketplaces and products that do not fit a template." },
];

export default function Ecommerce({ industry }: { industry: Industry }) {
  const drop = ["lg:mt-0", "lg:mt-20", "lg:mt-8", "lg:mt-28"];
  return (
    <>
      <section data-no-reveal className="overflow-hidden bg-white text-black">
        <Navbar theme="light" />
        <div className="container-x pb-16 pt-8 lg:pb-24 lg:pt-14">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <h1 className={`rise ${h1}`}>Stores people enjoy shopping in</h1>
            <div>
              <p className="rise rise-2 max-w-[46ch] text-lg leading-relaxed text-black/70">
                Tribicx designs, builds and grows online stores, marketplaces and loyalty apps that are easy to shop in and easy to run.
              </p>
              <Actions light className="mt-8" />
            </div>
          </div>
          <ul className="rise rise-4 mt-14 grid grid-cols-2 gap-x-4 gap-y-8 lg:mt-20 lg:grid-cols-4 lg:gap-x-6">
            {workOf(industry).map(({ project, why }, i) => (
              <li key={project.slug} className={drop[i]}>
                <Link href={`/portfolio/${project.slug}`} className="group block rounded-[20px]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-[#e9ecef]">
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      preload={i < 2}
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:transition-none ${ease}`}
                    />
                  </div>
                  <p className="mt-4 text-lg font-semibold leading-tight group-hover:text-[#0d7a76]">{project.title}</p>
                  <p className="mt-1 text-base text-black/65">{why}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contribution industry={industry} layout="rows" className="bg-[#eef4f3]" />

      {/* From visit to order */}
      <section className="bg-[#061a1a] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>From the first visit to the second order</h2>
          <ol className="mt-12 lg:mt-16">
            {path.map((s) => (
              <li key={s.title} className="group grid gap-2 border-t border-white/15 py-7 last:border-b md:grid-cols-[1fr_1.1fr] md:items-center md:gap-10 lg:py-9">
                <h3 className="text-[40px] font-semibold leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent lg:text-[68px]">{s.title}</h3>
                <p className="max-w-[46ch] text-lg leading-relaxed text-white/75">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Both sides of the counter */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>Good for both sides of the counter</h2>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_0.8fr_1fr] lg:gap-14">
            {sides.map((side, i) => (
              <div key={side.title} className={i === 1 ? "lg:order-3" : ""}>
                <h3 className={h3}>{side.title}</h3>
                <ul className="mt-6">
                  {side.items.map((t) => (
                    <li key={t} className="border-t border-black/12 py-5 text-lg leading-snug text-black/80">{t}</li>
                  ))}
                </ul>
              </div>
            ))}
            <Photo name="ecommerce-rail" alt="Shirts on a clothes rail" sizes="(min-width: 1024px) 30vw, 100vw" className="order-first min-h-[280px] rounded-[24px] lg:order-2" />
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="bg-[#0d7a76] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>The right platform for the way you sell</h2>
          <ul className="mt-12 grid gap-10 md:grid-cols-3 lg:mt-16 lg:gap-16">
            {platforms.map((p) => (
              <li key={p.name}>
                <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[36px]">{p.name}</h3>
                <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-white/90">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
