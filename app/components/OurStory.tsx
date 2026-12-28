import Image from "next/image";
import { h2, pad } from "./service/styles";

export default function OurStory() {
  return (
    <section className="bg-white text-black">
      <div className={`container-x ${pad}`}>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <h2 className={`lg:col-span-5 ${h2}`}>From Aspirants to a Global Digital Partner</h2>
          <div className="space-y-6 text-lg leading-relaxed text-black/75 lg:col-span-7 lg:pt-2">
            <p className="text-[22px] font-medium leading-[1.45] text-black lg:text-[28px]">
              Tribicx has been helping businesses transform ideas into powerful
              digital assets that drive long-term and sustainable growth.
            </p>
            <p>
              We started as a small group of passionate creatives with a shared
              vision: to understand what modern businesses truly need to grow
              in the digital world. Over time, that passion evolved into a
              full-service digital agency offering UI/UX design, web
              development, and digital marketing under one roof.
            </p>
            <p>
              Working with businesses across diverse industries, we discovered a
              series of common challenges: unclear messaging, inefficient
              spending, and inconsistent results. At Tribicx, we address these
              gaps through a smarter, fully connected approach that brings
              strategy, design, and execution together.
            </p>
            <p>
              Our focus is on building clear direction, optimizing digital
              efforts, and delivering measurable growth. Today, we partner with
              brands of all sizes to transform ideas into meaningful digital
              success.
            </p>
          </div>
        </div>

        <div className="relative mt-14 aspect-[4/3] overflow-hidden rounded-[24px] bg-[#e9ecef] md:aspect-[1280/560] lg:mt-20">
          <Image
            src="/assets/img/about/office.webp"
            alt="Team working together in the office"
            fill
            sizes="(min-width: 1440px) 1280px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
