import Image from "next/image";
import { Play } from "lucide-react";

const poster = "/assets/img/saas/video-poster.webp";
// Set this to play a real video, e.g. "/assets/video/saas.mp4"
const video = "";

export default function SaasVideo() {
  return (
    <section className="bg-white text-black">
      <div className="container-x pb-12 lg:pb-16">
        <h2 className="max-w-[620px] text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
          With Tribicx business success is a by-product
        </h2>
        <p className="mt-5 text-base leading-relaxed text-black/80">
          See how we work with our clients, from first idea to launch.
        </p>

        <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-lg bg-black md:aspect-[1280/600]">
          {video ? (
            <video src={video} poster={poster} controls preload="none" className="h-full w-full object-cover" />
          ) : (
            <>
              <Image
                src={poster}
                alt="Client talking with a consultant across a desk"
                fill
                sizes="100vw"
                className="object-cover"
              />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 flex size-[70px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/60 backdrop-blur-sm"
              >
                <Play size={26} className="ml-1 fill-black text-black" />
              </span>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
