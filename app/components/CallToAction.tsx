import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CallToAction() {
  return (
    <section id="contact" className="bg-white">
      <div className="container-x pb-16 lg:pb-20">
        <div className="relative overflow-hidden rounded-2xl text-white">
          <Image
            src="/assets/img/blog/cta-bg.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          {/* Dark overlay, heavier on the left so the text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />

          <div className="relative max-w-[640px] px-6 py-14 md:px-12 lg:px-[50px] lg:py-[72px]">
            <p className="text-lg text-accent md:text-2xl">
              <span className="font-bold">Are</span> you Ready
            </p>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something <span className="font-semibold">Great</span> Together
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/80">
              Have an idea? Let&apos;s turn it into a powerful digital product
              that helps your business grow, attract more customers, and create
              lasting impact in the digital world.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="#contact"
                className="btn-gradient inline-flex items-center gap-3 rounded-md px-6 py-3 font-medium text-white"
              >
                Start Your Project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-3 rounded-md border border-white/80 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
              >
                Book a strategy Call <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
