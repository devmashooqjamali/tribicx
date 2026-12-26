/* The services on /services, grouped by what a client needs. Slugs come from servicePages.ts. */

export type ServiceGroup = {
  /** Section id, also used by the links in the hero */
  id: string;
  /** Short name and line for the hero link */
  name: string;
  summary: string;
  heading: string;
  text: string;
  image: string;
  imageAlt: string;
  slugs: string[];
};

const img = (file: string) => `/assets/img/portfolio/${file}`;

export const serviceGroups: ServiceGroup[] = [
  {
    id: "build",
    name: "Build your product",
    summary: "Websites, mobile apps, SaaS and online stores",
    heading: "Build your product",
    text: "From a first MVP to a full platform. We design, develop and launch the product your customers will use.",
    image: img("heiston/devices.webp"),
    imageAlt: "Heiston online store on a laptop, tablet and phone",
    slugs: ["web-development", "mobile-app-development", "saas-development", "ecommerce-development", "cms-development", "blockchain-development"],
  },
  {
    id: "run",
    name: "Run your business",
    summary: "AI and automation, CRM, ERP and cloud",
    heading: "Run your business",
    text: "Internal systems that replace spreadsheets and manual work, with AI and automation where they save real time.",
    image: img("kajnow/dashboard.webp"),
    imageAlt: "KajNow admin dashboard with revenue and job charts",
    slugs: ["ai-machine-learning", "crm-solutions", "erp-systems", "devops-consulting"],
  },
  {
    id: "grow",
    name: "Grow your brand",
    summary: "Brand identity, design and social media",
    heading: "Grow your brand",
    text: "A clear identity and steady content, so people recognise your product and come back to it.",
    image: img("velin/home.webp"),
    imageAlt: "Velin online store on a desktop screen and a phone",
    slugs: ["graphic-design", "social-media-marketing"],
  },
];
