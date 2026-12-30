"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "How does your digital marketing strategy drive results for ecommerce businesses?",
    a: "Our approach combines strategic planning, SEO, compelling copy, and integrated sales systems so your online store not only attracts visitors but also converts them into measurable growth customers.",
  },
  {
    q: "How long does it take to see results from digital marketing services?",
    a: "Paid campaigns can bring traffic within days, while SEO and content usually show steady growth within 3 to 6 months. We share clear reports every month so you always know what is working.",
  },
  {
    q: "Can you help with brand messaging and copywriting?",
    a: "Yes. We shape your brand voice and write website, ad, and email copy that speaks to your audience and moves them to act.",
  },
  {
    q: "Why is conversion-focused marketing important for business growth?",
    a: "Traffic alone does not grow a business. Conversion-focused marketing turns more of your existing visitors into leads and customers, so every marketing dollar works harder.",
  },
];

/** Questions and answers. Without `items` it shows the general marketing questions. `heading` replaces the standard title and text. */
export default function Faq({ items = faqs, heading, id = "faq" }: { items?: { q: string; a: string }[]; heading?: string; id?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="bg-white text-black">
      <div className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_1.55fr] lg:gap-12 lg:py-16">
        {/* Left: heading */}
        <div>
          <p className="text-lg font-bold text-[#0d7a76] md:text-2xl">FAQ</p>
          <h2 className="mt-4 text-balance text-3xl leading-tight sm:text-4xl lg:text-5xl">
            {heading ?? "Frequently Asked Questions"}
          </h2>
          {!heading && (
            <p className="mt-6 max-w-[380px] text-base leading-relaxed text-black/70">
              We compiled a list of answers to address your most pressing
              questions regarding our Services.
            </p>
          )}
        </div>

        {/* Right: accordion */}
        <ul>
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-[#0d7a76]/50">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left text-base font-medium uppercase md:text-lg"
                >
                  {item.q}
                  <Plus
                    size={22}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  />
                </button>
                {/* Smooth open/close using grid row height */}
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 text-sm uppercase leading-relaxed text-black/70 md:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
