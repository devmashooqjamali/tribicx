import { Star } from "lucide-react";
import type { SaasProduct } from "../../lib/saasProducts";
import { h2, pad } from "../service/styles";

export default function ProductReviews({ reviews }: Pick<SaasProduct, "reviews">) {
  return (
    <section className="bg-white text-black">
      <div className={`container-x ${pad}`}>
        <h2 className={`mx-auto max-w-[820px] text-center ${h2}`}>
          Trusted by Businesses Worldwide
        </h2>

        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16">
          {reviews.map((review, i) => (
            <li key={i} className="flex flex-col rounded-[22px] bg-[#061a1a] p-7 text-white">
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
