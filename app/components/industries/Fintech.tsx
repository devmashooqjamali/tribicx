import { ArrowDownLeft, ArrowUpRight, BellRing, ChartCandlestick, FileCheck, ShieldCheck, UserCheck, WalletCards } from "lucide-react";
import type { Industry } from "../../lib/industries";
import { standardsByName } from "../../lib/standards";
import Navbar from "../Navbar";
import { backgrounds } from "../ServiceHero";
import { h2 } from "../service/styles";
import Contribution from "./Contribution";
import { Actions, h1, h3, Photo, Work, wrap } from "./parts";

/* Fintech: dark all the way, precise, with a drawn account panel and a bento grid. */

const ledger = [
  { name: "Card payment", note: "Approved", amount: "- 48.20", out: true },
  { name: "Transfer received", note: "Settled", amount: "+ 1,250.00", out: false },
  { name: "Subscription", note: "Approved", amount: "- 12.00", out: true },
  { name: "Refund", note: "Settled", amount: "+ 36.50", out: false },
];

const flow = [
  { step: "Request", happens: "The customer starts a payment", check: "Session, device and limits are checked" },
  { step: "Verify", happens: "The customer confirms who they are", check: "Two-factor sign-in or a biometric check" },
  { step: "Authorise", happens: "The payment provider approves it", check: "Card data never touches your servers" },
  { step: "Record", happens: "The balance updates once", check: "Every change is written to an audit log" },
  { step: "Reconcile", happens: "Your records match the provider's", check: "Differences are flagged for your team" },
];

export default function Fintech({ industry }: { industry: Industry }) {
  const tile = "rounded-[24px] border border-white/12 bg-white/[0.05] p-8 lg:p-9";
  return (
    <>
      <section data-no-reveal className="overflow-hidden text-white" style={{ background: backgrounds.grid }}>
        <Navbar theme="transparent" />
        <div className="container-x grid items-center gap-14 pb-16 pt-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:pb-28 lg:pt-14">
          <div>
            <h1 className={`rise ${h1}`}>Financial products that feel simple and stay secure</h1>
            <p className="rise rise-2 mt-7 max-w-[50ch] text-lg leading-relaxed text-white/75">
              Tribicx designs and builds payment products, wallets, trading tools and dashboards, with security planned from the first sprint.
            </p>
            <Actions className="mt-10" />
          </div>
          {/* Drawn account panel */}
          <div aria-hidden="true" className="rise rise-3 rounded-[28px] border border-white/15 bg-[#0a2424] p-6 shadow-[0_40px_90px_-40px_rgba(61,250,252,0.45)] sm:p-8">
            <p className="text-base text-white/70">Available balance</p>
            <p className="mt-2 text-[40px] font-semibold leading-none tracking-[-0.03em] tabular-nums sm:text-[52px]">$8,426.30</p>
            <svg viewBox="0 0 400 90" className="mt-7 w-full" fill="none">
              <path d="M0 74 C40 70 55 48 92 54 S150 78 188 58 240 22 278 34 340 40 400 8 V90 H0Z" fill="#3dfafc" fillOpacity="0.1" />
              <path d="M0 74 C40 70 55 48 92 54 S150 78 188 58 240 22 278 34 340 40 400 8" stroke="#3dfafc" strokeWidth="2.5" />
            </svg>
            <div className="mt-5">
              {ledger.map((l) => (
                <div key={l.name} className="flex items-center gap-4 border-t border-white/10 py-3.5">
                  <span className={`grid h-9 w-9 place-items-center rounded-full ${l.out ? "bg-white/10" : "bg-accent/15 text-accent"}`}>
                    {l.out ? <ArrowUpRight size={18} /> : <ArrowDownLeft size={18} />}
                  </span>
                  <span className="flex-1">
                    <span className="block font-medium">{l.name}</span>
                    <span className="block text-sm text-white/60">{l.note}</span>
                  </span>
                  <span className={`font-medium tabular-nums ${l.out ? "" : "text-accent"}`}>{l.amount}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Contribution industry={industry} layout="cards" dark className="bg-[#061a1a]" />

      {/* Bento */}
      <section className="bg-[#041111] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>What we build for finance teams</h2>
          <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            <li className="relative min-h-[380px] overflow-hidden rounded-[24px] md:col-span-2 lg:row-span-2">
              <Photo name="fintech-trading" sizes="(min-width: 768px) 50vw, 100vw" className="absolute! inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041111] via-[#041111]/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-8 lg:p-10">
                <ChartCandlestick size={30} strokeWidth={1.6} aria-hidden="true" className="text-accent" />
                <h3 className="mt-5 text-[28px] font-semibold leading-tight tracking-[-0.02em] lg:text-[36px]">Trading and market tools</h3>
                <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-white/85">We turn live signals, charts and performance history into screens a trader can read at a glance.</p>
              </div>
            </li>
            <li className={`${tile} md:col-span-2`}>
              <WalletCards size={28} strokeWidth={1.6} aria-hidden="true" className="text-accent" />
              <h3 className={`mt-6 ${h3}`}>Wallets and payments</h3>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-white/75">We connect cards, transfers, escrow and payouts through certified payment providers.</p>
            </li>
            <li className={tile}>
              <UserCheck size={28} strokeWidth={1.6} aria-hidden="true" className="text-accent" />
              <h3 className={`mt-6 ${h3}`}>Identity checks</h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">We connect your KYC provider to a sign-up people can finish.</p>
            </li>
            <li className={tile}>
              <BellRing size={28} strokeWidth={1.6} aria-hidden="true" className="text-accent" />
              <h3 className={`mt-6 ${h3}`}>Instant alerts</h3>
              <p className="mt-3 text-base leading-relaxed text-white/75">We set up alerts, so customers know about a payment as it happens.</p>
            </li>
            <li className={`${tile} flex flex-col gap-5 md:col-span-2 lg:col-span-4 lg:flex-row lg:items-center lg:gap-10`}>
              <FileCheck size={28} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-accent" />
              <h3 className={`shrink-0 ${h3}`}>Reports and back office</h3>
              <p className="text-base leading-relaxed text-white/75">We build approvals, limits, commissions and exports for the team that runs the product every day.</p>
            </li>
          </ul>
        </div>
      </section>

      {/* A payment, step by step */}
      <section className="bg-[#061a1a] text-white">
        <div className={wrap}>
          <h2 className={`max-w-[20ch] ${h2}`}>How we protect a payment at every step</h2>
          <div className="mt-12 hidden grid-cols-[0.8fr_1.2fr_1.4fr] gap-10 pb-4 text-base text-white/60 md:grid lg:mt-16">
            <span>Step</span><span>What happens</span><span>What protects it</span>
          </div>
          <ol className="mt-10 border-b border-white/15 md:mt-0">
            {flow.map((f) => (
              <li key={f.step} className="grid gap-2 border-t border-white/15 py-6 md:grid-cols-[0.8fr_1.2fr_1.4fr] md:items-center md:gap-10">
                <h3 className={h3}>{f.step}</h3>
                <p className="text-lg text-white/75">{f.happens}</p>
                <p className="flex items-start gap-3 text-lg text-accent">
                  <ShieldCheck size={22} strokeWidth={1.6} aria-hidden="true" className="mt-0.5 shrink-0" /> {f.check}
                </p>
              </li>
            ))}
          </ol>
          <dl className="mt-14 grid gap-8 sm:grid-cols-3 lg:mt-20 lg:gap-14">
            {["PCI DSS", "SOC 2", "OWASP Top 10"].map((name) => (
              <div key={name} data-reveal>
                <dt className="text-xl font-semibold">{name}</dt>
                <dd className="mt-2 text-base leading-relaxed text-white/70">{standardsByName[name].how}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 max-w-[70ch] text-base leading-relaxed text-white/60">
            These are standards we build around, not certifications we hold. When you need a formal audit, we prepare your product for it.
          </p>
        </div>
      </section>

      <Work industry={industry} layout="feature" dark />
    </>
  );
}
