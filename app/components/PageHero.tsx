import Image from "next/image";
import Link from "next/link";
import ButtonArrow from "./ButtonArrow";
import HeroFade from "./HeroFade";
import Navbar from "./Navbar";

type HeroLink = { label: string; href: string };

type Props = {
  /** Use a photo that is already dark. If its left side is still bright, turn on shade. */
  image: string;
  tagline: string;
  title: string;
  text: string;
  /** Gives the title more room, for longer lines */
  wide?: boolean;
  /** Darkens the left side so the text stays readable */
  shade?: boolean;
  button?: HeroLink;
  secondButton?: HeroLink;
};

/** Top of an inner page: navbar, heading and button over a full-width photo. */
export default function PageHero({
  image,
  tagline,
  title,
  text,
  wide = false,
  shade = false,
  button = { label: "Schedule a Free Consultation", href: "/schedule-meeting" },
  secondButton,
}: Props) {
  return (
    <div className="relative overflow-hidden bg-black text-white">
      <Image src={image} alt="" fill preload sizes="100vw" className="hero-zoom object-cover" />
      {shade && <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />}

      <div className="relative">
        <Navbar theme="transparent" />
        <HeroFade className="container-x pb-16 pt-8 lg:pb-20 lg:pt-11">
          <p className="rise rise-down text-base font-medium text-accent">{tagline}</p>
          <h1 className={`rise rise-1 mt-4 whitespace-pre-line text-4xl font-medium leading-none sm:text-5xl lg:text-[64px] ${
              wide ? "max-w-[760px]" : "max-w-[560px]"
            }`}>
            {title}
          </h1>
          <p className="rise rise-2 mt-6 max-w-[510px] text-base leading-relaxed text-white/80">{text}</p>
          <div className="rise rise-3 mt-9 flex flex-wrap gap-4">
            <Link
              href={button.href}
              className="btn-gradient inline-flex h-[52px] items-center gap-2.5 rounded-lg px-8 font-medium text-white"
            >
              {button.label} <ButtonArrow />
            </Link>
            {secondButton && (
              <Link
                href={secondButton.href}
                className="inline-flex h-[52px] items-center gap-2.5 rounded-lg border border-white/80 px-8 font-medium text-white btn-outline"
              >
                {secondButton.label} <ButtonArrow />
              </Link>
            )}
          </div>
        </HeroFade>
      </div>
    </div>
  );
}
