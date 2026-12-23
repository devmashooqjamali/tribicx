import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AutoplayVideo from "./AutoplayVideo";

// Background video; the poster image shows until it starts playing.
const VIDEO_SRC = "/assets/video/work-in-motion.mp4";
const POSTER_SRC = "/assets/img/work/work-in-motion.webp";

export default function WorkInMotion() {
  return (
    <section id="contact" className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="text-lg text-[#0d7a76] md:text-2xl">
            See Our Work <span className="font-bold">in motion</span>
          </p>
          <h2 className="mt-5 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            See How We Turn Ideas into High Performing Websites and Campaigns
          </h2>
          <p className="mx-auto mt-6 max-w-[780px] text-base leading-relaxed text-black/80">
            Creative Ideas, Powerful Solutions That Transform Businesses Through
            High Performing Websites and Result-Driven Digital Campaigns.
          </p>
        </div>

        <div className="relative mt-12 flex overflow-hidden rounded-2xl bg-black text-white md:aspect-[1280/650]">
          <AutoplayVideo
            className="absolute inset-0 h-full w-full object-cover"
            src={VIDEO_SRC}
            poster={POSTER_SRC}
          />
          {/* Dark overlay, heavier on the left so the text stays readable */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />

          <div className="relative max-w-[640px] self-center px-6 py-14 md:px-12 lg:px-[50px]">
            <p className="text-lg text-accent md:text-2xl">
              <span className="font-bold">Are</span> you Ready
            </p>
            <h3 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Let&apos;s Build Something <span className="font-semibold">Great</span> Together
            </h3>
            <p className="mt-6 text-base leading-relaxed text-white/80">
              Have an idea? Let&apos;s turn it into a powerful digital product
              that helps your business grow, attract more customers, and create
              lasting impact in the digital world.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact#contact-form"
                className="btn-gradient inline-flex items-center gap-3 rounded-md px-6 py-3 font-medium text-white"
              >
                Start Your Project <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href="/schedule-meeting"
                className="btn-outline inline-flex items-center gap-3 rounded-md border border-white/80 px-6 py-3 font-medium text-white"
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
