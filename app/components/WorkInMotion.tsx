import Image from "next/image";

export default function WorkInMotion() {
  return (
    <section className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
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

        <div
          className="relative mt-12 overflow-hidden rounded-2xl"
          style={{ aspectRatio: "1280 / 650" }}
        >
          <Image
            src="/assets/img/work/work-in-motion.webp"
            alt="Creator recording a podcast at her desk with a laptop"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
