/*
  Services mega menu: each main service, its sub-services and the technology
  behind it. From the Tribicx Services & Technology Blueprint.
  `href` is the service page (see servicePages.ts).
*/

export type MenuService = {
  title: string;
  href: string;
  subServices: { name: string; text: string }[];
  stack: string[];
};

/** "API & Payment Integrations" -> "api-payment-integrations" */
export const subSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Address of a sub-service page, like /services/web-development/e-commerce-stores */
export const subServiceHref = (service: Pick<MenuService, "href">, name: string) => `${service.href}/${subSlug(name)}`;

export const serviceMenu: MenuService[] = [
  {
    title: "Website Development",
    href: "/services/web-development",
    subServices: [
      { name: "Custom Web Applications", text: "Fast, scalable business portals and web apps" },
      { name: "E-Commerce Stores", text: "Conversion-focused storefronts and checkout flows" },
      { name: "Landing Pages & Funnels", text: "High-converting campaign and lead pages" },
      { name: "API & Payment Integrations", text: "Stripe, webhooks, and third-party syncs" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Tailwind CSS", "GraphQL", "REST APIs", "Stripe"],
  },
  {
    title: "Application Development",
    href: "/services/mobile-app-development",
    subServices: [
      { name: "Cross-Platform Mobile Apps", text: "Single codebase apps for iOS and Android" },
      { name: "Native iOS & Android Apps", text: "Platform-specific performance and UX" },
      { name: "App Modernization & Refactoring", text: "Speed, UI, and stability upgrades" },
      { name: "Push, Chat & Offline Sync", text: "Real-time messaging and background queues" },
    ],
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "Firebase", "Node.js", "PostgreSQL"],
  },
  {
    title: "SaaS Development",
    href: "/services/saas-development",
    subServices: [
      { name: "Multi-Tenant SaaS Architecture", text: "Isolated data and tenant workspaces" },
      { name: "Subscription & Usage Billing", text: "Plans, trials, invoices, and metering" },
      { name: "Auth, RBAC & SSO", text: "Role permissions, team invites, and security" },
      { name: "Analytics & Admin Portals", text: "Usage dashboards and customer controls" },
    ],
    stack: ["Next.js", "NestJS", "Node.js", "Python", "PostgreSQL", "Redis", "Stripe Billing", "AWS"],
  },
  {
    title: "CRM Solutions",
    href: "/services/crm-solutions",
    subServices: [
      { name: "Custom Sales Pipelines", text: "Deal stages, quotas, and forecasting" },
      { name: "Lead Capture & Routing", text: "Forms, assignment rules, and SLA alerts" },
      { name: "Automated Follow-Ups", text: "Email, SMS, and WhatsApp sequences" },
      { name: "Support Ticketing & History", text: "Unified customer timelines" },
    ],
    stack: ["React", "Node.js", "Laravel", "PostgreSQL", "MongoDB", "HubSpot/Zoho APIs", "Webhooks"],
  },
  {
    title: "ERP Systems",
    href: "/services/erp-systems",
    subServices: [
      { name: "Inventory & Warehouse Control", text: "Multi-location stock, SKUs, and transfers" },
      { name: "Procurement & Supplier POs", text: "Purchase orders, GRNs, and vendor ledgers" },
      { name: "HR, Payroll & Attendance", text: "Roles, shifts, leave, and salary runs" },
      { name: "Finance & Reporting", text: "Invoicing, tax summaries, and P&L exports" },
    ],
    stack: ["Python", "Django/FastAPI", "Node.js", ".NET", "PostgreSQL", "MySQL", "Docker"],
  },
  {
    title: "Internal Systems & AI Integration",
    href: "/services/ai-machine-learning",
    subServices: [
      { name: "AI Chatbots & Assistants", text: "Support, onboarding, and sales copilots" },
      { name: "Workflow Automation", text: "Document parsing, routing, and approvals" },
      { name: "RAG & Knowledge Search", text: "Private docs, SOPs, and ticket search" },
      { name: "Legacy Tool Connectors", text: "Internal ops dashboards and syncs" },
    ],
    stack: ["Python", "LangChain", "OpenAI/LLM APIs", "Vector DBs", "FastAPI", "Node.js", "n8n"],
  },
  {
    title: "CMS Development",
    href: "/services/cms-development",
    subServices: [
      { name: "WordPress & Elementor Builds", text: "Editable marketing sites and blogs" },
      { name: "WooCommerce Stores", text: "Product catalogs, shipping rules, and plugins" },
      { name: "Headless CMS Setup", text: "Content APIs for web and mobile apps" },
      { name: "Speed & Technical SEO", text: "Caching, schema, and Core Web Vitals" },
    ],
    stack: ["WordPress", "Elementor", "WooCommerce", "PHP", "Strapi", "Sanity", "Cloudflare"],
  },
  {
    title: "Graphic Design & Brand Identity",
    href: "/services/graphic-design",
    subServices: [
      { name: "Brand Identity & Guidelines", text: "Logos, typography, and visual systems" },
      { name: "UI/UX & Product Mockups", text: "Web, mobile, and dashboard interfaces" },
      { name: "Ad Creatives & Carousels", text: "Paid social and launch assets" },
      { name: "Print & Pitch Materials", text: "Company profiles, decks, and marketing collateral" },
    ],
    stack: ["Figma", "Adobe Photoshop", "Illustrator", "After Effects", "Canva"],
  },
  {
    title: "DevOps Consulting",
    href: "/services/devops-consulting",
    subServices: [
      { name: "Cloud Setup & Migration", text: "VPC, compute, storage, and zero-downtime moves" },
      { name: "CI/CD Pipelines", text: "Automated build, test, and deploy workflows" },
      { name: "Containers & Orchestration", text: "Repeatable staging and prod environments" },
      { name: "Monitoring, Backups & Security", text: "Alerts, SSL, IAM, and disaster recovery" },
    ],
    stack: ["AWS", "DigitalOcean", "Docker", "Kubernetes", "GitHub Actions", "Nginx", "Terraform", "Linux"],
  },
  {
    title: "Social Media Marketing",
    href: "/services/social-media-marketing",
    subServices: [
      { name: "Content Strategy & Calendars", text: "Platform-specific hooks, formats, and posting schedules" },
      { name: "Paid Social & Ad Campaigns", text: "Targeting, A/B testing, retargeting, and ROAS scaling" },
      { name: "Short-Form Video & Reels", text: "Scripts, editing, captions, and organic reach growth" },
      { name: "Community & Account Management", text: "Replies, DMs, profile optimization, and monthly reporting" },
    ],
    stack: [
      "Meta Ads Manager",
      "TikTok Ads",
      "Pinterest Ads",
      "LinkedIn Campaign Manager",
      "CapCut",
      "Premiere Pro",
      "Buffer/Metricool",
      "GA4",
    ],
  },
];
