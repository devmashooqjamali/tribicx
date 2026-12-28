import type { ServiceView } from "../ServicePageView";
import StairSteps from "./StairSteps";
import { darkBg, h2, pad, section } from "./styles";

type Props = { view: ServiceView; variant: "row" | "list" | "stairs" | "stack" };

/** Backgrounds of the stacked cards, from light to dark */
const stackColors = ["bg-[#e6f1f0] text-black", "bg-[#bfe0dd] text-black", "bg-[#0d7a76] text-white", "bg-[#061a1a] text-white"];

export default function Process({ view, variant }: Props) {
  const { heading, text, items } = view.process;
  const intro = text ?? "One team from the first workshop to launch day, with a working build to review at the end of every stage.";

  if (variant === "row") {
    return (
      <section id="process" className={`${section} bg-[#f4f8f8] text-black`}>
        <div className={`container-x ${pad}`}>
          <div className="mx-auto max-w-[820px] text-center">
            <h2 className={h2}>{heading}</h2>
            <p className="mx-auto mt-6 max-w-[56ch] text-lg leading-relaxed text-black/70">{intro}</p>
          </div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-0">
            {items.map((step, i) => (
              <li key={step.title} className="relative lg:pr-8">
                {/* Line to the next step */}
                {i < items.length - 1 && <span aria-hidden="true" className="absolute left-12 right-0 top-6 hidden h-px bg-[#0d7a76]/35 lg:block" />}
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[#0d7a76] font-semibold text-white">{i + 1}</span>
                <h3 className="mt-6 text-2xl font-semibold leading-tight">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-black/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  // Cards that pile up while the heading stays: each one stops a little below the one before
  if (variant === "stack") {
    return (
      <section id="process" className={`${section} bg-white text-black`}>
        <div className={`container-x grid gap-12 lg:grid-cols-12 lg:gap-16 ${pad}`}>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <h2 className={`max-w-[14ch] ${h2}`}>{heading}</h2>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-black/70">{intro}</p>
            </div>
          </div>
          <ol data-no-reveal className="grid gap-5 lg:col-span-7">
            {items.map((step, i) => (
              <li
                key={step.title}
                style={{ top: 112 + i * 24 }}
                className={`flex min-h-[240px] flex-col justify-between gap-10 rounded-[28px] p-8 lg:sticky lg:min-h-[320px] lg:p-11 ${stackColors[Math.min(i, stackColors.length - 1)]}`}
              >
                <span className="text-lg font-semibold">Step {i + 1}</span>
                <div>
                  <h3 className="text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[40px]">{step.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-lg leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  // Cards that come in as stairs and line up on scroll
  if (variant === "stairs") {
    return (
      <section id="process" className={`${section} text-white`} style={{ background: darkBg }}>
        <div className={`container-x ${pad}`}>
          <h2 className={`max-w-[16ch] ${h2}`}>{heading}</h2>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-white/85">{intro}</p>
          <StairSteps items={items} />
        </div>
      </section>
    );
  }

  return (
    <section id="process" className={`${section} bg-white text-black`}>
      <div className={`container-x ${pad}`}>
        <h2 className={h2}>{heading}</h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-black/70">{intro}</p>
        <ol className="mt-12 border-b border-black/12 lg:mt-16">
          {items.map((step, i) => (
            <li key={step.title} className="grid gap-2 border-t border-black/12 py-8 sm:grid-cols-[72px_1fr] lg:grid-cols-[120px_1fr_1.2fr] lg:items-baseline lg:gap-8 lg:py-10">
              <span className="text-4xl font-semibold leading-none tracking-[-0.03em] text-[#0d7a76] lg:text-[56px]">{i + 1}</span>
              <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.015em] lg:text-[36px]">{step.title}</h3>
              <p className="text-base leading-relaxed text-black/70 sm:col-start-2 lg:col-start-3 lg:text-lg">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
