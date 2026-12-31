import HeroFade from "./HeroFade";
import Navbar from "./Navbar";
import { backgrounds } from "./ServiceHero";

type Props = {
  tone: "grid" | "corners";
  title: string;
  intro: string;
  /** Under the intro: points or a link */
  children: React.ReactNode;
  /** Id on the form, for links from other pages */
  formId: string;
  form: React.ReactNode;
};

/** Top of a page whose job is a form: the title and reasons on the left, the form on the right. */
export default function FormHero({ tone, title, intro, children, formId, form }: Props) {
    const key = process.env.RESEND_API_KEY?.trim();
console.log("Resend API Key:", key ? "Available" : "Not Available");
const isKeyAvailable = !!key;
console.log("Is Resend API Key available?", isKeyAvailable);
console.log("Resend API Key value:", key);
console.log("Resend API Key length:", form);
  return (
    <section className="relative overflow-hidden text-white" style={{ background: backgrounds[tone] }}>
      <Navbar theme="transparent" />
      <div className="container-x grid gap-12 pb-16 pt-8 lg:grid-cols-12 lg:gap-16 lg:pb-24 lg:pt-14">
        <HeroFade className="lg:col-span-6">
          <h1 className="hero-heading text-balance text-[42px] font-semibold leading-[1.02] tracking-[-0.04em] sm:text-[56px] lg:text-[60px] xl:text-[72px]">
            {title}
          </h1>
          <p className="rise rise-2 mt-7 max-w-[50ch] text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>
          <div className="rise rise-3">{children}</div>
        </HeroFade>
        <div id={formId} className="rise rise-3 scroll-mt-6 lg:col-span-6">
          {form}
        </div>
      </div>
    </section>
  );
}
