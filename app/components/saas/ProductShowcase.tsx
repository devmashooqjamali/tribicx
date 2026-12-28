import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import type { SaasProduct } from "../../lib/saasProducts";
import { h2 } from "../service/styles";

type Props = { showcase: NonNullable<SaasProduct["showcase"]> };

export default function ProductShowcase({ showcase }: Props) {
  return (
    <section className="overflow-hidden bg-[#f4f8f8] text-black">
      <div className="container-x pt-20 lg:pt-28">
        <h2 className={h2}>{showcase.heading}</h2>
        <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-black/70">{showcase.text}</p>
        <Link
          href="/schedule-meeting"
          className="mt-6 inline-flex items-center gap-1 text-base font-medium text-[#0d7a76] hover:underline"
        >
          Schedule a demo <ChevronRight size={18} aria-hidden="true" />
        </Link>
        <h3 className="mt-12 text-2xl font-semibold tracking-[-0.015em]">{showcase.cardsHeading}</h3>
      </div>

      {/* The row runs to the right edge of the screen and scrolls sideways */}
      <ul
        tabIndex={0}
        aria-label={showcase.cardsHeading}
        className="container-x mt-8 flex snap-x scroll-px-5 gap-5 overflow-x-auto pb-16 [scrollbar-width:none] md:scroll-px-10 md:gap-[30px] lg:scroll-px-20 lg:pb-28"
      >
        {showcase.cards.map((card, i) => (
          <li key={i} className="flex w-[310px] shrink-0 snap-start flex-col rounded-[24px] border border-black/10 bg-white p-6 md:w-[512px]">
            <div className="relative aspect-[472/322] overflow-hidden rounded-2xl bg-[#e6f1f0]">
              {card.image && (
                <Image src={card.image} alt="" fill sizes="(min-width: 768px) 472px, 270px" className="object-cover" />
              )}
            </div>
            <h4 className="mt-5 text-lg font-semibold">{card.title}</h4>
            <p className="mt-2 text-base text-black/80">{card.text}</p>
            <ul className="mt-3 space-y-3">
              {card.points.map((point) => (
                <li key={point} className="flex gap-3 text-base leading-snug text-black/80">
                  <ArrowRight size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-[#0d7a76]" />
                  {point}
                </li>
              ))}
            </ul>
            <Link
              href="/contact#contact-form"
              className="mt-auto inline-flex items-center gap-2 pt-7 text-base font-medium text-[#0d7a76] hover:underline"
            >
              Ask about this <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
