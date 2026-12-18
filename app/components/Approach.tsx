import Link from "next/link";
import { Layers, Target, Users, Zap, type LucideIcon } from "lucide-react";
import ScrollLine from "./ScrollLine";

type Card = { icon: LucideIcon; title: string; text: string };

// The Figma design repeats the same title and text on all four cards.
const title = "Fast Execution";
const text = "Rapid prototyping and iterative development for quick, efficient results.";

const leftCards: Card[] = [
  { icon: Zap, title, text },
  { icon: Target, title, text },
];
const rightCards: Card[] = [
  { icon: Layers, title, text },
  { icon: Users, title, text },
];

function CardColumn({ cards, className = "" }: { cards: Card[]; className?: string }) {
  return (
    <ul className={`flex flex-col gap-5 md:gap-[46px] ${className}`}>
      {cards.map(({ icon: Icon, title, text }, i) => (
        <li key={i} className="min-h-[217px] rounded-xl bg-[#1c1c1c] p-5 text-white">
          <span className="flex size-[50px] items-center justify-center rounded-full bg-[#0d7a76]">
            <Icon size={22} aria-hidden="true" />
          </span>
          <h3 className="mt-5 text-lg font-medium">{title}</h3>
          <p className="mt-3 text-base leading-snug text-white/80">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Approach() {
  return (
    <section className="bg-white text-black">
      <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-[minmax(0,410px)_minmax(0,690px)] lg:justify-between lg:py-20">
        <div>
          <h2 className="text-3xl font-medium leading-tight text-[#0d7a76] sm:text-4xl lg:text-5xl">
            Our Approach
          </h2>
          <p className="mt-5 text-base leading-relaxed text-black/80">
            Great digital products succeed when user needs and business goals
            work together. The best products are created by balancing user
            experience with business strategy, where user needs meet business
            goals.
          </p>
          <p className="mt-5 text-base leading-relaxed text-black/80">
            Our process combines research, strategy, collaboration, and
            execution to create digital products that are user-friendly,
            impactful, and built to scale.
          </p>
          <Link
            href="/schedule-meeting"
            className="btn-gradient mt-9 inline-flex rounded-md px-8 py-3.5 font-medium text-white"
          >
            Schedule My Call
          </Link>
        </div>

        {/* Two staggered card columns with a line between them */}
        <div className="grid gap-5 md:grid-cols-[1fr_8px_1fr] md:gap-x-8 xl:gap-x-10">
          <CardColumn cards={leftCards} className="md:pt-[135px]" />
          <ScrollLine className="hidden md:block" />
          <CardColumn cards={rightCards} />
        </div>
      </div>
    </section>
  );
}
