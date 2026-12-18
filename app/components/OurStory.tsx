import Image from "next/image";
import Link from "next/link";

const storyImage = "/assets/img/about/office.webp";

export default function OurStory() {
  return (
    <section className="bg-white text-black">
      <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-[522fr_720fr] lg:py-20">
        <div className="relative aspect-[522/597] overflow-hidden rounded-xl">
          <Image
            src={storyImage}
            alt="Team working together in the office"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="max-w-[630px]">
          <h2 className="text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            From Aspirants to a Global Digital Partner
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed text-black/80">
            <p>
              Tribicx has been helping businesses transform ideas into powerful
              digital assets that drive long-term and sustainable growth.
            </p>
            <p>
              We started as a small group of passionate creatives with a shared
              vision — to understand what modern businesses truly need to grow
              in the digital world. Over time, that passion evolved into a
              full-service digital agency offering UI/UX design, web
              development, and digital marketing under one roof.
            </p>
            <p>
              Working with businesses across diverse industries, we discovered a
              series of common challenges — unclear messaging, inefficient
              spending, and inconsistent results. At Tribicx, we address these
              gaps through a smarter, fully connected approach that brings
              strategy, design, and execution together. Our focus is on building
              clear direction, optimizing digital efforts, and delivering
              measurable growth. Today, we partner with brands of all sizes to
              transform ideas into meaningful digital success.
            </p>
          </div>
          <Link
            href="/contact#contact-form"
            className="mt-8 inline-flex rounded-md border border-[#0d7a76] px-8 py-3 font-medium btn-outline"
          >
            Claim Your Free Strategy
          </Link>
        </div>
      </div>
    </section>
  );
}
