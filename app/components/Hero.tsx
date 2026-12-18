import Link from "next/link";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";

export default function Hero() {
  return (
    <section className="bg-[#050b1f]">
      <HeroFade className="container-x py-16 lg:py-20 lg:min-h-[572px]">
        <p className="rise rise-down text-base font-medium leading-none tracking-[0.02em] text-accent">
          Trusted by 50+ SaaS Startups &amp; Enterprises
        </p>

        <h1 className="rise rise-1 mt-5 tracking-[-0.008em] text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-[64px]">
          <span className="font-normal">Transforming</span> That Matter
        </h1>

        <p className="rise rise-2 mt-4 max-w-[700px] text-base leading-relaxed tracking-[0.02em] text-white/80">
          Tribicx is a full-service digital agency helping brands grow through
          high performance web applications, intuitive design, and custom
          software solutions. We blend creativity, strategy,
        </p>

        <div className="rise rise-3 mt-10 flex flex-wrap gap-5">
          <Link
            href="/contact#contact-form"
            className="btn-gradient inline-flex h-[52px] items-center gap-2.5 rounded-lg px-8 font-medium text-white"
          >
            Get Started <ButtonArrow />
          </Link>
          <Link
            href="https://portfolio.tribicx.com/"
            target="_blank"
            rel="noopener"
            className="inline-flex h-[52px] items-center gap-2.5 rounded-lg border border-white/80 px-8 font-medium text-white btn-outline"
          >
            View portfolio <ButtonArrow />
          </Link>
        </div>
      </HeroFade>
    </section>
  );
}
