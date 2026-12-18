import {
  ChartColumn, Cloud, Plug, ShieldCheck, Users, Zap, type LucideIcon,
} from "lucide-react";

type Item = { title: string; text: string };

export type SaasProduct = {
  /** Last part of the page address: /saas-product/<slug> */
  slug: string;
  name: string;
  /** Picture in the box on the SaaS product page. Leave out to show a grey box with the name. */
  image?: string;
  /** Wide, dark photo behind the heading of the detail page */
  heroImage: string;
  heading: string;
  intro: string;
  problems: Item[];
  solutions: Item[];
  features: (Item & { icon: LucideIcon })[];
  reviews: { text: string; name: string; role: string }[];
  /** Section with the sideways scrolling cards. Leave out to hide it. */
  showcase?: {
    tagline: string;
    heading: string;
    text: string;
    cardsHeading: string;
    cards: { image?: string; title: string; text: string; points: string[] }[];
  };
};

// Placeholder review: replace it with what your clients really said.
const review = {
  text: "Tribicx was brilliant! Their exceptional communication and flexibility made the entire experience seamless .....",
  name: "Client Name",
  role: "Company",
};

const paymentCard = {
  title: "Reusable payment links",
  text: "Launch fast with a ready-made checkout page.",
  points: [
    "Share a link or embed the checkout in your website",
    "Match the colors and logo with your brand",
    "Use the same link again for any number of customers",
  ],
};

// Content from the Figma design. Every product starts with it and changes what is different.
const base: Omit<SaasProduct, "slug" | "name"> = {
  // Stand-in photo: put the Figma one in public/assets/img/saas/ and change this path.
  heroImage: "/assets/img/services/hero.webp",
  heading: "Build & Scale Your Digital Business with Tribicx",
  intro:
    "All-in-one SaaS platform that helps you automate work, manage clients, and grow your business from one place.",
  problems: [
    { title: "Businesses struggle with wasted time", text: "Daily work is spread over many manual tasks and tools." },
    { title: "Missed opportunities and growth", text: "Leads and follow-ups get lost without a clear process." },
    { title: "No centralized dashboard", text: "Numbers sit in different places, so decisions take longer." },
  ],
  solutions: [
    { title: "Smart task automation", text: "Repeated work runs on its own, so your team can focus." },
    { title: "Automation, analytics, client management", text: "Everything you need works together in one platform." },
    { title: "One dashboard for everything", text: "See clients, sales, and reports on a single screen." },
  ],
  features: [
    { icon: Zap, title: "Smart Automation Engine", text: "Automate repeated tasks and workflows to save time and reduce mistakes." },
    { icon: ChartColumn, title: "Real-Time Analytics Dashboard", text: "Track performance and make better decisions with live data." },
    { icon: Users, title: "Client Management System", text: "Manage clients, projects, and conversations from one organized place." },
    { icon: ShieldCheck, title: "Enterprise-Grade Security", text: "Keep business data protected with secure access and regular backups." },
    { icon: Plug, title: "CRM & API Integrations", text: "Connect the tools you already use and keep your data in sync." },
    { icon: Cloud, title: "Cloud-Based Scalable System", text: "Add users and data as you grow, without slowing down." },
  ],
  reviews: [review, review, review],
  showcase: {
    tagline: "Pick your start",
    heading: "Start accepting payments",
    text: "Skip the work of building a checkout from scratch. Choose the payment option that fits your business and start selling online.",
    cardsHeading: "Multiple ways to accept payments online",
    cards: [paymentCard, paymentCard, paymentCard],
  },
};

// To add a project, copy one entry, give it its own slug and name, and write under
// "...base" whatever is different for it, for example heading, intro, image or features.
export const saasProducts: SaasProduct[] = [
  { ...base, slug: "product-1", name: "SaaS product 1" },
  { ...base, slug: "product-2", name: "SaaS product 2" },
  { ...base, slug: "product-3", name: "SaaS product 3" },
  { ...base, slug: "product-4", name: "SaaS product 4" },
];
