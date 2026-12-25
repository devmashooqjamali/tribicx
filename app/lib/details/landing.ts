import {
  Activity,
  BadgeCheck,
  BarChart3,
  Bell,
  BookOpen,
  Bot,
  Boxes,
  Calendar,
  Camera,
  ClipboardList,
  Cloud,
  CloudCog,
  Code2,
  Container,
  CreditCard,
  Database,
  FileSearch,
  FileText,
  Filter,
  Gauge,
  GitBranch,
  HardDriveDownload,
  Inbox,
  KeyRound,
  Languages,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  LineChart,
  Mail,
  MapPin,
  Megaphone,
  MessageCircle,
  MessagesSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  Plug,
  Receipt,
  Repeat,
  Search,
  ShieldCheck,
  FileCheck2,
  Link2,
  Coins,
  Image as ImageIcon,
  ShoppingCart,
  Sparkles,
  Target,
  Truck,
  Type,
  Users,
  Video,
  Wallet,
  WifiOff,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { Point } from "../servicePages";

/*
  The long-form content of each main service page, keyed by its slug:
  hero title, the trust statement, the challenges in full, the
  features grid, the photo banner and the standards that apply.
  Standard names must match app/lib/standards.ts.
*/

export type Feature = { icon: LucideIcon; title: string; text: string };

export type ServiceLanding = {
  /** The page's h1 */
  title: string;
  trust: string;
  challengesIntro: string;
  challenges: Point[];
  servicesIntro: string;
  features: { heading: string; intro: string; items: Feature[] };
  banner: { heading: string; button: string; image: string };
  standards: string[];
  /** For a service without sub-service pages in serviceMenu: the services listed on its page */
  services?: Point[];
  /** For a service without an entry in serviceMenu: its technology stack */
  stack?: string[];
};

const banner = {
  desk: "/assets/img/services/hero.webp",
  team: "/assets/img/schedule/hero.webp",
  meeting: "/assets/img/about/hero.webp",
};

export const serviceLanding: Record<string, ServiceLanding> = {
  "web-development": {
    title: "Website Development Services",
    trust:
      "We plan, design and build websites, online stores and web applications for businesses that need more than a brochure. Every build is fast, responsive and set up for search, with clear paths that turn visitors into enquiries, bookings and sales.",
    challengesIntro:
      "Most websites lose customers in ways their owners never see. We fix the causes during design and development, not after launch.",
    challenges: [
      {
        title: "Slow, Heavy Pages",
        text: "Large images, bloated themes and too many scripts push load times up and visitors away. We build lean pages, optimise every asset and measure Core Web Vitals before launch.",
      },
      {
        title: "Layouts That Break on Phones",
        text: "Most traffic now arrives on a phone. We design mobile first and test every page on real screen sizes, so menus, forms and checkouts work everywhere.",
      },
      {
        title: "Traffic Without Conversions",
        text: "Visitors who cannot find what they need leave without acting. We plan clear navigation, strong calls to action and short forms around the action you want people to take.",
      },
    ],
    servicesIntro: "From a single landing page to a full web application, each build is planned around what your business needs the site to do.",
    features: {
      heading: "Website Features Built for Growth",
      intro: "The building blocks we add to websites and web apps so they keep earning after launch.",
      items: [
        { icon: MonitorSmartphone, title: "Responsive Layouts", text: "Pages that adapt cleanly to phones, tablets and large desktop screens." },
        { icon: ShoppingCart, title: "Online Store & Checkout", text: "Product catalogs, carts and a short checkout with cards and wallets." },
        { icon: Search, title: "Technical SEO", text: "Clean markup, schema, sitemaps and metadata that search engines can read." },
        { icon: Gauge, title: "Fast Performance", text: "Image optimisation, caching and lean code for quick first loads." },
        { icon: CreditCard, title: "Payment Integrations", text: "Stripe and other gateways with webhooks, receipts and refunds." },
        { icon: LayoutDashboard, title: "Client Portals", text: "Logged-in areas where customers see orders, files and account details." },
        { icon: BarChart3, title: "Analytics & Tracking", text: "GA4, conversion events and goals so you can see what works." },
        { icon: Languages, title: "Multi-language Sites", text: "Translated pages and local settings for customers in different regions." },
      ],
    },
    banner: { heading: "Thinking About a New Website?", button: "Discuss Your Website", image: banner.desk },
    standards: ["WCAG 2.2", "Core Web Vitals", "GDPR", "PCI DSS", "OWASP Top 10", "CCPA / CPRA"],
  },

  "mobile-app-development": {
    title: "Mobile App Development Services",
    trust:
      "We design and build mobile apps for iOS and Android, from cross-platform apps on one codebase to native apps where performance matters most. Each app comes with the backend, admin panel and release support it needs to run as a real product.",
    challengesIntro:
      "Mobile apps face technical problems that affect usability, compatibility and upkeep. We address them while the app is being planned and built.",
    challenges: [
      {
        title: "Two Platforms, One Budget",
        text: "Building iOS and Android separately doubles the work. We use React Native or Flutter for one shared codebase, and go native only where the app truly needs it.",
      },
      {
        title: "Device & OS Fragmentation",
        text: "Screen sizes, hardware and OS versions change how an app behaves. We test across a range of real devices and versions before every release.",
      },
      {
        title: "Apps That Stall as You Grow",
        text: "A weak backend slows down as users arrive. We build scalable APIs, caching and background jobs so the app stays quick with more users.",
      },
    ],
    servicesIntro: "Whether you need a new app, a faster version of an old one or real-time features, we cover the full build.",
    features: {
      heading: "Mobile App Features for Connected Businesses",
      intro: "Features we build into apps to serve customers, automate work and connect the systems behind them.",
      items: [
        { icon: CreditCard, title: "In-app Payments", text: "Purchases, subscriptions and bookings paid inside the app." },
        { icon: Bell, title: "Push Notifications", text: "Timely updates, reminders and alerts based on user activity." },
        { icon: MapPin, title: "Location Features", text: "Maps, GPS tracking, geofencing and nearby search." },
        { icon: MessagesSquare, title: "Real-time Chat", text: "Messaging, live status updates and in-app support." },
        { icon: WifiOff, title: "Offline Mode", text: "Local storage and sync so key features work without a signal." },
        { icon: Plug, title: "Third-party Integrations", text: "CRMs, ERPs, payment gateways and cloud services." },
        { icon: BarChart3, title: "Analytics & Events", text: "Track how people use the app and where they drop off." },
        { icon: KeyRound, title: "Secure Sign-in", text: "Social login, biometrics and role-based access." },
      ],
    },
    banner: { heading: "Thinking About Building a Mobile App?", button: "Discuss Your Idea", image: banner.desk },
    standards: ["App Store Guidelines", "Google Play Policies", "OWASP Top 10", "GDPR", "HIPAA", "PCI DSS", "WCAG 2.2", "ISO 27001"],
  },

  "saas-development": {
    title: "SaaS Development Services",
    trust:
      "We build subscription software that is ready for paying customers: multi-tenant architecture, billing, user roles and admin tools from day one. You get a product that can onboard new accounts without new installs, and room to grow as subscribers arrive.",
    challengesIntro:
      "A SaaS idea succeeds or fails on its foundations. We get the architecture and billing right early, so growth does not mean a rebuild.",
    challenges: [
      {
        title: "One Install per Customer",
        text: "Separate copies for each client become impossible to update. We build multi-tenant platforms where every customer shares one codebase with fully isolated data.",
      },
      {
        title: "Manual Billing & Churn",
        text: "Chasing invoices by hand does not scale. We set up plans, trials, metered usage and failed-payment recovery with Stripe Billing.",
      },
      {
        title: "Building Too Much Too Soon",
        text: "Long builds delay the first customer. We help you define a focused MVP, launch it, then grow the product from real usage data.",
      },
    ],
    servicesIntro: "Everything a subscription product needs underneath its main feature.",
    features: {
      heading: "SaaS Features Ready for Subscribers",
      intro: "The platform pieces we build so your team can focus on the product itself.",
      items: [
        { icon: Layers, title: "Multi-tenancy", text: "Separate workspaces and data for every customer account." },
        { icon: Receipt, title: "Subscription Billing", text: "Plans, trials, coupons, invoices and usage metering." },
        { icon: Users, title: "Teams & Roles", text: "Invites, permissions and role-based access control." },
        { icon: KeyRound, title: "SSO & Security", text: "Google, Microsoft and SAML sign-in with secure sessions." },
        { icon: LayoutDashboard, title: "Admin Portal", text: "Manage accounts, plans, support and settings in one place." },
        { icon: LineChart, title: "Usage Analytics", text: "Dashboards that show activation, retention and revenue." },
        { icon: Mail, title: "Onboarding Emails", text: "Welcome flows, trial reminders and product updates." },
        { icon: Plug, title: "Public API & Webhooks", text: "Let customers connect your product to their own tools." },
      ],
    },
    banner: { heading: "Ready to Launch Your SaaS Product?", button: "Plan Your MVP", image: banner.team },
    standards: ["SOC 2", "ISO 27001", "GDPR", "CCPA / CPRA", "PCI DSS", "OWASP Top 10", "NIST CSF", "WCAG 2.2"],
  },

  "crm-solutions": {
    title: "Custom CRM Development Services",
    trust:
      "We build CRMs around the way your team actually sells, or extend HubSpot and Zoho when they already fit. Every lead is captured, every customer has one history and every deal shows exactly where it stands.",
    challengesIntro: "When customer data is spread across inboxes, chats and spreadsheets, sales slip through the gaps. A CRM built for your process closes them.",
    challenges: [
      {
        title: "Leads That Slip Away",
        text: "Enquiries arrive by form, phone, email and WhatsApp and some are never answered. We capture every source in one place and route each lead to the right person.",
      },
      {
        title: "Missed Follow-ups",
        text: "Without reminders, deals go cold. We automate follow-up sequences and task reminders so the next step is always clear.",
      },
      {
        title: "No View of the Pipeline",
        text: "Managers cannot forecast what they cannot see. We build pipeline boards and reports that show deals by stage, owner and value.",
      },
    ],
    servicesIntro: "Each part of the sales and support process, built to match how your team works.",
    features: {
      heading: "CRM Features That Keep Deals Moving",
      intro: "Tools your sales and support teams use every day, in one system.",
      items: [
        { icon: Inbox, title: "Lead Capture", text: "Web forms, ads, email and chat feed straight into the CRM." },
        { icon: Filter, title: "Assignment Rules", text: "Route leads by region, product or workload automatically." },
        { icon: Workflow, title: "Sales Pipelines", text: "Drag-and-drop deal stages with values and close dates." },
        { icon: Repeat, title: "Automated Follow-ups", text: "Email, SMS and WhatsApp sequences that run on schedule." },
        { icon: Users, title: "Customer Timeline", text: "Calls, emails, deals and tickets in one history." },
        { icon: MessageCircle, title: "Support Ticketing", text: "Track requests from first message to resolution." },
        { icon: BarChart3, title: "Forecasts & Reports", text: "Quotas, conversion rates and revenue forecasts." },
        { icon: Plug, title: "Tool Integrations", text: "Connect email, calendars, telephony and accounting." },
      ],
    },
    banner: { heading: "Ready for a CRM That Fits Your Sales Process?", button: "Discuss Your CRM", image: banner.meeting },
    standards: ["GDPR", "CCPA / CPRA", "ISO 27001", "SOC 2", "OWASP Top 10", "WCAG 2.2"],
  },

  "erp-systems": {
    title: "ERP Software Development Services",
    trust:
      "We build ERP systems that connect inventory, purchasing, HR and finance, so data is entered once and every department works from the same numbers. Modules can launch one at a time, starting where the pain is greatest.",
    challengesIntro: "Separate tools for each department create double entry, errors and slow reports. An integrated ERP removes them.",
    challenges: [
      {
        title: "The Same Data Typed Twice",
        text: "Orders, stock and invoices get re-entered across systems. We connect every module so one entry updates everything that depends on it.",
      },
      {
        title: "Stock Figures You Cannot Trust",
        text: "Out-of-date inventory leads to stockouts and overstock. We track stock by location in real time with transfers, adjustments and reorder alerts.",
      },
      {
        title: "Reports That Take Days",
        text: "Pulling numbers from several tools delays decisions. We build live, filterable reports for sales, stock, payroll and profit.",
      },
    ],
    servicesIntro: "ERP modules that can be built together or added one by one.",
    features: {
      heading: "ERP Features for Connected Operations",
      intro: "Modules and tools that keep every part of the business working from one source of truth.",
      items: [
        { icon: Boxes, title: "Multi-location Inventory", text: "Stock, SKUs, batches and transfers across warehouses." },
        { icon: ClipboardList, title: "Purchase Orders", text: "POs, goods received notes and supplier ledgers." },
        { icon: Truck, title: "Dispatch & Delivery", text: "Pick lists, delivery notes and shipment tracking." },
        { icon: Users, title: "HR & Payroll", text: "Staff records, shifts, leave and salary runs." },
        { icon: Receipt, title: "Invoicing & Tax", text: "Sales invoices, tax summaries and payment tracking." },
        { icon: LineChart, title: "Profit & Loss Reports", text: "Live financial reports for any period or branch." },
        { icon: ShieldCheck, title: "Roles & Approvals", text: "Permissions and approval steps for each department." },
        { icon: Plug, title: "Store & Accounting Sync", text: "Connect online stores, POS and accounting software." },
      ],
    },
    banner: { heading: "Ready to Run Your Business From One System?", button: "Discuss Your ERP", image: banner.team },
    standards: ["ISO 27001", "SOC 2", "GDPR", "NIST CSF", "OWASP Top 10", "WCAG 2.2"],
  },

  "ai-machine-learning": {
    title: "AI Integration & Internal Systems",
    trust:
      "We look after your internal business systems and add AI where it saves real time: chatbots that answer customers, assistants that help your team, search across your documents and automation that removes repetitive steps.",
    challengesIntro: "AI is most useful when it is connected to your own data and tools. We build it into the systems you already run.",
    challenges: [
      {
        title: "The Same Questions All Day",
        text: "Support and sales teams repeat the same answers. We build chatbots trained on your content that answer accurately and hand over to a person when needed.",
      },
      {
        title: "Knowledge Nobody Can Find",
        text: "Policies, SOPs and past tickets sit in scattered files. We add private AI search that finds the right answer and shows its source.",
      },
      {
        title: "Manual Work Between Systems",
        text: "Staff copy data from emails and documents into other tools. We automate parsing, routing and approvals across your systems.",
      },
    ],
    servicesIntro: "Practical AI and automation, connected to your own systems and data.",
    features: {
      heading: "AI Features That Save Your Team Time",
      intro: "Capabilities we add to your business with your data kept private.",
      items: [
        { icon: Bot, title: "Customer Chatbots", text: "Answers on your site, WhatsApp and support channels." },
        { icon: Sparkles, title: "Team Assistants", text: "Drafting, summarising and lookups inside your tools." },
        { icon: FileSearch, title: "Knowledge Search", text: "Ask questions across documents, SOPs and tickets." },
        { icon: FileText, title: "Document Parsing", text: "Read invoices, forms and emails into structured data." },
        { icon: Workflow, title: "Workflow Automation", text: "Routing and approvals that run on their own." },
        { icon: Plug, title: "Legacy Connectors", text: "Link older systems to new tools and dashboards." },
        { icon: ShieldCheck, title: "Private Data Handling", text: "Role-based access and no training on your data." },
        { icon: Activity, title: "Monitoring & Review", text: "Logs and quality checks on every AI answer." },
      ],
    },
    banner: { heading: "Wondering Where AI Fits in Your Business?", button: "Talk to Our Team", image: banner.desk },
    standards: ["GDPR", "ISO 27001", "SOC 2", "NIST CSF", "OWASP Top 10", "HIPAA"],
  },

  "cms-development": {
    title: "CMS Development Services",
    trust:
      "We build content-managed websites your team can update without a developer, on WordPress, WooCommerce or a headless CMS. Pages stay fast, organised and easy to edit as the business grows.",
    challengesIntro: "A CMS should make publishing easier, not harder. We set it up around the content your team actually manages.",
    challenges: [
      {
        title: "Waiting on a Developer",
        text: "Small text and image changes take days. We build editable page sections so your team can publish and update on their own.",
      },
      {
        title: "Slow, Plugin-heavy Sites",
        text: "Too many plugins make WordPress slow and fragile. We keep the plugin list short, cache properly and tune Core Web Vitals.",
      },
      {
        title: "Content That Will Not Scale",
        text: "Rigid templates break when new content types arrive. We model content properly so new pages, products and languages fit in.",
      },
    ],
    servicesIntro: "CMS builds for marketing sites, stores and apps that share content.",
    features: {
      heading: "CMS Features Your Team Will Use",
      intro: "Editing tools and technical foundations that keep content easy to manage.",
      items: [
        { icon: LayoutTemplate, title: "Editable Page Blocks", text: "Reusable sections your team can arrange themselves." },
        { icon: ShoppingCart, title: "WooCommerce Stores", text: "Products, shipping rules, coupons and payments." },
        { icon: Database, title: "Headless Content API", text: "One CMS serving your website and mobile app." },
        { icon: Search, title: "Technical SEO", text: "Schema, sitemaps, redirects and clean URLs." },
        { icon: Gauge, title: "Speed Optimisation", text: "Caching, image compression and CDN setup." },
        { icon: Users, title: "Editor Roles", text: "Permissions for authors, editors and admins." },
        { icon: Languages, title: "Multi-language Content", text: "Translated pages managed from one dashboard." },
        { icon: HardDriveDownload, title: "Backups & Updates", text: "Scheduled backups and safe core and plugin updates." },
      ],
    },
    banner: { heading: "Want a Website Your Team Can Update Easily?", button: "Discuss Your CMS", image: banner.team },
    standards: ["WCAG 2.2", "Core Web Vitals", "GDPR", "PCI DSS", "OWASP Top 10"],
  },

  "graphic-design": {
    title: "Graphic Design & Brand Identity Services",
    trust:
      "We design brand identities, product interfaces and marketing creatives from one visual system, so your business looks the same on your website, app, social feeds and printed materials.",
    challengesIntro: "A brand that looks different everywhere is hard to remember. We bring every touchpoint under one clear system.",
    challenges: [
      {
        title: "A Brand Without Rules",
        text: "Without guidelines, every designer and agency interprets the brand differently. We define logo use, colors, type and layout rules your team can follow.",
      },
      {
        title: "Interfaces That Confuse Users",
        text: "Good products lose users to cluttered screens. We design clear UI/UX flows and test them with clickable prototypes before development.",
      },
      {
        title: "Creatives That Do Not Perform",
        text: "Generic graphics get scrolled past. We design ads and carousels for each platform's format, with variants ready to test.",
      },
    ],
    servicesIntro: "Design work for your brand, your product and your marketing.",
    features: {
      heading: "Design Deliverables That Work Together",
      intro: "What you receive, organised so your team and other partners can keep using it.",
      items: [
        { icon: PenTool, title: "Logo & Marks", text: "Primary logo, icon and variations for every use." },
        { icon: Palette, title: "Color & Type System", text: "Palettes and font pairings with usage rules." },
        { icon: BookOpen, title: "Brand Guidelines", text: "A clear document your team can follow." },
        { icon: MonitorSmartphone, title: "UI/UX Design", text: "Web, mobile and dashboard screens in Figma." },
        { icon: Layers, title: "Design Systems", text: "Reusable components for consistent product screens." },
        { icon: Megaphone, title: "Ad Creatives", text: "Static and carousel ads sized for each platform." },
        { icon: FileText, title: "Pitch Decks & Profiles", text: "Company profiles, decks and sales materials." },
        { icon: Type, title: "Print Materials", text: "Brochures, cards, packaging and signage, print-ready." },
      ],
    },
    banner: { heading: "Ready to Give Your Brand a Clear Identity?", button: "Discuss Your Brand", image: banner.meeting },
    standards: [],
  },

  "devops-consulting": {
    title: "DevOps Consulting Services",
    trust:
      "We set up and run the infrastructure behind growing products: cloud environments, automated releases, containers, monitoring and backups. Your team ships more often, with fewer surprises in production.",
    challengesIntro: "Infrastructure problems usually show up at the worst moment. We make releases routine and outages rare.",
    challenges: [
      {
        title: "Risky Manual Releases",
        text: "Hand-run deployments cause errors and downtime. We build CI/CD pipelines that test, build and deploy the same way every time.",
      },
      {
        title: "Servers That Buckle Under Load",
        text: "Traffic spikes slow everything down. We set up autoscaling, caching and load balancing sized to your real usage.",
      },
      {
        title: "A Setup Nobody Understands",
        text: "Undocumented servers are hard to fix and costly to run. We move configuration into code with Terraform and document how it works.",
      },
    ],
    servicesIntro: "Cloud, pipelines, containers and monitoring, set up and supported.",
    features: {
      heading: "DevOps Capabilities for Reliable Products",
      intro: "Infrastructure we set up so your product stays fast, secure and recoverable.",
      items: [
        { icon: Cloud, title: "Cloud Architecture", text: "AWS and DigitalOcean setups sized to your product." },
        { icon: GitBranch, title: "CI/CD Pipelines", text: "Automated test, build and deploy on every merge." },
        { icon: Container, title: "Docker & Kubernetes", text: "Repeatable environments from laptop to production." },
        { icon: Code2, title: "Infrastructure as Code", text: "Terraform configuration you can review and repeat." },
        { icon: Activity, title: "Monitoring & Alerts", text: "Uptime, error and performance alerts in real time." },
        { icon: HardDriveDownload, title: "Backups & Recovery", text: "Scheduled backups and tested restore plans." },
        { icon: ShieldCheck, title: "Security Hardening", text: "IAM, SSL, firewalls and secrets management." },
        { icon: CloudCog, title: "Cost Optimisation", text: "Right-sized resources and lower monthly bills." },
      ],
    },
    banner: { heading: "Want Releases Without the Stress?", button: "Review Your Setup", image: banner.desk },
    standards: ["ISO 27001", "SOC 2", "NIST CSF", "OWASP Top 10", "GDPR", "HIPAA"],
  },

  "social-media-marketing": {
    title: "Social Media Marketing Services",
    trust:
      "We plan, create and run social media for growing brands: content calendars, short-form video, paid campaigns and day-to-day community management, with a monthly report that shows what is working.",
    challengesIntro: "Posting without a plan rarely builds an audience. We connect every post and ad to a clear goal.",
    challenges: [
      {
        title: "Channels That Go Quiet",
        text: "Accounts go weeks without a post when the team is busy. We plan content a month ahead and publish on a steady schedule.",
      },
      {
        title: "Content Without a Goal",
        text: "Likes alone do not grow a business. We set goals for each platform and shape hooks, formats and calls to action around them.",
      },
      {
        title: "Ad Spend Without Return",
        text: "Campaigns run without testing waste budget. We test audiences and creatives, track results and move spend to what converts.",
      },
    ],
    servicesIntro: "Organic content, paid campaigns and community management in one team.",
    features: {
      heading: "Social Media Services That Grow Your Audience",
      intro: "Everything needed to keep your channels active, consistent and measured.",
      items: [
        { icon: Calendar, title: "Content Calendars", text: "Monthly plans for every platform you use." },
        { icon: Video, title: "Reels & Short Video", text: "Scripts, editing and captions made for reach." },
        { icon: Camera, title: "Post Design", text: "On-brand graphics, carousels and stories." },
        { icon: Target, title: "Paid Campaigns", text: "Meta, TikTok, LinkedIn and Pinterest ads." },
        { icon: Repeat, title: "Retargeting", text: "Reach people who visited your site or engaged." },
        { icon: MessageCircle, title: "Community Management", text: "Replies to comments and messages every day." },
        { icon: BadgeCheck, title: "Profile Optimisation", text: "Bios, highlights and links that convert visitors." },
        { icon: LineChart, title: "Monthly Reporting", text: "Reach, engagement, traffic and ad results." },
      ],
    },
    banner: { heading: "Ready to Grow Your Social Channels?", button: "Plan Your Strategy", image: banner.meeting },
    standards: [],
  },
  "ecommerce-development": {
    title: "Ecommerce Development Services",
    trust:
      "We design and build online stores on Shopify, WooCommerce and custom stacks: the product catalog, search and filters, a short checkout, and the payments, shipping and inventory tools that run the store every day. Stores we have built include Cars245, Heiston, Sunraysia Supplements and Velin.",
    challengesIntro: "Most stores lose sales in small, avoidable ways. We find and fix them while the store is designed and built.",
    challenges: [
      {
        title: "Carts That Never Check Out",
        text: "Long forms, surprise costs and missing payment options make buyers leave at the last step. We keep checkout short, show costs early and offer the cards and wallets your customers use.",
      },
      {
        title: "Products That Are Hard to Find",
        text: "A large catalog without good search and filters feels like a maze. We plan categories, filters and search so shoppers reach the right product in a few clicks.",
      },
      {
        title: "Orders Handled by Hand",
        text: "Copying orders, stock and shipping details between tools wastes hours and causes mistakes. We connect your store to inventory, shipping, accounting and email tools.",
      },
    ],
    servicesIntro: "From a first store to a multi-vendor marketplace, each build is planned around how your customers shop.",
    services: [
      { title: "Store Design", text: "Custom themes that match your brand and highlight your best products." },
      { title: "Checkout Optimisation", text: "Fewer steps, more payment options and less cart abandonment." },
      { title: "Marketplace Builds", text: "Multi-vendor platforms with seller dashboards and commission handling." },
      { title: "Integrations", text: "ERP, inventory, shipping, reviews and email tools connected to your store." },
      { title: "Subscriptions", text: "Recurring orders and memberships that build predictable revenue." },
      { title: "Growth & CRO", text: "A/B testing, speed work and analytics to lift your conversion rate." },
    ],
    features: {
      heading: "Store Features That Help You Sell",
      intro: "The building blocks we add to online stores so they keep selling after launch.",
      items: [
        { icon: ShoppingCart, title: "Fast Checkout", text: "A short checkout with guest buying and saved details." },
        { icon: CreditCard, title: "Payments & Wallets", text: "Cards, PayPal, Apple Pay and Google Pay, set up securely." },
        { icon: Filter, title: "Search & Filters", text: "Find products by category, brand, size or price." },
        { icon: MonitorSmartphone, title: "Mobile-First Design", text: "Product pages and checkout built for phones first." },
        { icon: Truck, title: "Shipping & Tracking", text: "Rates, labels and order tracking for your customers." },
        { icon: Boxes, title: "Inventory Sync", text: "Stock levels kept in step across your channels." },
        { icon: Repeat, title: "Subscriptions", text: "Recurring orders and memberships, billed automatically." },
        { icon: BarChart3, title: "Sales Analytics", text: "Revenue, conversion and best sellers at a glance." },
      ],
    },
    banner: { heading: "Ready to Sell More Online?", button: "Plan Your Store", image: banner.team },
    standards: ["PCI DSS", "GDPR", "WCAG 2.2", "Core Web Vitals", "OWASP Top 10", "CCPA / CPRA"],
    stack: ["Shopify", "WooCommerce", "Next.js", "Stripe", "PayPal", "Klaviyo"],
  },

  "blockchain-development": {
    title: "Blockchain Development Services",
    trust:
      "We build smart contracts, decentralised apps and Web3 features for products that need transparency and ownership, with careful testing, audit support and a user experience that does not scare people away. We also tell you honestly when a regular database is the better choice.",
    challengesIntro: "On a blockchain, mistakes are permanent and public. We plan, test and review every contract before it goes live.",
    challenges: [
      {
        title: "Contracts You Cannot Undo",
        text: "A bug in a deployed contract can lock or lose funds for good. We write contracts with full test coverage, internal review and support for third-party audits.",
      },
      {
        title: "Web3 That Confuses Users",
        text: "Wallet pop-ups, gas fees and long addresses turn people away. We design simple onboarding, clear transaction steps and helpful error messages.",
      },
      {
        title: "Blockchain Where It Is Not Needed",
        text: "Not every idea needs a chain. We look at your goals first and recommend blockchain only where it adds real trust or ownership.",
      },
    ],
    servicesIntro: "From a single smart contract to a full dApp, built and tested with security first.",
    services: [
      { title: "Smart Contracts", text: "Token, NFT, staking and escrow contracts written and tested to high standards." },
      { title: "dApp Development", text: "Web and mobile front ends that make on-chain features easy to use." },
      { title: "Token & NFT Platforms", text: "Minting, marketplaces and loyalty programmes built on-chain." },
      { title: "Wallet Integration", text: "MetaMask, WalletConnect and embedded wallets with simple onboarding." },
      { title: "Supply Chain Tracking", text: "Tamper-proof records for goods, documents and certificates." },
      { title: "Consulting", text: "Honest advice on whether blockchain is the right fit for your idea." },
    ],
    features: {
      heading: "Blockchain Features Built With Care",
      intro: "What we put into every Web3 build so it is safe to launch and easy to use.",
      items: [
        { icon: FileCheck2, title: "Tested Contracts", text: "Unit and integration tests for every contract function." },
        { icon: ShieldCheck, title: "Audit Support", text: "Code and documentation ready for a third-party audit." },
        { icon: Wallet, title: "Wallet Connection", text: "MetaMask, WalletConnect and embedded wallets." },
        { icon: Coins, title: "Tokens", text: "ERC-20 tokens for payments, rewards or governance." },
        { icon: ImageIcon, title: "NFTs", text: "ERC-721 and ERC-1155 minting and marketplaces." },
        { icon: Link2, title: "Multi-Chain", text: "Ethereum, Polygon and other EVM networks." },
        { icon: Gauge, title: "Gas Optimisation", text: "Contracts written to keep transaction fees low." },
        { icon: LayoutDashboard, title: "Admin Dashboards", text: "Manage contracts, users and on-chain data in one place." },
      ],
    },
    banner: { heading: "Thinking About Web3?", button: "Talk to Our Team", image: banner.desk },
    standards: ["OWASP Top 10", "ISO 27001", "SOC 2", "GDPR"],
    stack: ["Solidity", "Ethereum", "Polygon", "Hardhat", "ethers.js", "WalletConnect"],
  },
};
