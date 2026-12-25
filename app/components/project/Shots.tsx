import Image from "next/image";
import type { Project } from "../../lib/projects";
import mockupSizes from "../../lib/mockup-sizes.json";

// Width and height of each picture, from npm run mockup-sizes. A missing one only causes a small jump while it loads.
const sizeOf = (src: string) => (mockupSizes as Record<string, number[]>)[src] ?? [1600, 1200];

/** All pictures of a project, the main one first */
export const getMockups = ({ image, gallery }: Project) => (gallery?.length ? gallery : [image]);

type MockupProps = { src: string; alt: string; sizes: string; preload?: boolean; className?: string };

/** A picture in its own shape: never cropped, stretched or padded */
export function Mockup({ src, alt, sizes, preload, className = "" }: MockupProps) {
  const [width, height] = sizeOf(src);
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      preload={preload}
      className={`block h-auto w-full rounded-2xl bg-[#e9ecef] md:rounded-3xl ${className}`}
    />
  );
}

/** Pictures in columns, each in its own shape */
export function MockupGallery({ srcs, title }: { srcs: string[]; title: string }) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 md:gap-6 lg:columns-3">
      {srcs.map((src) => (
        <Mockup
          key={src}
          src={src}
          alt={`${title} design`}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="mb-5 break-inside-avoid md:mb-6"
        />
      ))}
    </div>
  );
}

/** Every picture at least once, repeated to fill a row of at least four */
const fillRow = (srcs: string[]) => Array.from({ length: Math.max(4, srcs.length) }, (_, i) => srcs[i % srcs.length]);

/** Two rows of pictures, all the same height, that move in opposite directions */
export function MockupMarquee({ srcs }: { srcs: string[] }) {
  const rows = [
    { direction: "marquee-left", half: fillRow(srcs) },
    { direction: "marquee-right", half: fillRow([...srcs].reverse()) },
  ];
  return (
    <div aria-hidden="true" className="marquee-pause space-y-5 overflow-hidden md:space-y-8">
      {rows.map(({ direction, half }) => (
        // The space is padding on each picture, not a gap, so that moving by 50% loops without a jump.
        // 7.5s per picture keeps the speed about the same however many pictures there are.
        <div key={direction} className={`marquee-track flex w-max ${direction}`} style={{ animationDuration: `${half.length * 7.5}s` }}>
          {[...half, ...half].map((src, i) => {
            const [width, height] = sizeOf(src);
            return (
              <div key={i} className="shrink-0 pr-4 md:pr-8">
                <Image
                  src={src}
                  alt=""
                  width={width}
                  height={height}
                  sizes="(min-width: 768px) 560px, 320px"
                  className="h-[240px] w-auto rounded-2xl bg-[#e9ecef] md:h-[400px] md:rounded-3xl"
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
