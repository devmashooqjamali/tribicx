import { serviceMenu, subServiceHref, subSlug, type MenuService } from "./serviceMenu";
import { aiCmsDesign } from "./details/aiCmsDesign";
import { devopsSocial } from "./details/devopsSocial";
import { saasCrmErp } from "./details/saasCrmErp";
import type { SubServiceDetails } from "./details/types";
import { webApp } from "./details/webApp";
import type { Point } from "./servicePages";

/*
  Sub-service pages at /services/<service>/<sub-service>, one for every
  sub-service in the services menu. Content is keyed by the sub-service name
  as written in serviceMenu.ts; the address is made from that name.
*/

export type SubServiceContent = {
  heading: string;
  intro: string;
  challenges: Point[];
  benefits: Point[];
  /** Project slugs from projects.ts, with the line shown for each */
  related?: { slug: string; text: string }[];
};

export { subServiceHref, subSlug };

const content: Record<string, SubServiceContent> = {
  /* ------------------------------------------------ Website Development */
  "Custom Web Applications": {
    heading: "Web applications built around how you work",
    intro: "Business portals and web apps that are fast, secure and ready to grow with your team.",
    challenges: [
      { title: "Spreadsheets everywhere", text: "Daily work runs on files that break and go out of date." },
      { title: "Off-the-shelf limits", text: "Generic tools force your team to work around them." },
      { title: "Slow, fragile systems", text: "Old apps struggle as more people use them." },
    ],
    benefits: [
      { title: "Built for your workflow", text: "Screens and steps that match how your team works." },
      { title: "Secure access", text: "Logins, roles and permissions for every user." },
      { title: "Scalable architecture", text: "A codebase that handles more users and data." },
      { title: "Integrations", text: "Connected to the tools you already use." },
    ],
    related: [{ slug: "mapalu", text: "Sales, inventory, purchasing and team operations in one dashboard." }],
  },
  "E-Commerce Stores": {
    heading: "Online stores that make buying easy",
    intro: "Conversion-focused storefronts with clear categories, fast product pages and a smooth checkout.",
    challenges: [
      { title: "Abandoned carts", text: "A long or confusing checkout loses sales." },
      { title: "Hard to find products", text: "Poor categories and search send shoppers away." },
      { title: "Slow product pages", text: "Heavy pages lose mobile buyers." },
    ],
    benefits: [
      { title: "Clear catalog", text: "Categories, filters and search that help people find products." },
      { title: "Smooth checkout", text: "Fewer steps from cart to payment." },
      { title: "Secure payments", text: "Trusted payment gateways and order emails." },
      { title: "Store management", text: "Products, stock and orders in one admin." },
    ],
    related: [
      { slug: "heiston", text: "WooCommerce store for mobile LCD spare parts." },
      { slug: "cars245", text: "Auto parts store with vehicle-based search and worldwide delivery." },
    ],
  },
  "Landing Pages & Funnels": {
    heading: "Landing pages that turn clicks into leads",
    intro: "Focused campaign pages and lead funnels built to convert paid and organic traffic.",
    challenges: [
      { title: "Ads sent to the homepage", text: "Visitors land on a page that is not about the offer." },
      { title: "Weak calls to action", text: "People read but do not enquire." },
      { title: "No tracking", text: "It is unclear which campaign brings in leads." },
    ],
    benefits: [
      { title: "One page, one goal", text: "A clear offer and a single next step." },
      { title: "Lead capture", text: "Forms and booking that are quick to complete." },
      { title: "Fast loading", text: "Lean pages that hold attention on mobile." },
      { title: "Tracking ready", text: "Analytics and conversion events set up." },
    ],
    related: [{ slug: "lunar-solar", text: "UK solar website with an interactive savings estimator." }],
  },
  "API & Payment Integrations": {
    heading: "Your systems and payments, connected",
    intro: "Stripe payments, webhooks and third-party integrations that keep your data in sync.",
    challenges: [
      { title: "Manual data entry", text: "Orders and customers are copied between systems." },
      { title: "Payment gaps", text: "Failed or unrecorded payments go unnoticed." },
      { title: "Tools that do not talk", text: "Each app holds only part of the picture." },
    ],
    benefits: [
      { title: "Payment integration", text: "Stripe checkout, subscriptions and refunds." },
      { title: "Webhooks", text: "Events that update your systems as they happen." },
      { title: "Third-party syncs", text: "CRM, email, shipping and accounting connected." },
      { title: "Error handling", text: "Retries and alerts when an integration fails." },
    ],
  },

  /* ------------------------------------------------ Application Development */
  "Cross-Platform Mobile Apps": {
    heading: "One app for iOS and Android",
    intro: "Single-codebase mobile apps that look and feel native on both platforms.",
    challenges: [
      { title: "Double the work", text: "Two separate apps mean two builds and two sets of fixes." },
      { title: "Features out of step", text: "One platform gets updates before the other." },
      { title: "Slow launch", text: "Building twice delays getting to market." },
    ],
    benefits: [
      { title: "One codebase", text: "React Native or Flutter for iOS and Android." },
      { title: "Native feel", text: "Platform gestures, navigation and components." },
      { title: "Faster releases", text: "Updates ship to both stores together." },
      { title: "Lower upkeep", text: "One team maintains one app." },
    ],
    related: [
      { slug: "tradedge", text: "Real-time trading signals from multiple providers in one app." },
      { slug: "kajnow", text: "Discover, book and manage service appointments." },
    ],
  },
  "Native iOS & Android Apps": {
    heading: "Native apps built for each platform",
    intro: "Swift and Kotlin apps for when performance, device features and platform UX matter most.",
    challenges: [
      { title: "Heavy features", text: "Camera, maps or real-time data push a cross-platform app too far." },
      { title: "Platform expectations", text: "Users notice when an app does not feel at home." },
      { title: "Device access", text: "Some hardware features need native code." },
    ],
    benefits: [
      { title: "Swift for iOS", text: "Apps that follow Apple's design and review rules." },
      { title: "Kotlin for Android", text: "Apps built for the wide range of Android devices." },
      { title: "Full device access", text: "Camera, location, sensors and background tasks." },
      { title: "Smooth performance", text: "Fast screens and fluid animation." },
    ],
  },
  "App Modernization & Refactoring": {
    heading: "Give your existing app a new lease of life",
    intro: "Speed, UI and stability upgrades for apps that have become slow, dated or hard to change.",
    challenges: [
      { title: "Crashes and bugs", text: "Users leave reviews about an unstable app." },
      { title: "Dated design", text: "The app looks older than your brand." },
      { title: "Hard to change", text: "Every new feature breaks something else." },
    ],
    benefits: [
      { title: "Code review", text: "A clear picture of what to fix first." },
      { title: "Performance work", text: "Faster start-up, screens and data loading." },
      { title: "UI refresh", text: "An updated look without losing your users." },
      { title: "Cleaner codebase", text: "Easier, safer updates from here on." },
    ],
  },
  "Push, Chat & Offline Sync": {
    heading: "Real-time features users expect",
    intro: "Push notifications, in-app chat and offline sync with reliable background queues.",
    challenges: [
      { title: "Missed updates", text: "Users do not know when something needs their attention." },
      { title: "Messages outside the app", text: "Conversations move to other channels." },
      { title: "No signal, no app", text: "The app stops working without a connection." },
    ],
    benefits: [
      { title: "Push notifications", text: "Timely, targeted alerts on iOS and Android." },
      { title: "In-app chat", text: "Real-time messaging between users or with support." },
      { title: "Offline mode", text: "Work continues and syncs when back online." },
      { title: "Background queues", text: "Uploads and updates that finish reliably." },
    ],
    related: [{ slug: "tradedge", text: "Real-time trading signals from multiple providers in one app." }],
  },

  /* ------------------------------------------------ SaaS Development */
  "Multi-Tenant SaaS Architecture": {
    heading: "One platform for every customer",
    intro: "Multi-tenant architecture with isolated data and workspaces for each tenant.",
    challenges: [
      { title: "One install per client", text: "Every customer means another server to maintain." },
      { title: "Data separation", text: "Each customer's data must stay private." },
      { title: "Slow onboarding", text: "New customers wait for manual setup." },
    ],
    benefits: [
      { title: "Tenant isolation", text: "Each workspace keeps its data separate." },
      { title: "Self-serve signup", text: "New customers start without manual setup." },
      { title: "Shared updates", text: "One release reaches every customer." },
      { title: "Per-tenant settings", text: "Branding, limits and options per workspace." },
    ],
  },
  "Subscription & Usage Billing": {
    heading: "Billing that runs itself",
    intro: "Plans, trials, invoices and usage metering built into your product.",
    challenges: [
      { title: "Manual invoicing", text: "Billing takes hours every month." },
      { title: "Missed payments", text: "Failed cards go unnoticed." },
      { title: "Rigid pricing", text: "Changing plans needs a developer." },
    ],
    benefits: [
      { title: "Plans and trials", text: "Free trials, tiers and upgrades." },
      { title: "Recurring payments", text: "Automatic charges and invoices." },
      { title: "Usage metering", text: "Charge by seats, usage or features." },
      { title: "Failed payment handling", text: "Retries and reminders built in." },
    ],
  },
  "Auth, RBAC & SSO": {
    heading: "Secure access for every team",
    intro: "Sign-in, role permissions, team invites and single sign-on.",
    challenges: [
      { title: "Everyone sees everything", text: "There is no way to limit who can do what." },
      { title: "Shared logins", text: "Teams share one account." },
      { title: "Enterprise requirements", text: "Larger customers ask for single sign-on." },
    ],
    benefits: [
      { title: "Secure sign-in", text: "Email, social login and two-factor authentication." },
      { title: "Roles and permissions", text: "Control what each user can see and do." },
      { title: "Team invites", text: "Add and remove teammates easily." },
      { title: "Single sign-on", text: "Login through your customer's identity provider." },
    ],
  },
  "Analytics & Admin Portals": {
    heading: "See and control your whole product",
    intro: "Usage dashboards for your team and controls for your customers.",
    challenges: [
      { title: "Flying blind", text: "There is no clear view of how customers use the product." },
      { title: "Support bottlenecks", text: "Simple changes need a developer." },
      { title: "Scattered data", text: "Numbers live in different tools." },
    ],
    benefits: [
      { title: "Usage dashboards", text: "Key activity at a glance." },
      { title: "Admin portal", text: "Manage customers, plans and accounts." },
      { title: "Customer controls", text: "Let customers manage their own settings." },
      { title: "Exports", text: "Download data for reports." },
    ],
  },

  /* ------------------------------------------------ CRM Solutions */
  "Custom Sales Pipelines": {
    heading: "Pipelines that match how you sell",
    intro: "Deal stages, quotas and forecasting built around your sales process.",
    challenges: [
      { title: "Generic stages", text: "Off-the-shelf CRMs do not fit your process." },
      { title: "No forecast", text: "It is hard to say what will close this month." },
      { title: "Hidden deals", text: "Managers cannot see where deals are stuck." },
    ],
    benefits: [
      { title: "Your stages", text: "A pipeline that mirrors your process." },
      { title: "Quotas", text: "Targets for each rep and team." },
      { title: "Forecasting", text: "Expected revenue by stage and date." },
      { title: "Deal views", text: "Boards and lists to see every deal." },
    ],
  },
  "Lead Capture & Routing": {
    heading: "Every lead to the right person, fast",
    intro: "Forms, assignment rules and SLA alerts so no enquiry waits.",
    challenges: [
      { title: "Leads in many places", text: "Website, ads and chats each hold some of them." },
      { title: "Slow response", text: "Leads go cold before anyone replies." },
      { title: "Unclear ownership", text: "Nobody knows whose lead it is." },
    ],
    benefits: [
      { title: "Lead forms", text: "Capture from your website and campaigns." },
      { title: "Assignment rules", text: "Route by region, product or workload." },
      { title: "SLA alerts", text: "Reminders when a lead is waiting too long." },
      { title: "Source tracking", text: "See where every lead came from." },
    ],
  },
  "Automated Follow-Ups": {
    heading: "Follow-ups that never slip",
    intro: "Email, SMS and WhatsApp sequences that keep every conversation moving.",
    challenges: [
      { title: "Forgotten follow-ups", text: "Busy teams miss the next step." },
      { title: "Repetitive messages", text: "The same emails are written again and again." },
      { title: "Wrong timing", text: "Messages go out too early or too late." },
    ],
    benefits: [
      { title: "Sequences", text: "Scheduled messages after each step." },
      { title: "Multi-channel", text: "Email, SMS and WhatsApp." },
      { title: "Templates", text: "Consistent messages your team can reuse." },
      { title: "Stop rules", text: "Sequences pause when a customer replies." },
    ],
  },
  "Support Ticketing & History": {
    heading: "Every customer conversation in one timeline",
    intro: "Support tickets and a unified history for each customer.",
    challenges: [
      { title: "Lost requests", text: "Issues get buried in inboxes." },
      { title: "No context", text: "Agents ask customers to repeat themselves." },
      { title: "No visibility", text: "It is hard to see open issues and response times." },
    ],
    benefits: [
      { title: "Ticketing", text: "Track every issue from open to solved." },
      { title: "Unified timeline", text: "Calls, emails, deals and tickets together." },
      { title: "Assignment", text: "The right agent for each ticket." },
      { title: "Reports", text: "Open tickets and response times." },
    ],
  },

  /* ------------------------------------------------ ERP Systems */
  "Inventory & Warehouse Control": {
    heading: "Know your stock in every location",
    intro: "Multi-location stock, SKUs and transfers kept up to date.",
    challenges: [
      { title: "Stock surprises", text: "Figures do not match what is on the shelf." },
      { title: "Many locations", text: "Stock across warehouses is hard to track." },
      { title: "Manual counts", text: "Updates depend on spreadsheets." },
    ],
    benefits: [
      { title: "Live stock levels", text: "Quantities by product and location." },
      { title: "SKU management", text: "Variants, barcodes and units." },
      { title: "Transfers", text: "Move stock between locations with a record." },
      { title: "Low stock alerts", text: "Know before you run out." },
    ],
    related: [
      { slug: "mapalu", text: "Sales, inventory, purchasing and team operations in one dashboard." },
      { slug: "impress", text: "Motorcycle parts system for store, purchase, dispatch, sales and accounts." },
    ],
  },
  "Procurement & Supplier POs": {
    heading: "Purchasing under control",
    intro: "Purchase orders, goods received notes and vendor ledgers in one place.",
    challenges: [
      { title: "Paper POs", text: "Orders are lost in email and paper." },
      { title: "Receiving errors", text: "Deliveries are not checked against orders." },
      { title: "Unclear balances", text: "Nobody knows what is owed to each supplier." },
    ],
    benefits: [
      { title: "Purchase orders", text: "Create, approve and send POs." },
      { title: "Goods received", text: "Record deliveries against each order." },
      { title: "Vendor ledgers", text: "Balances and history for each supplier." },
      { title: "Linked to stock", text: "Received goods update inventory." },
    ],
    related: [{ slug: "impress", text: "Motorcycle parts system for store, purchase, dispatch, sales and accounts." }],
  },
  "HR, Payroll & Attendance": {
    heading: "People operations in one system",
    intro: "Roles, shifts, leave and salary runs for your whole team.",
    challenges: [
      { title: "Attendance on paper", text: "Hours and shifts are hard to check." },
      { title: "Leave confusion", text: "Requests and balances are tracked by hand." },
      { title: "Payroll errors", text: "Salary runs take days and contain mistakes." },
    ],
    benefits: [
      { title: "Employee records", text: "Roles, documents and details in one place." },
      { title: "Shifts and attendance", text: "Schedules and check-ins." },
      { title: "Leave management", text: "Requests, approvals and balances." },
      { title: "Payroll", text: "Salary runs based on attendance and leave." },
    ],
  },
  "Finance & Reporting": {
    heading: "Your numbers, ready when you need them",
    intro: "Invoicing, tax summaries and P&L exports from the same system as your operations.",
    challenges: [
      { title: "Double entry", text: "Sales are typed again into the accounts." },
      { title: "Slow month-end", text: "Reports take days to prepare." },
      { title: "Tax time stress", text: "Figures are scattered across files." },
    ],
    benefits: [
      { title: "Invoicing", text: "Invoices created from sales and orders." },
      { title: "Tax summaries", text: "Totals ready for filing." },
      { title: "P&L exports", text: "Profit and loss for any period." },
      { title: "Filterable reports", text: "Drill into sales, costs and stock." },
    ],
    related: [{ slug: "mapalu", text: "Sales, inventory, purchasing and team operations in one dashboard." }],
  },

  /* ------------------------------------------------ Internal Systems & AI Integration */
  "AI Chatbots & Assistants": {
    heading: "AI assistants for support, onboarding and sales",
    intro: "Chatbots and copilots that answer questions and guide users around the clock.",
    challenges: [
      { title: "Same questions all day", text: "Your team repeats the same answers." },
      { title: "Slow replies", text: "Customers wait for office hours." },
      { title: "Lost leads", text: "Visitors leave without asking." },
    ],
    benefits: [
      { title: "Support assistant", text: "Answers from your own help content." },
      { title: "Onboarding guide", text: "Helps new users get started." },
      { title: "Sales copilot", text: "Qualifies leads and books calls." },
      { title: "Human handover", text: "Passes complex cases to your team." },
    ],
  },
  "Workflow Automation": {
    heading: "Let routine work run itself",
    intro: "Document parsing, routing and approvals automated end to end.",
    challenges: [
      { title: "Manual data entry", text: "Details are typed from documents by hand." },
      { title: "Approvals stall", text: "Requests wait in inboxes." },
      { title: "Copy errors", text: "Moving data by hand introduces mistakes." },
    ],
    benefits: [
      { title: "Document parsing", text: "Data pulled from invoices, forms and emails." },
      { title: "Routing", text: "Work sent to the right person or system." },
      { title: "Approvals", text: "Clear steps with reminders." },
      { title: "Audit trail", text: "A record of every step." },
    ],
    related: [{ slug: "house-of-play", text: "Product and supplier management for a large equipment catalog." }],
  },
  "RAG & Knowledge Search": {
    heading: "Answers from your own documents",
    intro: "Search across private docs, SOPs and past tickets with AI.",
    challenges: [
      { title: "Knowledge in silos", text: "Answers are spread across drives and tools." },
      { title: "Slow onboarding", text: "New staff cannot find how things are done." },
      { title: "Outdated answers", text: "People rely on memory." },
    ],
    benefits: [
      { title: "Private search", text: "Ask questions across your documents." },
      { title: "Cited answers", text: "Every answer links to its source." },
      { title: "Access control", text: "People only see what they are allowed to." },
      { title: "Always current", text: "New documents are added automatically." },
    ],
  },
  "Legacy Tool Connectors": {
    heading: "Connect the tools you already rely on",
    intro: "Internal ops dashboards and syncs that bring legacy systems together.",
    challenges: [
      { title: "Old systems", text: "Key data sits in tools without modern APIs." },
      { title: "Copy and paste", text: "Staff move data between systems by hand." },
      { title: "No single view", text: "Managers check several tools for one answer." },
    ],
    benefits: [
      { title: "Connectors", text: "Data synced from legacy tools." },
      { title: "Ops dashboards", text: "One view across your systems." },
      { title: "Scheduled syncs", text: "Data kept up to date automatically." },
      { title: "Gradual upgrade", text: "Modernise without replacing everything at once." },
    ],
    related: [{ slug: "impress", text: "Motorcycle parts system for store, purchase, dispatch, sales and accounts." }],
  },

  /* ------------------------------------------------ CMS Development */
  "WordPress & Elementor Builds": {
    heading: "WordPress sites your team can edit",
    intro: "Editable marketing sites and blogs built on WordPress and Elementor.",
    challenges: [
      { title: "Waiting for a developer", text: "Small changes take days." },
      { title: "Broken layouts", text: "Edits break the design." },
      { title: "Slow, bloated themes", text: "Pages load slowly." },
    ],
    benefits: [
      { title: "Visual editing", text: "Update pages with Elementor." },
      { title: "Reusable sections", text: "Build new pages from approved blocks." },
      { title: "Blog ready", text: "Categories, authors and SEO settings." },
      { title: "Lightweight build", text: "Only the plugins you need." },
    ],
  },
  "WooCommerce Stores": {
    heading: "Add a store to your WordPress site",
    intro: "Product catalogs, shipping rules and plugins on WooCommerce.",
    challenges: [
      { title: "Separate store", text: "Shop and content live on different platforms." },
      { title: "Shipping headaches", text: "Rates and zones are hard to set up." },
      { title: "Plugin overload", text: "Too many plugins slow the store down." },
    ],
    benefits: [
      { title: "Product catalog", text: "Categories, variations and stock." },
      { title: "Shipping rules", text: "Zones, rates and free-shipping thresholds." },
      { title: "Payments", text: "Trusted gateways at checkout." },
      { title: "Careful plugin choice", text: "Only what the store needs." },
    ],
    related: [{ slug: "heiston", text: "WooCommerce store for mobile LCD spare parts." }],
  },
  "Headless CMS Setup": {
    heading: "One content source for web and apps",
    intro: "Content APIs for your website and mobile apps with Strapi or Sanity.",
    challenges: [
      { title: "Content copied", text: "The same text is updated in several places." },
      { title: "Locked-in frontends", text: "The CMS limits how the site is built." },
      { title: "Slow sites", text: "Traditional CMS pages load slowly." },
    ],
    benefits: [
      { title: "Structured content", text: "Content types that match your business." },
      { title: "Content API", text: "One source for web, app and more." },
      { title: "Editor friendly", text: "A clean editor for your team." },
      { title: "Fast frontends", text: "Sites built with modern frameworks." },
    ],
  },
  "Speed & Technical SEO": {
    heading: "Faster pages that search engines understand",
    intro: "Caching, schema markup and Core Web Vitals improvements.",
    challenges: [
      { title: "Slow pages", text: "Visitors leave before the page loads." },
      { title: "Poor Core Web Vitals", text: "Performance holds back rankings." },
      { title: "Missing structure", text: "Search engines cannot read your content well." },
    ],
    benefits: [
      { title: "Caching and CDN", text: "Pages served quickly worldwide." },
      { title: "Core Web Vitals", text: "Faster loading and stable layouts." },
      { title: "Schema markup", text: "Rich results for products, articles and FAQs." },
      { title: "Technical fixes", text: "Sitemaps, redirects and indexing." },
    ],
  },

  /* ------------------------------------------------ Graphic Design & Brand Identity */
  "Brand Identity & Guidelines": {
    heading: "A brand that looks the same everywhere",
    intro: "Logos, typography and visual systems with clear guidelines.",
    challenges: [
      { title: "Inconsistent look", text: "Every asset feels like a different brand." },
      { title: "No guidelines", text: "Teams guess colors and fonts." },
      { title: "Outgrown logo", text: "The brand no longer fits the business." },
    ],
    benefits: [
      { title: "Logo design", text: "A mark that works at every size." },
      { title: "Color and type", text: "A palette and fonts that match." },
      { title: "Brand guidelines", text: "Rules your team can follow." },
      { title: "Asset kit", text: "Files ready for web, social and print." },
    ],
  },
  "UI/UX & Product Mockups": {
    heading: "Interfaces people understand at first glance",
    intro: "Web, mobile and dashboard interfaces designed in Figma.",
    challenges: [
      { title: "Confusing screens", text: "Users do not know what to do next." },
      { title: "Building blind", text: "Development starts without a clear design." },
      { title: "Inconsistent UI", text: "Every screen looks different." },
    ],
    benefits: [
      { title: "User flows", text: "Journeys mapped before design." },
      { title: "Wireframes", text: "Layouts agreed early." },
      { title: "High-fidelity mockups", text: "Polished screens ready for build." },
      { title: "Clickable prototypes", text: "Test the flow before writing code." },
    ],
  },
  "Ad Creatives & Carousels": {
    heading: "Ads that stop the scroll",
    intro: "Creatives and carousels for paid social and product launches.",
    challenges: [
      { title: "Ads that blend in", text: "Generic creatives get scrolled past." },
      { title: "Off-brand ads", text: "Each campaign looks different." },
      { title: "Wrong sizes", text: "Assets do not fit every placement." },
    ],
    benefits: [
      { title: "Ad creatives", text: "Graphics built for each platform." },
      { title: "Carousels", text: "Multi-slide stories for products and offers." },
      { title: "Launch assets", text: "A matching set for every launch." },
      { title: "Every size", text: "Formats for feeds, stories and reels." },
    ],
  },
  "Print & Pitch Materials": {
    heading: "Materials that make a strong first impression",
    intro: "Company profiles, pitch decks and marketing collateral.",
    challenges: [
      { title: "Outdated profile", text: "The company profile no longer reflects you." },
      { title: "Text-heavy decks", text: "Pitches lose attention." },
      { title: "Mixed materials", text: "Printed items do not match the brand." },
    ],
    benefits: [
      { title: "Company profiles", text: "Your story, services and work." },
      { title: "Pitch decks", text: "Clear slides that support your message." },
      { title: "Print collateral", text: "Brochures, flyers and business cards." },
      { title: "Print-ready files", text: "Correct sizes and color for printing." },
    ],
  },

  /* ------------------------------------------------ DevOps Consulting */
  "Cloud Setup & Migration": {
    heading: "Cloud infrastructure set up right",
    intro: "Networks, compute and storage, and moves between providers with minimal downtime.",
    challenges: [
      { title: "Unclear setup", text: "Nobody knows how the servers are configured." },
      { title: "Risky migrations", text: "Moving hosts threatens downtime." },
      { title: "Rising bills", text: "Resources are bigger than needed." },
    ],
    benefits: [
      { title: "Cloud setup", text: "Networks, servers and storage on AWS or DigitalOcean." },
      { title: "Planned migrations", text: "Step-by-step moves with a way back." },
      { title: "Right-sizing", text: "Resources matched to your traffic." },
      { title: "Documentation", text: "A record of how everything is set up." },
    ],
  },
  "CI/CD Pipelines": {
    heading: "Release with confidence",
    intro: "Automated build, test and deploy workflows.",
    challenges: [
      { title: "Manual deployments", text: "Releases depend on one person." },
      { title: "Bugs in production", text: "Changes go live without tests." },
      { title: "Slow releases", text: "Shipping takes hours." },
    ],
    benefits: [
      { title: "Automated builds", text: "Every change built the same way." },
      { title: "Automated tests", text: "Problems caught before release." },
      { title: "One-click deploys", text: "Release to staging and production." },
      { title: "Rollbacks", text: "Return to the last good version quickly." },
    ],
  },
  "Containers & Orchestration": {
    heading: "The same environment everywhere",
    intro: "Docker and Kubernetes for repeatable staging and production environments.",
    challenges: [
      { title: "Works on my machine", text: "Code behaves differently in each environment." },
      { title: "Hard to scale", text: "Adding capacity is manual." },
      { title: "Messy servers", text: "Each server is set up differently." },
    ],
    benefits: [
      { title: "Docker containers", text: "Apps packaged with everything they need." },
      { title: "Kubernetes", text: "Scaling and restarts handled automatically." },
      { title: "Staging that matches", text: "Test in an environment like production." },
      { title: "Infrastructure as code", text: "Setups kept in Terraform." },
    ],
  },
  "Monitoring, Backups & Security": {
    heading: "Know before your users do",
    intro: "Alerts, SSL, access control and disaster recovery.",
    challenges: [
      { title: "Silent failures", text: "Problems are found by customers." },
      { title: "No backups", text: "Lost data would be hard to recover." },
      { title: "Loose access", text: "Too many people have full access." },
    ],
    benefits: [
      { title: "Monitoring and alerts", text: "Know when something goes wrong." },
      { title: "Backups", text: "Scheduled backups and tested restores." },
      { title: "SSL and IAM", text: "Encrypted traffic and least-privilege access." },
      { title: "Disaster recovery", text: "A plan to get back online." },
    ],
  },

  /* ------------------------------------------------ Social Media Marketing */
  "Content Strategy & Calendars": {
    heading: "A plan for every post",
    intro: "Platform-specific hooks, formats and posting schedules.",
    challenges: [
      { title: "Posting without a plan", text: "Content goes out with no clear goal." },
      { title: "Quiet channels", text: "Accounts go weeks without updates." },
      { title: "Same post everywhere", text: "Content is not adapted to each platform." },
    ],
    benefits: [
      { title: "Content strategy", text: "Goals, audience and themes." },
      { title: "Content calendar", text: "What to post, where and when." },
      { title: "Platform formats", text: "Hooks and formats for each network." },
      { title: "Monthly review", text: "What worked and what to change." },
    ],
  },
  "Paid Social & Ad Campaigns": {
    heading: "Ads that reach the right people",
    intro: "Targeting, A/B testing, retargeting and scaling what works.",
    challenges: [
      { title: "Wasted spend", text: "Ads reach people who will never buy." },
      { title: "No testing", text: "Campaigns run on guesses." },
      { title: "Unclear results", text: "It is hard to tell which ads pay off." },
    ],
    benefits: [
      { title: "Audience targeting", text: "Interests, lookalikes and locations." },
      { title: "A/B testing", text: "Creatives and copy tested against each other." },
      { title: "Retargeting", text: "Reach people who visited or engaged." },
      { title: "Clear reporting", text: "Spend, results and return." },
    ],
  },
  "Short-Form Video & Reels": {
    heading: "Short videos people watch to the end",
    intro: "Scripts, editing and captions for reels and short-form video.",
    challenges: [
      { title: "No video", text: "Feeds favour short video." },
      { title: "Low watch time", text: "Viewers swipe away in seconds." },
      { title: "Time to edit", text: "Making video takes too long." },
    ],
    benefits: [
      { title: "Scripts and hooks", text: "Openings that hold attention." },
      { title: "Editing", text: "Cuts, music and pacing." },
      { title: "Captions", text: "Readable with the sound off." },
      { title: "Regular output", text: "A steady flow of new videos." },
    ],
  },
  "Community & Account Management": {
    heading: "Accounts that are active and responsive",
    intro: "Replies, DMs, profile optimisation and monthly reporting.",
    challenges: [
      { title: "Unanswered messages", text: "Comments and DMs go unread." },
      { title: "Weak profiles", text: "Bios and highlights do not explain the business." },
      { title: "No reporting", text: "It is hard to see progress." },
    ],
    benefits: [
      { title: "Replies and DMs", text: "Timely responses to your audience." },
      { title: "Profile optimisation", text: "Bios, links and highlights." },
      { title: "Community building", text: "Conversations that bring people back." },
      { title: "Monthly reports", text: "Growth and engagement explained." },
    ],
  },
};

const details: Record<string, SubServiceDetails> = { ...webApp, ...saasCrmErp, ...aiCmsDesign, ...devopsSocial };

export type SubServicePage = SubServiceContent & SubServiceDetails & {
  service: MenuService;
  name: string;
  slug: string;
  /** The other sub-services of the same menu entry */
  siblings: { name: string; text: string; href: string }[];
};

/** Every sub-service page, in menu order */
export const subServicePages: SubServicePage[] = serviceMenu.flatMap((service) =>
  service.subServices.map((sub) => ({
    ...content[sub.name],
    ...details[sub.name],
    service,
    name: sub.name,
    slug: subSlug(sub.name),
    siblings: service.subServices
      .filter((s) => s.name !== sub.name)
      .map((s) => ({ ...s, href: subServiceHref(service, s.name) })),
  })),
);

/** `serviceSlug` is the last part of the service's href, like "web-development" */
export const findSubServicePage = (serviceSlug: string, slug: string) =>
  subServicePages.find((p) => p.service.href === `/services/${serviceSlug}` && p.slug === slug);
