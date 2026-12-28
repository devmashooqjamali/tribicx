import { ChartColumn, Cloud, CreditCard, Layers, Palette, Plug, type LucideIcon } from "lucide-react";
import { darkBg, h2, pad } from "../service/styles";

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Layers,
    title: "Multi-Tenant Architecture",
    text: "One secure codebase that serves all your customers and keeps their data separate.",
  },
  {
    icon: CreditCard,
    title: "Subscriptions & Payments",
    text: "Plans, free trials, invoices, and recurring payments built into your product.",
  },
  {
    icon: ChartColumn,
    title: "Product Analytics",
    text: "Clear dashboards that show how people use your product and where to improve.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    text: "Simple, modern screens and onboarding that help new users get started fast.",
  },
  {
    icon: Plug,
    title: "API & Integrations",
    text: "Connect your product with the tools your customers already use every day.",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    text: "Reliable hosting and deployment that is ready to grow with your user base.",
  },
];

export default function SaasFeatures() {
  return (
    <section className="text-white" style={{ background: darkBg }}>
      <div className={`container-x ${pad}`}>
        <h2 className={`max-w-[820px] ${h2}`}>Everything to launch your SaaS product</h2>
        <p className="mt-6 text-lg leading-relaxed text-white/75">
          From the first wireframe to a live product, all in one team.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-[22px] border border-white/15 bg-white/[0.04] p-7">
              <Icon size={28} strokeWidth={1.5} aria-hidden="true" className="text-accent" />
              <h3 className="mt-8 text-xl font-semibold leading-tight">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
