import Link from "next/link";
import { ArrowUpRight, Bell, ChartColumn, Cloud, CreditCard, Database, House, Layers, LayoutDashboard, Plug, Settings, Users } from "lucide-react";
import { saasProducts } from "../../lib/saasProducts";
import { projects } from "../../lib/projects";
import Image from "next/image";
import Navbar from "../Navbar";
import { h2, ease } from "../service/styles";
import { h1, h3, wrap } from "../industries/parts";
import { Buttons } from "./parts";

/* SaaS products: a drawn product window rises out of a teal hero, then the product is taken apart layer by layer. */

const layers = [
  { icon: LayoutDashboard, title: "Interface", text: "Clear screens and onboarding that help a new user get started without a call.", tone: "bg-[#3dfafc] text-[#041111]" },
  { icon: Users, title: "Accounts and teams", text: "Sign-up, roles and workspaces, with the data of every customer kept separate.", tone: "bg-[#8fd6d1] text-[#041111]" },
  { icon: CreditCard, title: "Billing", text: "Plans, free trials, invoices and recurring payments.", tone: "bg-[#0d7a76] text-white" },
  { icon: Plug, title: "Integrations and AI", text: "Connections to the tools your customers use, and automation for repeated work.", tone: "bg-[#0b5350] text-white" },
  { icon: Cloud, title: "Cloud", text: "Hosting, backups and monitoring that are ready for more users.", tone: "bg-[#0a3230] text-white" },
];

const phases = [
  { title: "Launch", text: "The first paying customers", items: ["Core features", "Sign-up and billing", "Basic analytics", "Help pages"] },
  { title: "Learn", text: "What people really use", items: ["Product analytics", "Feedback inside the app", "Better onboarding", "Faster releases"] },
  { title: "Scale", text: "More customers, same calm", items: ["Teams and permissions", "Public API", "Usage limits and plans", "Stronger infrastructure"] },
];

const proof = ["click-to-integrate", "kajnow", "mapalu"].flatMap((slug) => projects.find((p) => p.slug === slug) ?? []);
const bars = [38, 52, 44, 66, 58, 74, 69, 86, 78, 94];

export default function Saas() {
  return (
    <>
      <section data-no-reveal className="overflow-hidden text-white" style={{ background: "linear-gradient(180deg, #0a5f5c 0%, #0d7a76 55%, #12918c 100%)" }}>
        {/* The teal letters of the logo do not show on teal, so it is all white here */}
        <div className="[&_a[aria-label='Tribicx_home']_img]:brightness-0 [&_a[aria-label='Tribicx_home']_img]:invert"><Navbar theme="transparent" /></div>
        <div className="container-x pt-8 lg:pt-14">
          <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
            <h1 className={`rise ${h1}`}>SaaS products that drive growth</h1>
            <div>
              <p className="rise rise-2 max-w-[46ch] text-lg leading-relaxed text-white/95">
                We design, build and run software that your customers pay for every month, from the first screen to the cloud behind it.
              </p>
              <Buttons
                solid
                className="rise rise-3 mt-8"
                actions={[{ label: "Schedule a Meeting", href: "/schedule-meeting" }, { label: "View Our Work", href: "/portfolio" }]}
              />
            </div>
          </div>

          {/* Drawn product window */}
          <div aria-hidden="true" className="rise rise-4 mt-14 flex h-[380px] overflow-hidden rounded-t-[24px] bg-white text-black shadow-[0_-20px_90px_-20px_rgba(4,17,17,0.6)] lg:mt-20 lg:h-[500px]">
            <div className="hidden w-[210px] shrink-0 bg-[#061a1a] p-6 text-white/70 md:block">
              <span className="flex items-center gap-2.5 text-lg font-semibold text-white"><Layers size={22} className="text-accent" /> Your SaaS</span>
              <span className="mt-9 grid gap-2 text-[15px]">
                {[[House, "Overview"], [Users, "Customers"], [CreditCard, "Billing"], [ChartColumn, "Reports"], [Settings, "Settings"]].map(([Icon, label], i) => {
                  const I = Icon as typeof House;
                  return <span key={label as string} className={`flex items-center gap-3 rounded-lg px-3 py-2.5 ${i === 0 ? "bg-white/12 text-white" : ""}`}><I size={18} /> {label as string}</span>;
                })}
              </span>
            </div>
            <div className="min-w-0 flex-1 bg-[#f4f8f8] p-5 lg:p-8">
              <div className="flex items-center justify-between">
                <span className="text-xl font-semibold lg:text-2xl">Overview</span>
                <span className="grid h-10 w-10 place-items-center rounded-full bg-white"><Bell size={18} /></span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
                {[["Active customers", "1,284"], ["Monthly revenue", "$24,600"], ["Trials", "96"]].map(([k, v], i) => (
                  <span key={k} className={`rounded-2xl bg-white p-4 lg:p-5 ${i === 2 ? "hidden lg:block" : ""}`}>
                    <span className="block text-sm text-black/65">{k}</span>
                    <span className="mt-1.5 block text-2xl font-semibold tracking-[-0.02em] tabular-nums lg:text-[32px]">{v}</span>
                  </span>
                ))}
              </div>
              <div className="mt-4 rounded-2xl bg-white p-5 lg:p-6">
                <span className="text-base font-medium">Growth by month</span>
                <span className="mt-5 flex h-[170px] items-end gap-2 lg:h-[230px] lg:gap-4">
                  {bars.map((b, i) => <span key={i} className={`flex-1 rounded-t-md ${i === bars.length - 1 ? "bg-[#0d7a76]" : "bg-[#b9dedb]"}`} style={{ height: `${b}%` }} />)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layers */}
      <section className="bg-[#041111] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[18ch] ${h2}`}>Every layer, built by one team</h2>
          <ul className="mt-12 lg:mt-20">
            {layers.map((l, i) => (
              // Each layer lies a little further in than the one above it
              <li key={l.title} className={`${["lg:mr-[20%]", "lg:ml-[5%] lg:mr-[15%]", "lg:mx-[10%]", "lg:ml-[15%] lg:mr-[5%]", "lg:ml-[20%]"][i]} mb-3 grid gap-3 rounded-[20px] p-7 md:grid-cols-[40px_0.9fr_1.3fr] md:items-center md:gap-6 lg:px-9 lg:py-8 ${l.tone}`}>
                <l.icon size={30} strokeWidth={1.6} aria-hidden="true" />
                <h3 className="text-[26px] font-semibold leading-tight tracking-[-0.02em]">{l.title}</h3>
                <p className="text-base leading-relaxed lg:text-lg">{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Phases */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>A product is never finished on launch day</h2>
          <ol className="mt-12 grid lg:mt-16 lg:grid-cols-3">
            {phases.map((p, i) => (
              <li key={p.title} className={`border-t border-black/15 py-9 lg:border-t-0 lg:py-2 ${i ? "lg:border-l lg:pl-12" : ""} ${i < 2 ? "lg:pr-12" : ""}`}>
                <h3 className="text-[36px] font-semibold leading-none tracking-[-0.03em] text-[#0d7a76] lg:text-[48px]">{p.title}</h3>
                <p className="mt-3 text-lg font-medium">{p.text}</p>
                <p className="mt-7 grid gap-3 text-lg text-black/70">
                  {p.items.map((t) => <span key={t}>{t}</span>)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Our products */}
      <section className="bg-[#d6ebe8] text-black">
        <div className={`${wrap} grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div>
            <h2 className={h2}>Our ready-made products</h2>
            <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-black/75">Start from something that already works, then shape it around your business.</p>
          </div>
          <ul className="border-b border-black/20">
            {saasProducts.map((p) => (
              <li key={p.slug}>
                <Link href={`/saas-product/${p.slug}`} className="group flex items-center gap-5 border-t border-black/20 py-7">
                  <Database size={24} strokeWidth={1.6} aria-hidden="true" className="text-[#0b5f5c]" />
                  <span className="flex-1 text-[26px] font-semibold leading-tight tracking-[-0.02em] transition-colors group-hover:text-[#0b5f5c] lg:text-[34px]">{p.name}</span>
                  <ArrowUpRight size={28} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Proof */}
      <section className="bg-white text-black">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>Platforms we have built for clients</h2>
          <ul className="mt-12 grid gap-x-6 gap-y-12 lg:mt-16 lg:grid-cols-3">
            {proof.map((p) => (
              <li key={p.slug}>
                <Link href={`/portfolio/${p.slug}`} className="group block rounded-[22px]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#e9ecef]">
                    <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className={`object-cover transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none ${ease}`} />
                  </div>
                  <h3 className={`mt-5 ${h3} group-hover:text-[#0d7a76]`}>{p.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-black/70">{p.headline}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
