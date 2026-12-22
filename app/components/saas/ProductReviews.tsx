import { Star } from "lucide-react";
import type { SaasProduct } from "../../lib/saasProducts";

export default function ProductReviews({ reviews }: Pick<SaasProduct, "reviews">) {
  return (
    <section className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        <h2 className="text-center text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
          Trusted by Businesses Worldwide
        </h2>

        <ul className="mt-10 grid gap-5 md:grid-cols-3 xl:gap-16">
          {reviews.map((review, i) => (
            <li key={i} className="flex flex-col rounded-xl bg-[#050b1f] p-6 text-white shadow-[0_8px_24px_rgba(0,0,0,0.15)]">
              <div role="img" aria-label="5 out of 5 stars" className="flex gap-1 text-[#fbbf24]">
                {Array.from({ length: 5 }, (_, n) => (
                  <Star key={n} size={16} className="fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-4 text-base leading-relaxed text-white/80">{review.text}</p>
              <div className="mt-auto flex items-center gap-3 pt-5">
                <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-[#0d7a76] font-semibold">
                  {review.name[0]}
                </span>
                <div>
                  <p className="text-base font-medium">{review.name}</p>
                  <p className="text-sm text-white/70">{review.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
