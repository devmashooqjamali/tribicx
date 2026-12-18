import Image from "next/image";
import { Handshake, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";

const points: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Rocket,
    title: "Tailored product strategy",
    text: "We plan features around your users and business goals, so you launch with what matters and grow from there.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    text: "Security, backups, and access control are part of the build from day one, not added later.",
  },
  {
    icon: Handshake,
    title: "Ongoing support",
    text: "After launch we keep improving your product with updates, monitoring, and new features as you grow.",
  },
];

export default function SaasScale() {
  return (
    <section className="bg-white text-black">
      <div className="container-x grid items-center gap-10 py-16 lg:grid-cols-[522fr_720fr] lg:py-20">
        <div className="relative aspect-[522/644] overflow-hidden rounded-lg">
          <Image
            src="/assets/img/saas/coding.webp"
            alt="Developer writing code on a laptop"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-lg text-[#0d7a76] md:text-2xl">
            Your Trusted <span className="font-bold">SaaS Development Partner</span>
          </p>
          <h2 className="mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl">
            <span className="font-semibold">We Build SaaS</span> That Scales
          </h2>
          <ul className="mt-9 space-y-5">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card-lift rounded-lg border border-[#0d7a76]/40 p-5">
                <div className="flex items-center gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md border border-[#0d7a76]/40 text-[#0d7a76]">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-medium uppercase">{title}</h3>
                </div>
                <p className="mt-3 text-base leading-snug text-black/80">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
