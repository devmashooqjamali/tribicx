"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import HeroShowcase from "./HeroShowcase";
import Navbar from "./Navbar";

const heroCopy = [
  {
    heading: "AI Agents & Chatbots",
    accent: "That Work Around the Clock",
    description:
      "Custom AI agents and chatbots that answer customers, automate busy work and plug into the tools you already use.",
  },
  {
    heading: "Custom Software",
    accent: "Built Around How You Work",
    description:
      "Inventory, billing, CRM and other business software, built around your workflow for your team and your clients.",
  },
  {
    heading: "Digital Marketing",
    accent: "That Brings the Right Customers",
    description:
      "SEO, paid ads, social media and email campaigns planned around data and measured on real results.",
  },
] as const;

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const copy = heroCopy[activeSlide];

  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse 58% 62% at 76% 48%, rgba(18, 92, 88, 0.42) 0%, rgba(7, 58, 56, 0.22) 48%, rgba(3, 22, 22, 0) 78%)," +
          "radial-gradient(ellipse 44% 48% at 12% 12%, rgba(24, 112, 107, 0.14) 0%, rgba(6, 42, 41, 0.08) 48%, rgba(3, 16, 17, 0) 76%)," +
          "linear-gradient(135deg, #040f10 0%, #061919 42%, #082824 72%, #041110 100%)",
      }}
    >
      <Navbar theme="transparent" />

      <HeroFade className="container-x relative pb-12 pt-6 sm:pb-16 sm:pt-8 lg:px-10 lg:pb-[110px] lg:pt-[110px] xl:px-12 short:pb-[110px] short:pt-[110px]">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
          {/* Left column: human-proportioned typography, crisp copy, clear CTAs */}
          <div className="max-w-[520px]">
            <h1 key={activeSlide} className="hero-heading text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.035em] text-white sm:text-[40px] lg:text-[46px] xl:text-[52px]">
              {copy.heading}{" "}
              <span className="text-[#62d7d1]">{copy.accent}</span>
            </h1>

            <p className="rise rise-2 mt-4 text-[15px] leading-relaxed text-[#cce2e3] sm:text-base">
              {copy.description}
            </p>

            <div className="rise rise-3 mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#contact-form"
                className="btn-gradient inline-flex h-[46px] items-center gap-2 rounded-lg px-6 text-sm font-medium text-white sm:text-[15px]"
              >
                Get Started <ButtonArrow />
              </Link>
              <Link
                href="https://portfolio.tribicx.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex h-[46px] items-center gap-2 rounded-lg border border-white/70 px-6 text-sm font-medium text-white sm:text-[15px]"
              >
                View Portfolio <ButtonArrow />
              </Link>
            </div>

            <div className="rise rise-4 mt-8 flex items-center gap-4">
              <div className="flex shrink-0 -space-x-3.5" aria-hidden="true">
                {[
                  "/assets/img/testimonials/client-1.webp",
                  "/assets/img/testimonials/client-2.webp",
                  "/assets/img/testimonials/client-3.webp",
                  "/assets/img/saas/client-1.webp",
                  "/assets/img/saas/client-2.webp",
                ].map((src) => (
                  <div
                    key={src}
                    className="relative h-10 w-10 overflow-hidden rounded-full bg-[#0d3433] ring-2 ring-[#061a1a] shadow-[0_4px_10px_rgba(0,0,0,0.3)]"
                  >
                    <Image src={src} alt="" fill sizes="40px" className="object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-[13px] leading-snug text-[#b6dcda] sm:text-sm">
                <span className="block font-semibold text-white">Trusted by 50+ growing brands</span>
                to design, build and launch their digital products
              </p>
            </div>
          </div>

          {/* Right column: interactive product showcase carousel */}
          <div className="lg:w-full lg:justify-self-stretch">
            <HeroShowcase onSlideChange={setActiveSlide} />
          </div>
        </div>
      </HeroFade>
    </section>
  );
}
