import Image from "next/image";
import CountUp from "../CountUp";
import type { ServiceView } from "../ServicePageView";
import { darkBg, h2, pad, section } from "./styles";

type Props = { view: ServiceView; variant: "centered" | "panel" | "split" | "statement" | "band" };

/** Figures, or who the service is for on pages that have no figures */
function Facts({ view, dark = false, className = "" }: { view: ServiceView; dark?: boolean; className?: string }) {
  const { stats, audience } = view.overview;
  const line = dark ? "border-white/20" : "border-black/12";
  if (stats) {
    return (
      <dl className={`grid grid-cols-2 gap-x-6 gap-y-8 ${className}`}>
        {stats.map((s) => (
          <div key={s.label} className={`flex flex-col-reverse justify-end border-t pt-5 ${line}`}>
            <dt className={`mt-2 text-base ${dark ? "text-white/70" : "text-black/65"}`}>{s.label}</dt>
            <dd className={`text-[40px] font-semibold leading-none tracking-[-0.03em] tabular-nums lg:text-[52px] ${dark ? "text-accent" : "text-[#0b5f5c]"}`}>
              <CountUp value={s.value} />
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  if (!audience?.length) return null;
  return (
    <ul className={`grid gap-6 ${className}`}>
      {audience.map((a) => (
        <li key={a.title} className={`border-t pt-5 text-left ${line}`}>
          <p className="text-xl font-semibold">{a.title}</p>
          <p className={`mt-2 text-base leading-relaxed ${dark ? "text-white/70" : "text-black/65"}`}>{a.text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Overview({ view, variant }: Props) {
  const { heading, text } = view.overview;

  if (variant === "centered") {
    return (
      <section id="overview" className={`${section} bg-white text-black`}>
        <div className={`container-x text-center ${pad}`}>
          <h2 className={`mx-auto max-w-[18ch] ${h2}`}>{heading}</h2>
          <p className="mx-auto mt-7 max-w-[60ch] text-lg leading-relaxed text-black/70 lg:text-[22px]">{text}</p>
          <Facts view={view} className={`mt-14 lg:mt-20 ${view.overview.stats ? "lg:grid-cols-4" : "sm:grid-cols-3"}`} />
        </div>
      </section>
    );
  }

  // Heading, then the text at a large size across the page
  if (variant === "statement") {
    return (
      <section id="overview" className={`${section} bg-[#f4f8f8] text-black`}>
        <div className={`container-x ${pad}`}>
          <h2 className={`max-w-[22ch] ${h2}`}>{heading}</h2>
          <p className="mt-8 max-w-[52em] text-xl leading-relaxed text-black/75 lg:text-[26px]">{text}</p>
          <Facts view={view} className="mt-14 sm:grid-cols-3" />
        </div>
      </section>
    );
  }

  // Text on one side, the photo running off the other edge of the screen
  if (variant === "band") {
    return (
      <section id="overview" className={`${section} grid bg-white text-black lg:grid-cols-2`}>
        <div className="container-x flex flex-col justify-center py-20 lg:min-h-[600px] lg:py-24">
          <h2 className={`max-w-[17ch] ${h2}`}>{heading}</h2>
          <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-black/70">{text}</p>
          <Facts view={view} className="mt-10" />
        </div>
        <div className="relative min-h-[320px]">
          <Image
            src={view.photos?.hero ?? view.banner.image}
            alt={view.photos?.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>
    );
  }

  if (variant === "panel") {
    const facts = view.overview.stats || view.overview.audience?.length;
    return (
      <section id="overview" className={`${section} bg-white`}>
        <div className={`container-x ${pad}`}>
          <div className="grid gap-12 rounded-[28px] px-6 py-12 text-white sm:px-10 lg:grid-cols-2 lg:gap-20 lg:p-16" style={{ background: darkBg }}>
            <div>
              <h2 className={h2}>{heading}</h2>
              <p className="mt-6 max-w-[54ch] text-lg leading-relaxed text-white/75">{text}</p>
            </div>
            {facts ? (
              <Facts view={view} dark className="content-center" />
            ) : (
              <div className="relative min-h-[280px] overflow-hidden rounded-[20px]">
                <Image src={view.photos?.hero ?? view.banner.image} alt={view.photos?.alt ?? ""} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="overview" className={`${section} bg-[#f4f8f8] text-black`}>
      <div className={`container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20 ${pad}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
          <Image
            src={view.photos?.hero ?? view.banner.image}
            alt={view.photos?.alt ?? ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2 className={h2}>{heading}</h2>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-black/70">{text}</p>
          <Facts view={view} className="mt-10" />
        </div>
      </div>
    </section>
  );
}
