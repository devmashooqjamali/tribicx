import Link from "next/link";
import { ArrowRight, ChartColumn, Cloud, CreditCard, Layers, Palette, Plug, type LucideIcon } from "lucide-react";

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
    <section className="bg-white text-black">
      <div className="container-x py-16 lg:py-20">
        <div className="mx-auto max-w-[640px] text-center">
          <p className="text-lg text-[#0d7a76] md:text-2xl">
            <span className="font-bold">What</span> You Get
          </p>
          <h2 className="mt-5 text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
            Everything to Launch Your SaaS product
          </h2>
          <p className="mt-5 text-base leading-relaxed text-black/80">
            From the first wireframe to a live product, all in one team.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-10">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Link
                href="/contact#contact-form"
                className="card-lift group flex h-full min-h-[240px] flex-col rounded-lg border border-[#0d7a76]/40 p-5 hover:border-[#0d7a76]"
              >
                <span className="flex size-[42px] items-center justify-center rounded-md bg-[#0d7a76] text-white">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-medium">{title}</h3>
                <p className="mt-2 text-base leading-snug text-black/80">{text}</p>
                <ArrowRight
                  size={22}
                  aria-hidden="true"
                  className="ml-auto mt-auto text-[#0d7a76] transition-transform group-hover:translate-x-1"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
