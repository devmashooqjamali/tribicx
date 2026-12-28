import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { saasProducts } from "../../lib/saasProducts";
import { h2, pad } from "../service/styles";

export default function SaasProducts() {
  return (
    <section className="bg-[#f4f8f8] text-black">
      <div className={`container-x ${pad}`}>
        <h2 className={h2}>Explore our SaaS products</h2>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">
          Take a look at the SaaS products we have designed and built to help
          businesses work faster and serve their customers better.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
          {saasProducts.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/saas-product/${product.slug}`}
                className="group relative flex aspect-[616/420] items-end overflow-hidden rounded-[24px] border border-black/10 bg-white p-8 transition-colors duration-300 hover:border-[#0d7a76] lg:p-10"
              >
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <span className="flex w-full items-end justify-between gap-6">
                    <span className="text-[26px] font-semibold leading-tight tracking-[-0.02em] lg:text-[32px]">{product.name}</span>
                    <ArrowUpRight size={28} aria-hidden="true" className="shrink-0 text-[#0d7a76] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
