import {
  siExpress,
  siFigma,
  siFlutter,
  siLaravel,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siReact,
  siShopify,
  siTailwindcss,
  siTypescript,
  siWix,
  siWoocommerce,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

// Edit these lists to change which logos show in each row.
const rowOne: SimpleIcon[] = [
  siWoocommerce,
  siShopify,
  siWix,
  siFlutter,
  siWordpress,
  siFigma,
  siNextdotjs,
];

const rowTwo: SimpleIcon[] = [
  siReact,
  siNodedotjs,
  siMongodb,
  siExpress,
  siLaravel,
  siPhp,
  siMysql,
  siTypescript,
  siTailwindcss,
];

function Logo({ icon }: { icon: SimpleIcon }) {
  return (
    <li className="flex w-[170px] shrink-0 flex-col items-center justify-center gap-2 text-[#4d4d4d] transition-colors hover:text-[#0d7a76]">
      <svg viewBox="0 0 24 24" className="h-12 w-12 fill-current" role="img" aria-label={icon.title}>
        <path d={icon.path} />
      </svg>
      <span className="text-sm font-medium">{icon.title}</span>
    </li>
  );
}

function MarqueeRow({ icons, reverse = false }: { icons: SimpleIcon[]; reverse?: boolean }) {
  return (
    <div className="marquee-mask overflow-hidden">
      {/* Rendered 4 times: half the track (2 copies) is wider than any screen, so the loop has no gap */}
      <ul className={`marquee-track flex w-max ${reverse ? "marquee-right" : "marquee-left"}`}>
        {[...icons, ...icons, ...icons, ...icons].map((icon, i) => (
          <Logo key={i} icon={icon} />
        ))}
      </ul>
    </div>
  );
}

export default function TechStack() {
  return (
    <section id="tech-stack" className="bg-white text-black">
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-[940px] text-center">
          <p className="text-lg text-[#0d7a76] md:text-2xl">
            <span className="font-bold">OUR TECHNOLOGY</span> STACK
          </p>
          <h2 className="mt-5 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            Our Technology Stack: Powering Innovation
          </h2>
          <p className="mt-6 text-base leading-relaxed text-black/80">
            We leverage the most reliable and cutting edge technologies to build
            scalable, high-performance digital solutions tailored to your
            business needs.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-12">
          <MarqueeRow icons={rowOne} />
          <MarqueeRow icons={rowTwo} reverse />
        </div>
      </div>
    </section>
  );
}
