import Image from "next/image";
import Link from "next/link";
import { saasProducts } from "../../lib/saasProducts";

export default function SaasProducts() {
  return (
    <section className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        <h2 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
          Explore our <span className="font-semibold">SaaS product</span>
        </h2>
        <p className="mt-5 max-w-[690px] text-base leading-relaxed text-black/80">
          Take a look at the SaaS products we have designed and built to help
          businesses work faster and serve their customers better.
        </p>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-12">
          {saasProducts.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/saas-product/${product.slug}`}
                className="group relative flex aspect-[616/600] items-center justify-center overflow-hidden rounded-2xl bg-[#e8eef0] transition-colors hover:bg-[#dbe5e8]"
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
                  <span className="text-xl font-medium text-black/60">{product.name}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
