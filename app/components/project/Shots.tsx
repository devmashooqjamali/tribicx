import Image from "next/image";
import type { Project } from "../../lib/projects";
import mockupSizes from "../../lib/mockup-sizes.json";

// Width and height of each picture, from npm run mockup-sizes. A missing one only causes a small jump while it loads.
const sizeOf = (src: string) => (mockupSizes as Record<string, number[]>)[src] ?? [1600, 1200];

/** All pictures of a project, the main one first */
export const getMockups = ({ image, gallery }: Project) => (gallery?.length ? gallery : [image]);

type MockupProps = { src: string; alt: string; sizes: string; preload?: boolean; className?: string };

/** A picture in its own shape, unless className gives it a fixed one (aspect-*), which it then fills without stretching */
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
      className={`block h-auto w-full rounded-2xl object-cover bg-[#e9ecef] md:rounded-3xl ${className}`}
    />
  );
}

// Columns that leave no empty space in the last row on desktop. Two pictures stay the size of three in a row.
const galleryColumns: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2 lg:mx-auto lg:max-w-[904px]",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

type GalleryProps = { srcs: string[]; title: string; crop: boolean };

/** Pictures in a grid, all the same size. Without `crop` each keeps its own shape. */
export function MockupGallery({ srcs, title, crop }: GalleryProps) {
  return (
    <div className={`grid items-start gap-5 md:gap-6 ${galleryColumns[srcs.length] ?? "sm:grid-cols-2 lg:grid-cols-3"}`}>
      {srcs.map((src) => (
        <Mockup
          key={src}
          src={src}
          alt={`${title} design`}
          sizes={srcs.length === 1 ? "100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
          className={crop ? "aspect-[3/4]" : ""}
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
