import ProcessSteps from "./ProcessSteps";
import { h2, pad } from "./service/styles";

type Props = { heading: string; text?: string; items: { title: string; text: string }[] };

/** Heading on the left, numbered steps on the right, on a dark background. */
export default function StepsSection({ heading, text, items }: Props) {
  return (
    <section className="bg-[#061a1a] text-white">
      <div className={`container-x grid gap-14 lg:grid-cols-12 lg:gap-16 ${pad}`}>
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className={h2}>{heading}</h2>
            {text && <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-white/70">{text}</p>}
          </div>
        </div>
        <div className="lg:col-span-7 lg:pt-2">
          <ProcessSteps items={items} />
        </div>
      </div>
    </section>
  );
}
