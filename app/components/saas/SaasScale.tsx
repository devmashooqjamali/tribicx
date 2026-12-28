import Image from "next/image";
import { Handshake, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { h2, pad } from "../service/styles";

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
      <div className={`container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16 ${pad}`}>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[#e9ecef] lg:col-span-5 lg:aspect-[522/644]">
          <Image
            src="/assets/img/saas/coding.webp"
            alt="Developer writing code on a laptop"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-7">
          <h2 className={h2}>We build SaaS that scales</h2>
          <ul className="mt-10 border-b border-black/12">
            {points.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-6 border-t border-black/12 py-7">
                <Icon size={28} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-[#0d7a76]" />
                <div>
                  <h3 className="text-xl font-semibold leading-tight">{title}</h3>
                  <p className="mt-2 max-w-[56ch] text-base leading-relaxed text-black/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
