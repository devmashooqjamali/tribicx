/*
  Service detail pages at /services/<slug>, from the Tribicx service page content.
  Sub-services and the technology stack come from serviceMenu (matched by href),
  and related work links to projects in projects.ts by slug.
  Slugs of pages that already existed are kept so old links keep working.
*/

export type Point = { title: string; text: string };

export type ServicePage = {
  slug: string;
  /** Service name: hero tagline, footer link and page title */
  label: string;
  heading: string;
  intro: string;
  image: string;
  challenges: Point[];
  benefits: Point[];
  /** Project slugs from projects.ts, with the line shown for each */
  related: { slug: string; text: string }[];
};

const img = {
  services: "/assets/img/services/hero.webp",
  office: "/assets/img/about/office.webp",
  team: "/assets/img/saas/team.webp",
  coding: "/assets/img/saas/coding.webp",
};

export const servicePages: ServicePage[] = [
  {
    slug: "web-development",
    label: "Website Development",
    heading: "Websites built to perform and convert",
    intro: "Fast, responsive websites and online stores that turn visitors into customers.",
    image: img.services,
    challenges: [
      { title: "Slow pages", text: "Visitors leave when a site takes too long to load." },
      { title: "Poor on phones", text: "A desktop-only layout loses mobile customers." },
      { title: "Traffic without sales", text: "Unclear navigation and checkout stop people from buying." },
    ],
    benefits: [
      { title: "Responsive design", text: "Layouts that work on phones, tablets and desktops." },
      { title: "Online stores", text: "Clear product categories and a smooth checkout." },
      { title: "Fast performance", text: "Lean pages that load quickly." },
      { title: "Conversion focus", text: "Clear paths to enquiry, booking or purchase." },
    ],
    related: [
      { slug: "lunar-solar", text: "UK solar website with an interactive savings estimator." },
      { slug: "heiston", text: "WooCommerce store for mobile LCD spare parts." },
      { slug: "cars245", text: "Auto parts store with vehicle-based search and worldwide delivery." },
    ],
  },
  {
    slug: "mobile-app-development",
    label: "Application Development",
    heading: "Mobile apps for iOS and Android",
    intro: "Cross-platform apps backed by scalable architecture.",
    image: img.coding,
    challenges: [
      { title: "Two platforms, two budgets", text: "Building iOS and Android separately costs time and money." },
      { title: "Apps that stall as you grow", text: "A weak backend struggles with more users." },
      { title: "Confusing journeys", text: "Users drop off when booking or buying is hard." },
    ],
    benefits: [
      { title: "Cross-platform build", text: "One React Native codebase for iOS and Android." },
      { title: "Scalable backend", text: "Node.js services that grow with your users." },
      { title: "Intuitive experience", text: "Screens designed around what users need to do." },
      { title: "Dashboards", text: "Panels to manage users and operations." },
    ],
    related: [
      { slug: "tradedge", text: "Real-time trading signals from multiple providers in one app." },
      { slug: "kajnow", text: "Discover, book and manage service appointments." },
      { slug: "click-to-integrate", text: "Mobile repair bookings and a spare parts marketplace in one platform." },
    ],
  },
  {
    slug: "saas-development",
    label: "SaaS Development",
    heading: "SaaS products ready for subscribers",
    intro: "Subscription-based SaaS products with multi-tenant architecture and billing.",
    image: img.team,
    challenges: [
      { title: "One copy per client", text: "Separate installs become hard to maintain." },
      { title: "Manual billing", text: "Chasing payments by hand does not scale." },
      { title: "Idea to product", text: "It is hard to know what to build first." },
    ],
    benefits: [
      { title: "Multi-tenant architecture", text: "Many customers on one platform." },
      { title: "Subscription billing", text: "Plans and recurring payments built in." },
      { title: "User management", text: "Accounts, roles and permissions." },
      { title: "Room to scale", text: "Infrastructure that grows with demand." },
    ],
    related: [],
  },
  {
    slug: "cms-development",
    label: "CMS Development",
    heading: "Content your team can manage itself",
    intro: "WordPress and custom CMS platforms your team can manage with ease.",
    image: img.office,
    challenges: [
      { title: "Waiting for a developer", text: "Small text changes take days." },
      { title: "Messy content", text: "Pages and products are hard to organise." },
      { title: "Rigid templates", text: "The site cannot grow with the business." },
    ],
    benefits: [
      { title: "WordPress builds", text: "A familiar editor for your team." },
      { title: "Custom CMS", text: "Built around your own content types." },
      { title: "WooCommerce", text: "Add a store to your content site." },
      { title: "Easy editing", text: "Update pages without writing code." },
    ],
    related: [{ slug: "heiston", text: "WooCommerce store for mobile LCD spare parts." }],
  },
  {
    slug: "crm-solutions",
    label: "CRM Solutions",
    heading: "A CRM built around your sales process",
    intro: "Custom CRMs to manage leads, customers, sales pipelines and follow-ups.",
    image: img.team,
    challenges: [
      { title: "Leads slip away", text: "Enquiries sit in chats and spreadsheets." },
      { title: "Missed follow-ups", text: "Nobody knows who to contact next." },
      { title: "No clear pipeline", text: "It is hard to see where deals stand." },
    ],
    benefits: [
      { title: "Lead management", text: "Capture and track every enquiry." },
      { title: "Customer records", text: "Each customer's details in one place." },
      { title: "Sales pipelines", text: "See every deal by stage." },
      { title: "Follow-ups", text: "Keep the next action visible." },
    ],
    related: [],
  },
  {
    slug: "erp-systems",
    label: "ERP Systems",
    heading: "One system for your operations",
    intro: "Integrated ERP for inventory, purchasing, HR, finance and reporting.",
    image: img.office,
    challenges: [
      { title: "Disconnected tools", text: "The same data is typed in again and again." },
      { title: "Stock surprises", text: "Inventory figures are out of date." },
      { title: "Slow reporting", text: "Getting a full picture takes days." },
    ],
    benefits: [
      { title: "Inventory and purchasing", text: "Stock and orders linked together." },
      { title: "HR", text: "Employees, roles and tasks." },
      { title: "Finance", text: "Sales and accounts in the same system." },
      { title: "Reporting", text: "Filterable reports for decisions." },
    ],
    related: [
      { slug: "mapalu", text: "Sales, inventory, purchasing and team operations in one dashboard." },
      { slug: "impress", text: "Motorcycle parts system for store, purchase, dispatch, sales and accounts." },
    ],
  },
  {
    slug: "ai-machine-learning",
    label: "Internal Systems & AI Integration",
    heading: "Smarter internal systems with AI",
    intro:
      "We manage your internal business systems and integrate AI chatbots, chat assistants and smart automation.",
    image: img.coding,
    challenges: [
      { title: "Repetitive questions", text: "Your team answers the same things all day." },
      { title: "Manual routine work", text: "Hours go into tasks software can handle." },
      { title: "Unmanaged systems", text: "Internal tools break with no clear owner." },
    ],
    benefits: [
      { title: "System management", text: "We look after your internal business systems." },
      { title: "AI chatbots", text: "Answers for common customer questions." },
      { title: "Chat assistants", text: "Help for your team and your customers." },
      { title: "Smart automation", text: "Routine steps run on their own." },
    ],
    related: [
      { slug: "house-of-play", text: "Product and supplier management for a large equipment catalog." },
      { slug: "impress", text: "Motorcycle parts system for store, purchase, dispatch, sales and accounts." },
    ],
  },
  {
    slug: "devops-consulting",
    label: "DevOps Consulting",
    heading: "Infrastructure that scales with you",
    intro: "Cloud setup, CI/CD pipelines and infrastructure for growing products.",
    image: img.services,
    challenges: [
      { title: "Risky releases", text: "Manual deployments cause errors and downtime." },
      { title: "Growing traffic", text: "Servers struggle when demand rises." },
      { title: "Unclear cloud setup", text: "Nobody is sure how things are configured." },
    ],
    benefits: [
      { title: "Cloud setup", text: "An environment suited to your product." },
      { title: "CI/CD pipelines", text: "Automated build, test and release." },
      { title: "Scalable infrastructure", text: "Capacity that grows with you." },
      { title: "Guidance", text: "Advice on your setup and next steps." },
    ],
    related: [],
  },
  {
    slug: "graphic-design",
    label: "Graphic Design & Brand Identity",
    heading: "Brands people notice and remember",
    intro: "Brand identities, product interfaces and creatives that look like one company everywhere.",
    image: img.office,
    challenges: [
      { title: "Inconsistent look", text: "Every post, page and deck feels like a different brand." },
      { title: "No design system", text: "Each new asset starts from scratch." },
      { title: "Hard-to-use screens", text: "Good products lose users to confusing interfaces." },
    ],
    benefits: [
      { title: "Brand identity", text: "Logo, colors and type that match." },
      { title: "UI/UX design", text: "Web, mobile and dashboard screens." },
      { title: "Creatives", text: "Graphics for posts, ads and print." },
      { title: "Guidelines", text: "Rules your team can follow." },
    ],
    related: [],
  },
  {
    slug: "social-media-marketing",
    label: "Social Media Marketing",
    heading: "Social channels that grow your business",
    intro: "Content strategy, short-form video, paid campaigns and community management.",
    image: img.team,
    challenges: [
      { title: "Quiet channels", text: "Social accounts go weeks without updates." },
      { title: "No plan", text: "Content goes out without a clear goal." },
      { title: "Ad spend without return", text: "Campaigns run without testing or tracking." },
    ],
    benefits: [
      { title: "Content strategy", text: "A plan for what to post and why." },
      { title: "Short-form video", text: "Reels and TikToks made for reach." },
      { title: "Paid campaigns", text: "Tested, tracked and scaled ads." },
      { title: "Monthly reporting", text: "Reach, engagement and results." },
    ],
    related: [],
  },
  {
    slug: "ecommerce-development",
    label: "Ecommerce Development",
    heading: "Online Stores Built to Sell",
    intro: "Shopify, WooCommerce and custom storefronts with smooth checkout, fast pages and the integrations you need.",
    image: img.services,
    challenges: [
      { title: "Abandoned carts", text: "Buyers leave at a long or confusing checkout." },
      { title: "Hard-to-find products", text: "Large catalogs without good search and filters." },
      { title: "Manual order work", text: "Orders and stock copied between tools by hand." },
    ],
    benefits: [
      { title: "Store design", text: "A storefront that fits your brand." },
      { title: "Smooth checkout", text: "Fewer steps and more ways to pay." },
      { title: "Integrations", text: "Inventory, shipping and email connected." },
      { title: "Growth", text: "Speed work, testing and analytics." },
    ],
    related: [
      { slug: "cars245", text: "Auto parts store with vehicle-based search and worldwide delivery." },
      { slug: "heiston", text: "WooCommerce store for a bulk mobile LCD supplier." },
      { slug: "sunraysia-supplements", text: "Supplement store with shop-by-goal and bold branding." },
    ],
  },
  {
    slug: "blockchain-development",
    label: "Blockchain Development",
    heading: "Secure Blockchain Solutions",
    intro: "Smart contracts, decentralised apps and Web3 integrations, built and tested with security first.",
    image: img.coding,
    challenges: [
      { title: "Permanent mistakes", text: "Bugs in deployed contracts cannot be undone." },
      { title: "Confusing Web3", text: "Wallets and gas fees turn users away." },
      { title: "Wrong fit", text: "Blockchain used where it adds nothing." },
    ],
    benefits: [
      { title: "Smart contracts", text: "Written, tested and ready for audit." },
      { title: "dApps", text: "Front ends that make on-chain features simple." },
      { title: "Wallets", text: "Easy connection and onboarding." },
      { title: "Honest advice", text: "Blockchain only where it helps." },
    ],
    related: [],
  },
];
export const findServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

/** The choices of the "Service" field in the contact form */
export const contactServices = [...servicePages.map((page) => page.label), "Not sure yet"];
