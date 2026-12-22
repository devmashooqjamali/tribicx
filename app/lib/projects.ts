export const categories = ["All Projects", "Web & Apps", "Custom Software & CRM", "AI Agents & Chatbots"] as const;
export type Category = (typeof categories)[number];
export type ProjectCategory = Exclude<Category, "All Projects">;

export type Project = {
  /** Last part of the page address: /portfolio/<slug> */
  slug: string;
  title: string;
  /** Filters this project shows under (it can be in more than one) */
  categories: ProjectCategory[];
  /** Short label on the card, like "Mobile App" or "Admin Panel" */
  kind: string;
  /** Decides the wording of the general detail-page text */
  platform: "app" | "website" | "software";
  /** Two or three facts shown under the title: technology, industry or market */
  tags: string[];
  // Put the file in public/assets/img/portfolio/ and set its path here.
  image: string;
  /**
   * How the picture sits in its card. "cover" fills it (for full mockup scenes),
   * "contain" places it on a plain stage in the stage color (for cut-out mockups),
   * "browser" shows a flat screenshot inside a browser window on the stage.
   */
  fit?: "cover" | "contain" | "browser";
  stage?: string;
  /** More pictures for the detail page. Until there are some, the main image is repeated. */
  gallery?: string[];
  /** Big heading and first lines of the detail page */
  headline: string;
  summary: string;
  /** Use these to replace the general text of the detail page for one project */
  details?: Partial<ProjectDetails>;
};

export type ProjectDetails = {
  overview: string;
  experience: string;
  challenge: string;
  engagement: string;
  design: string;
  designPoints: string[];
  solution: string;
  solutionPoints: string[];
  results: string[];
};

const img = (file: string) => `/assets/img/portfolio/${file}`;

/** In order of how they are featured: the home page shows the first ones of each filter. */
export const projects: Project[] = [
  {
    slug: "click-to-integrate",
    title: "Click To Integrate",
    categories: ["Web & Apps", "Custom Software & CRM"],
    kind: "Web, App & Dashboard",
    platform: "software",
    tags: ["Marketplace", "Booking & escrow", "Admin panel"],
    image: img("click-to-integrate.webp"),
    gallery: [img("click-to-integrate.webp"), img("cti-devices.webp"), img("cti-dashboard.webp"), img("cti-customer.webp")],
    headline: "One Platform for Mobile Repairs and Spare Parts",
    summary: "A platform that connects customers with verified repair technicians, with a spare parts marketplace, a repairman app and dashboard, and a central admin panel.",
    details: {
      solutionPoints: [
        "Customers find nearby repairmen, book instantly or post jobs to receive offers",
        "Real-time chat, escrow-based payments, order tracking and wallets",
        "Repairmen browse jobs, place bids and track their earnings",
        "Admins manage users, KYC, disputes, staff roles, inventory and commissions",
      ],
    },
  },
  {
    slug: "pet-ai-coach",
    title: "Pet AI Coach",
    categories: ["AI Agents & Chatbots", "Web & Apps"],
    kind: "AI Mobile App",
    platform: "app",
    tags: ["AI chat & voice", "iOS & Android"],
    image: img("pet-ai.webp"),
    headline: "AI Coaching App for Pet Owners",
    summary: "A mobile app where pet owners chat or talk with an AI coach about the diet, health, and training of their pets.",
  },
  {
    slug: "impress",
    title: "Impress Engineering",
    categories: ["Custom Software & CRM"],
    kind: "Management System",
    platform: "software",
    tags: ["Store & purchase", "Dispatch", "Accounts"],
    image: img("impress.webp"),
    headline: "Motorcycle Parts Management System",
    summary: "One web system that runs store, purchase, dispatch, sales and accounts for a motorcycle parts business, with a quality check on every incoming part.",
    details: {
      solutionPoints: [
        "Master entries for accounts, cities and other core records",
        "Inward and quality control against purchase orders",
        "QC reports by date, vendor, item and PO balance",
        "Secure login with a system administrator account",
      ],
    },
  },
  {
    slug: "lunar-solar",
    title: "Lunar Solar",
    categories: ["Web & Apps"],
    kind: "Website & ROI Calculator",
    platform: "website",
    tags: ["Solar energy", "United Kingdom"],
    image: img("lunar-solar.webp"),
    headline: "Solar Energy Website with a Savings Calculator",
    summary: "A conversion-focused website for a UK solar specialist that turns complex energy data into clear savings and makes booking a free survey easy.",
    details: {
      solutionPoints: [
        "Solar and battery ROI estimator with annual savings, grid dependency and CO2 impact",
        "Showcase of solar PV, batteries, EV chargers and air-to-water machines",
        "Case studies with system specs and real-world performance",
        "Accreditations, free estimates and 30-minute survey booking",
      ],
    },
  },
  {
    slug: "mapalu",
    title: "Mapalu",
    categories: ["Custom Software & CRM"],
    kind: "Admin Panel",
    platform: "software",
    tags: ["Sales & inventory", "HR & purchasing"],
    image: img("mapalu.webp"),
    headline: "Store and Inventory Management System",
    summary: "An admin panel that brings sales, inventory, purchasing and team operations into one place, with real-time visibility for store owners.",
    details: {
      solutionPoints: [
        "Sales summary with revenue, orders, taxes, discounts and returns by date",
        "Product, category, customer and supplier management with stock and pricing",
        "Purchase orders with live order states",
        "Administrators, roles, employees and task management",
      ],
    },
  },
  {
    slug: "tradedge",
    title: "TradEdge",
    categories: ["Web & Apps"],
    kind: "Mobile App",
    platform: "app",
    tags: ["React Native", "Node.js", "FinTech"],
    image: img("tradedge.webp"),
    headline: "Trading Signal App for Traders",
    summary: "A mobile app that brings real-time trading signals from multiple providers into one platform, built with React Native and Node.js.",
  },
  {
    slug: "kajnow",
    title: "KajNow",
    categories: ["Web & Apps"],
    kind: "Mobile App",
    platform: "app",
    tags: ["Service booking", "React Native"],
    image: img("kajnow.webp"),
    fit: "contain",
    stage: "#fbeee3",
    headline: "Service Booking App",
    summary: "A mobile app that connects people with service providers, so they can discover, schedule and manage appointments in one place.",
  },
  {
    slug: "house-of-play",
    title: "House of Play",
    categories: ["Custom Software & CRM"],
    kind: "Admin Platform",
    platform: "software",
    tags: ["Products & suppliers", "Reports"],
    image: img("house-of-play.webp"),
    fit: "contain",
    stage: "#f7f7f7",
    gallery: [img("house-of-play.webp"), img("house-of-play-wide.webp")],
    headline: "Product and Supplier Management System",
    summary: "An admin platform that keeps the pricing, data and media of a large play equipment catalog organized, and shows the team exactly what is still missing.",
    details: {
      solutionPoints: [
        "Product management with cost, markup and sell price",
        "Data completeness report for missing thumbnails, specs, CAD files and visuals",
        "Bulk CSV import and export for a large catalog",
        "Supplier and user management with roles and reports",
      ],
    },
  },
  {
    slug: "cars245",
    title: "Cars245",
    categories: ["Web & Apps"],
    kind: "E-commerce Website",
    platform: "website",
    tags: ["4.2M+ products", "Worldwide shipping"],
    image: img("cars245.webp"),
    fit: "browser",
    stage: "#123a6b",
    gallery: [img("cars245.webp"), img("cars245-catalog.webp"), img("cars245-product.webp")],
    headline: "Auto Parts Store with Shop by Vehicle",
    summary: "A global online store for auto parts, with vehicle-based search, a catalog of millions of products and worldwide delivery.",
  },
  {
    slug: "gorun-fitness",
    title: "GoRun Fitness",
    categories: ["Web & Apps", "AI Agents & Chatbots"],
    kind: "Mobile App",
    platform: "app",
    tags: ["Built-in chatbot", "Fitness"],
    image: img("gorun-fitness.webp"),
    headline: "Fitness App with Real-Time Feedback",
    summary: "A fitness app that helps runners set goals, get real-time feedback, and ask a built-in chatbot for help.",
  },
  {
    slug: "heiston",
    title: "Heiston Bulk Mobile LCD",
    categories: ["Web & Apps"],
    kind: "E-commerce Website",
    platform: "website",
    tags: ["WordPress", "WooCommerce"],
    image: img("heiston.webp"),
    headline: "Online Store for a Global LCD Screen Supplier",
    summary: "A WordPress and WooCommerce store that presents a bulk mobile LCD supplier to distributors, with clear categories and a smooth checkout.",
  },
  {
    slug: "velin",
    title: "Velin",
    categories: ["Web & Apps"],
    kind: "Online Store",
    platform: "website",
    tags: ["Fashion", "E-commerce"],
    image: img("velin.webp"),
    headline: "Online Store for a Modern Bag Brand",
    summary: "An elegant online store for a handbag brand, designed to feel premium on desktop and on mobile.",
  },
  {
    slug: "global-select",
    title: "Global Select",
    categories: ["Web & Apps"],
    kind: "Marketplace",
    platform: "website",
    tags: ["E-commerce", "Italy"],
    image: img("global-select.webp"),
    headline: "Online Marketplace for Everyday Deals",
    summary: "An online store for the Italian market with offers, product categories, and simple shopping from start to finish.",
  },
  {
    slug: "i-have-the-power",
    title: "I Have The Power",
    categories: ["Web & Apps"],
    kind: "Website",
    platform: "website",
    tags: ["Personal growth", "Portugal"],
    image: img("i-have-the-power.webp"),
    headline: "Website for a Personal Growth Brand",
    summary: "A website for a Portuguese personal growth brand, designed to look the same on laptop, tablet, and phone.",
  },
  {
    slug: "sunraysia-supplements",
    title: "Sunraysia Supplements",
    categories: ["Web & Apps"],
    kind: "Online Store",
    platform: "website",
    tags: ["Supplements", "Australia"],
    image: img("sunraysia.webp"),
    headline: "Online Store for Fitness Supplements",
    summary: "An Australian supplement store with clear categories, bold branding, and an easy way to find the right product.",
  },
];

/** Projects shown under one filter */
export const projectsIn = (category: Category) =>
  category === "All Projects" ? projects : projects.filter((p) => p.categories.includes(category));

/** General text for the detail page. It names the project and fits its type. */
export function getDetails(project: Project): ProjectDetails {
  const { title } = project;
  const product = { app: "app", website: "website", software: "system" }[project.platform];

  return {
    overview: `${project.summary} Our team worked on the structure, the look, and the details of every screen, so that ${title} is clear to new visitors and comfortable for people who come back often.`,
    experience: `We planned each screen of the ${product} around what people want to do first. Text is easy to read, buttons are easy to find, and every step leads naturally to the next one.`,
    challenge: `${title} needed a ${product} that explains a lot without feeling crowded. The challenge was to keep the brand personality strong while making every important action quick and simple.`,
    engagement: `A clear layout, strong visuals, and consistent screens give people a reason to stay longer and explore more of what ${title} offers.`,
    design: `Good design makes a brand feel reliable. We built one visual language for ${title} and used it on every screen.`,
    designPoints: [
      "One consistent style for colors, type, and icons",
      "Clear headings that guide people through the content",
      "Layouts with enough space to keep the focus on what matters",
      "Reusable parts that keep new screens in the same style",
    ],
    solution: `We delivered a ${product} that is simple on the surface and well organized underneath, so ${title} can keep growing without starting over.`,
    solutionPoints: [
      "Simple navigation with the main actions always in reach",
      "Screens planned for small and large displays",
      "Content arranged in the order people look for it",
      "A structure that is easy to update and extend",
    ],
    results: [
      "A complete, modern look",
      "Clear path for every user",
      "Consistent brand style",
      "Easy to read content",
      "Design ready for all screen sizes",
      "Organized screens and sections",
      "Reusable design components",
      "Room to add new features",
    ],
    ...project.details,
  };
}
