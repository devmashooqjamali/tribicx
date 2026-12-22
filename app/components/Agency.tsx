import Image from "next/image";

const images = [
  { src: "/assets/img/agency/agency-1.webp", alt: "Designer working on a brand identity at her desk" },
  { src: "/assets/img/agency/agency-2.webp", alt: "Developer coding on a laptop in a bean bag" },
  { src: "/assets/img/agency/agency-3.webp", alt: "Team reviewing a project together around a laptop" },
];

export default function Agency() {
  return (
    <section
      className="text-white"
      style={{
        // Black edges with a teal glow behind the heading and a stronger one at the bottom
        background:
          "radial-gradient(ellipse 60% 45% at 50% 100%, rgba(13,140,148,0.95) 0%, rgba(13,140,148,0) 100%)," +
          "radial-gradient(ellipse 45% 55% at 50% 20%, rgba(13,120,128,0.75) 0%, rgba(13,120,128,0) 100%)," +
          "linear-gradient(90deg, #000 0%, #03292d 30%, #05464c 50%, #03292d 70%, #000 100%)",
      }}
    >
      <div className="container-x py-12 lg:py-16">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="text-lg md:text-2xl">
            Full-Service <span className="font-bold">Digital Agency</span>
          </p>
          <h2 className="mt-5 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Creative Digital <span className="font-semibold">Solutions for Growth.</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/80">
            From branding and web design to WordPress, Shopify, development, and
            digital marketing, Tribicx delivers powerful solutions that
            strengthen your brand and drive real business growth.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {images.map((img) => (
            <div
              key={img.src}
              className="relative overflow-hidden rounded-lg"
              style={{ aspectRatio: "408 / 450" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
