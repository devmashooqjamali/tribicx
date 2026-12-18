import Image from "next/image";
import type { Project } from "../../lib/projects";

type Shot = { src?: string; position: string };

/** Pictures of a project. With only one image, different parts of it are shown. */
export function getShots({ image, gallery }: Project): Shot[] {
  if (gallery?.length) return gallery.map((src) => ({ src, position: "50% 50%" }));
  return ["50% 50%", "50% 25%", "50% 75%"].map((position) => ({ src: image, position }));
}

type Props = { shot: Shot; alt: string; sizes: string; className?: string };

/** Picture inside a dark, tablet-like frame */
export function FramedShot({ shot, alt, sizes, className = "" }: Props) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-[#111] p-2 md:rounded-3xl md:p-4 ${className}`}>
      <div className="relative h-full overflow-hidden rounded-lg bg-[#e9ecef]">
        {shot.src && (
          <Image
            src={shot.src}
            alt={alt}
            fill
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: shot.position }}
          />
        )}
      </div>
    </div>
  );
}

/** Three large pictures: the middle one is centered and the others show at the screen edges */
export function ShotSlider({ shots, title }: { shots: Shot[]; title: string }) {
  const row = [shots[1 % shots.length], shots[0], shots[2 % shots.length]];
  return (
    <div className="flex justify-center gap-4 overflow-hidden md:gap-12">
      {row.map((shot, i) => (
        <FramedShot
          key={i}
          shot={shot}
          alt={i === 1 ? `${title} design` : ""}
          sizes="82vw"
          className="aspect-[1180/750] w-[82vw] shrink-0"
        />
      ))}
    </div>
  );
}

/** Two rows of pictures that move in opposite directions */
export function ShotMarquee({ shots }: { shots: Shot[] }) {
  const half = [0, 1, 2, 3].map((i) => shots[i % shots.length]);
  return (
    <div aria-hidden="true" className="marquee-pause space-y-5 overflow-hidden md:space-y-12">
      {["marquee-left", "marquee-right"].map((direction) => (
        // The space is padding on each card, not a gap, so that moving by 50% loops without a jump
        <div key={direction} className={`marquee-track flex w-max ${direction}`}>
          {[...half, ...half].map((shot, i) => (
            <div key={i} className="pr-4 md:pr-9">
              <FramedShot shot={shot} alt="" sizes="(min-width: 768px) 640px, 300px" className="aspect-[640/405] w-[300px] md:w-[640px]" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
