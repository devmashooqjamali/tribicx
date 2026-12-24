import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Bug,
  ClipboardCheck,
  Contrast,
  CreditCard,
  FingerprintPattern,
  Gauge,
  Globe,
  HeartPulse,
  LockKeyhole,
  Play,
  Radar,
  Scale,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

/*
  Security & Compliance, set as a spec sheet: a statement, an honest note,
  then the standards as a ruled list grouped in three columns.
  These are standards we design and build around, not certifications
  Tribicx holds, and the copy says so.
*/

type Group = {
  title: string;
  icon: LucideIcon;
  summary: string;
  standards: { name: string; icon: LucideIcon; how: string }[];
};

const groups: Group[] = [
  {
    title: "Data privacy",
    icon: FingerprintPattern,
    summary: "For products that collect personal, health or payment data.",
    standards: [
      { name: "GDPR", icon: Globe, how: "Consent, data minimisation and deletion requests built into every EU-facing flow." },
      { name: "CCPA / CPRA", icon: Scale, how: "Clear notices, opt-outs and data requests for California users." },
      { name: "HIPAA", icon: HeartPulse, how: "Encrypted health data, role-based access and audit logs." },
      { name: "PCI DSS", icon: CreditCard, how: "Card data stays with certified gateways. Your app never stores it." },
    ],
  },
  {
    title: "Security",
    icon: LockKeyhole,
    summary: "How we write code and run the infrastructure behind it.",
    standards: [
      { name: "ISO 27001", icon: ClipboardCheck, how: "Documented, risk-based controls and least-privilege access." },
      { name: "SOC 2", icon: ShieldCheck, how: "Access, change management and monitoring aligned with the trust principles." },
      { name: "NIST CSF", icon: Radar, how: "Identify, protect, detect, respond, recover: how we harden infrastructure." },
      { name: "OWASP Top 10", icon: Bug, how: "Code tested against injection, broken auth and insecure APIs." },
    ],
  },
  {
    title: "Platforms & quality",
    icon: BadgeCheck,
    summary: "So your product is usable by everyone and approved first time.",
    standards: [
      { name: "WCAG 2.2", icon: Contrast, how: "Keyboard support, readable contrast and screen-reader friendly markup." },
      { name: "Core Web Vitals", icon: Gauge, how: "Fast loads, stable layouts and quick interactions." },
      { name: "App Store Guidelines", icon: Smartphone, how: "Built to Apple's review rules from the first screen." },
      { name: "Google Play Policies", icon: Play, how: "Permissions, data safety and content kept within Google's policies." },
    ],
  },
];

export default function Standards() {
  return (
    <section className="bg-[#071a1a] text-white">
      <div className="container-x py-16 lg:py-24">
        {/* Statement */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <h2 className="text-balance text-4xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-5xl lg:col-span-7 lg:text-[56px]">
            Built around the rules your industry runs&nbsp;on.
          </h2>
          <div className="lg:col-span-5">
            <p className="max-w-[46ch] text-base leading-relaxed text-white/75">
              Privacy laws, security frameworks and app store policies shape how
              we plan, write and ship every product, from the first sprint, not
              as a checklist at the end.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link
                href="/contact#contact-form"
                className="group inline-flex items-center gap-2 font-medium text-accent underline decoration-accent/40 underline-offset-[6px] transition-colors hover:decoration-accent"
              >
                Start a project
                <ArrowUpRight size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/schedule-meeting"
                className="font-medium text-white/80 underline decoration-white/25 underline-offset-[6px] transition-colors hover:text-white hover:decoration-white/70"
              >
                Book a strategy call
              </Link>
            </div>
          </div>
        </div>

        {/* Ruled list */}
        <div className="mt-14 grid border-t border-white/20 lg:mt-20 lg:grid-cols-3">
          {groups.map((group, i) => (
            <div
              key={group.title}
              className={`pt-8 lg:pb-2 ${i > 0 ? "mt-10 border-t border-white/20 lg:mt-0 lg:border-t-0 lg:border-l lg:pl-10" : ""} ${
                i < groups.length - 1 ? "lg:pr-10" : ""
              }`}
            >
              <span className="text-sm font-medium tabular-nums tracking-[0.12em] text-white/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="mt-3 flex items-center gap-3">
                <group.icon size={28} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-accent" />
                <h3 className="text-2xl font-medium">{group.title}</h3>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-white/60">{group.summary}</p>
              <dl className="mt-6">
                {group.standards.map((s) => (
                  <div key={s.name} className="group/row flex gap-4 border-t border-white/10 py-4">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-white/70 transition-colors duration-300 group-hover/row:bg-accent/15 group-hover/row:text-accent">
                      <s.icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-lg font-medium transition-colors duration-300 group-hover/row:text-accent">{s.name}</dt>
                      <dd className="mt-1 text-[15px] leading-relaxed text-white/65">{s.how}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-[70ch] text-sm leading-relaxed text-white/50">
          We design and build to these standards. Where a formal certification or
          audit is required, we prepare your product and documentation for it.
        </p>
      </div>
    </section>
  );
}
