import Image from "next/image";
import Link from "next/link";
import ButtonArrow from "../ButtonArrow";
import HeroFade from "../HeroFade";

export default function SaasHero() {
  return (
    <section className="bg-white text-black">
      <div className="container-x grid items-center gap-10 pb-16 pt-8 lg:grid-cols-[1fr_minmax(0,596px)] lg:pb-20 lg:pt-6">
        <HeroFade>
          <p className="rise rise-down text-base font-medium text-[#0d7a76]">Trusted by 50+ SaaS Startups &amp; Enterprises</p>
          <h1 className="rise rise-1 mt-4 max-w-[600px] text-4xl font-medium leading-[1.15] sm:text-5xl lg:text-[64px]">
            SaaS Products That Drive Growth
          </h1>
          <p className="rise rise-2 mt-5 max-w-[610px] text-base leading-relaxed text-black/80">
            We design and develop scalable SaaS solutions that help businesses
            enhance user experience, and accelerate growth in the digital world.
          </p>
          <div className="rise rise-3 mt-8 flex flex-wrap gap-4">
            <Link
              href="/schedule-meeting"
              className="btn-gradient inline-flex h-[52px] items-center gap-2.5 rounded-lg px-8 font-medium text-white"
            >
              Schedule a Meeting <ButtonArrow />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex h-[52px] items-center gap-2.5 rounded-lg border border-[#0d7a76] px-8 font-medium btn-outline"
            >
              View Our Work <ButtonArrow />
            </Link>
          </div>
        </HeroFade>

        <Image
          src="/assets/img/saas/team.webp"
          alt="Three business professionals standing together"
          width={2384}
          height={2072}
          preload
          sizes="(min-width: 1024px) 596px, 100vw"
          className="rise rise-3 h-auto w-full"
        />
      </div>
    </section>
  );
}
