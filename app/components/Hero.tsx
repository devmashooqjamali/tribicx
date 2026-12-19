import Image from "next/image";
import Link from "next/link";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";

const showcaseItems = [
  {
    src: "/assets/img/hero/ai-chat-app.jpg",
    alt: "AI assistant mobile chat application interface on titanium smartphone",
    href: "/portfolio/pet-ai-coach",
    label: "AI Mobile App",
    span: "row-span-2",
    objectPos: "object-center",
  },
  {
    src: "/assets/img/hero/saas-dashboard.jpg",
    alt: "Dark-mode SaaS analytics dashboard web platform on laptop",
    href: "/saas-product",
    label: "SaaS Web Platform",
    span: "",
    objectPos: "object-center",
  },
  {
    src: "/assets/img/portfolio/tradedge.webp",
    alt: "TradEdge mobile trading performance app designed by Tribicx",
    href: "/portfolio/tradedge",
    label: "TradEdge FinTech",
    span: "",
    objectPos: "object-center",
  },
] as const;

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden text-white"
      style={{
        background:
          "radial-gradient(ellipse 62% 62% at 78% 48%, rgba(13, 140, 148, 0.34) 0%, rgba(13, 122, 118, 0.14) 46%, rgba(0, 0, 0, 0) 78%)," +
          "radial-gradient(ellipse 52% 56% at 14% 12%, rgba(13, 122, 118, 0.24) 0%, rgba(5, 70, 76, 0.08) 48%, rgba(0, 0, 0, 0) 76%)," +
          "linear-gradient(135deg, #020809 0%, #041e22 42%, #073338 72%, #020b0d 100%)",
      }}
    >
      <Navbar theme="transparent" />

      <HeroFade className="container-x relative pb-12 pt-6 sm:pb-16 sm:pt-8 lg:pb-20 lg:pt-10 short:pb-10 short:pt-4">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
          {/* Left column: human-proportioned typography, crisp copy, clear CTAs */}
          <div className="max-w-[520px]">
            <h1 className="rise rise-1 text-balance text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[44px] xl:text-[48px]">
              Transforming Ideas Into Digital Products That Matter
            </h1>

            <p className="rise rise-2 mt-4 text-[15px] leading-relaxed text-[#cce2e3] sm:text-base">
              Tribicx is a full-service digital agency helping brands grow
              through high-performance web applications, intuitive UI/UX design,
              and custom software built to scale.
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

            <p className="rise rise-4 mt-7 text-[13px] font-medium text-accent">
              Trusted by 50+ SaaS startups &amp; enterprises
            </p>
          </div>

          {/* Right column: clean 3-frame showcase of AI mobile, SaaS web, and client app work */}
          <div className="rise rise-2 grid h-[320px] grid-cols-2 grid-rows-2 gap-3 sm:h-[410px] sm:gap-4 lg:h-[460px]">
            {showcaseItems.map((item) => (
              <Link
                key={item.src}
                href={item.href}
                aria-label={`Explore ${item.label}`}
                className={`group relative overflow-hidden rounded-2xl border border-white/12 bg-[#041417] ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 27vw, 50vw"
                  className={`object-cover ${item.objectPos} transition-transform duration-500 group-hover:scale-[1.04]`}
                />
              </Link>
            ))}
          </div>
        </div>
      </HeroFade>
    </section>
  );
}
