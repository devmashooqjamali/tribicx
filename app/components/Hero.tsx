import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-[#050b1f]">
      <div className="container-x py-16 lg:py-20 lg:min-h-[570px]">
        <p className="text-base font-medium text-accent">
          Trusted by 50+ SaaS Startups &amp; Enterprises
        </p>

        <h1 className="mt-5 text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-[64px]">
          Transforming That Matter
        </h1>

        <p className="mt-8 max-w-[700px] text-base leading-relaxed text-white/80">
          Tribicx is a full-service digital agency helping brands grow through
          high performance web applications, intuitive design, and custom
          software solutions. We blend creativity, strategy,
        </p>

        <div className="mt-11 flex flex-wrap gap-5">
          <Link
            href="#contact"
            className="btn-gradient inline-flex items-center gap-3 rounded-md px-8 py-4 text-lg font-medium text-white"
          >
            Get Started <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
          <Link
            href="#portfolio"
            className="inline-flex items-center gap-3 rounded-md border border-white/80 px-8 py-4 text-lg font-medium text-white transition-colors hover:bg-white/10"
          >
            View portfolio <ArrowUpRight size={20} strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
