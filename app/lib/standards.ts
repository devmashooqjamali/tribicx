/* Standards we design and build around (not certifications Tribicx holds), in three groups. */
import {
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

export type Group = {
  title: string;
  icon: LucideIcon;
  summary: string;
  standards: { name: string; icon: LucideIcon; how: string }[];
};

export const standardGroups: Group[] = [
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

/** Every standard by name, for service pages that list the ones that apply */
export const standardsByName = Object.fromEntries(
  standardGroups.flatMap((g) => g.standards).map((s) => [s.name, s]),
);
