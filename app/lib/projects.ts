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
  /**
   * Shows the main picture in a lower 16:9 frame at the top of the detail page, for 4:3 scenes that would
   * be taller than the screen. The value is the vertical position of the crop: 0% keeps the top, 100% the bottom.
   */
  wideCrop?: string;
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
  /** Second paragraph of the overview: what this product does for the people who use it */
  overviewMore?: string;
  experience: string;
  challenge: string;
  design: string;
  designPoints: string[];
  solution: string;
  solutionPoints: string[];
  results: string[];
};

const img = (file: string) => `/assets/img/portfolio/${file}`;

/** Mockups of one project, from public/assets/img/portfolio/<folder>/<name>.webp. The first one is the main image. */
const mockups = (folder: string, ...names: string[]) => names.map((name) => img(`${folder}/${name}.webp`));

/** In order of how they are featured: the home page shows the first ones of each filter. */
export const projects: Project[] = [
  {
    slug: "click-to-integrate",
    title: "Click To Integrate",
    categories: ["Web & Apps", "Custom Software & CRM"],
    kind: "Web, App & Dashboard",
    platform: "software",
    tags: ["Marketplace", "Booking & escrow", "Admin panel"],
    image: img("click-to-integrate/dashboard-monitor.webp"),
    gallery: mockups("click-to-integrate", "dashboard-monitor", "sell-phones", "repairman-app", "customer-app", "tech-repairs"),
    headline: "One Platform for Mobile Repairs and Spare Parts",
    summary: "A platform that connects customers with verified repair technicians, with a spare parts marketplace, a repairman app and dashboard, and a central admin panel.",
    details: {
      overviewMore: "Customers can find a nearby repairman and book right away, or post a job and compare the offers they receive. Chat, order tracking and escrow-based payments keep both sides informed and protected. Repairmen manage bids and earnings from their own app, while admins look after users, disputes, inventory and commissions from one panel.",
      solutionPoints: [
        "Customers find nearby repairmen, book instantly or post jobs to receive offers",
        "Real-time chat, escrow-based payments, order tracking and wallets",
        "Repairmen browse jobs, place bids and track their earnings",
        "Admins manage users, KYC, disputes, staff roles, inventory and commissions",
      ],
    },
  },
   {
    slug: "heiston",
    title: "Heiston Bulk Mobile LCD",
    categories: ["Web & Apps"],
    kind: "E-commerce Website",
    platform: "website",
    tags: ["WordPress", "WooCommerce"],
    image: img("heiston/devices.webp"),
    gallery: mockups("heiston", "devices", "desktop-mobile", "laptop", "monitor", "sections", "cards"),
    headline: "Online Store for a Global LCD Screen Supplier",
    summary: "A WordPress and WooCommerce store that presents a bulk mobile LCD supplier to distributors, with clear categories and a smooth checkout.",
    details: {
      overviewMore: "Distributors can browse bulk LCD screens for every major phone brand and see how ordering works before they get in touch. Supply chain, logistics and trust figures are shown early, and buyers can either request a quick quote or go straight through the WooCommerce checkout.",
      solutionPoints: [
        "Bulk LCD screen ranges for every major phone brand",
        "Wholesale solutions and a clear how-it-works section for distributors",
        "Supply chain, logistics and trust figures up front",
        "Fast quote requests and a WooCommerce checkout",
      ],
    },
  },
  {
    slug: "velin",
    title: "Velin",
    categories: ["Web & Apps"],
    kind: "Online Store",
    platform: "website",
    tags: ["Fashion", "E-commerce"],
    image: img("velin/devices.webp"),
    gallery: mockups("velin", "devices", "home", "collection", "pages", "collection-tall"),
    headline: "Online Store for a Modern Bag Brand",
    summary: "An elegant online store for a handbag brand, designed to feel premium on desktop and on mobile.",
    details: {
      overviewMore: "The home page and collections, written in French, are laid out like a fashion magazine, with large photos that let the bags speak for themselves. Product pages keep colors and details easy to compare, and shopping feels the same on a desktop, a tablet or a phone.",
      solutionPoints: [
        "Editorial home page and collection pages in French",
        "Product pages with large photos, colors and details",
        "Collections such as shoulder bags, presented like a magazine",
        "Shopping that feels the same on desktop, tablet and phone",
      ],
    },
  },
 
  {
    slug: "global-select",
    title: "Global Select",
    categories: ["Web & Apps"],
    kind: "Marketplace",
    platform: "website",
    tags: ["E-commerce", "Italy"],
    image: img("global-select/devices.webp"),
    gallery: mockups("global-select", "devices", "home", "collection", "monitor", "laptop-tablet-phone", "reviews", "sections"),
    headline: "Online Marketplace for Everyday Deals",
    summary: "An online store for the Italian market with offers, product categories, and simple shopping from start to finish.",
    details: {
      overviewMore: "The home page brings the best offers, weekly deals and new arrivals together, so shoppers see something useful right away. Main categories run from fashion to electronics, and filters for category, brand and price help people reach the right product on any device.",
      solutionPoints: [
        "Home page with the best offers, weekly deals and new arrivals",
        "Collection pages with filters for category, brand and price",
        "Main categories from fashion to electronics in one place",
        "Layouts that work on laptop, tablet and phone",
      ],
    },
  },
  {
    slug: "noire",
    title: "Noiré",
    categories: ["Web & Apps"],
    kind: "Online Store",
    platform: "website",
    tags: ["Jewellery", "E-commerce"],
    image: img("noire/devices.webp"),
    wideCrop: "50%",
    gallery: mockups("noire", "devices", "home", "product", "trending", "reviews"),
    headline: "Online Store for a Fine Jewellery Brand",
    summary: "An elegant online store for a jewellery brand, with a black and gold look and simple shopping on desktop, tablet and phone.",
    details: {
      overviewMore: "The home page opens with the brand and its latest creations, then leads shoppers to trending pieces and customer reviews. Each product page keeps large photos, price, sizes and a size guide together, so choosing a ring and adding it to the cart takes only a few steps.",
      solutionPoints: [
        "Home page with the latest creations and trending jewellery",
        "Product pages with large photos, sizes and a size guide",
        "Collection page with filters by type of jewellery",
        "Customer reviews and a black and gold style across every page",
      ],
    },
  },
  {
    slug: "hazine",
    title: "Hazine",
    categories: ["Web & Apps"],
    kind: "Online Store",
    platform: "website",
    tags: ["Handbags", "E-commerce"],
    image: img("hazine/home.webp"),
    wideCrop: "75%",
    gallery: mockups("hazine", "home", "devices", "trending", "collection"),
    headline: "Online Store for Premium Handbags",
    summary: "A bold online store for women's handbags, with a black and orange look and easy shopping on laptop, tablet and phone.",
    details: {
      overviewMore: "The home page puts the bags first, with a product slider next to the main message. New arrivals, trending sale items and the full collection each have their own space, and product pages keep photos, colors, quantity and the buy button close together.",
      solutionPoints: [
        "Home page with a product slider and a clear Shop Now button",
        "New arrivals, trending sale and collection sections",
        "Product pages with photos, color choices and quick buying",
        "One black and orange style on laptop, tablet and phone",
      ],
    },
  },
  {
    slug: "i-have-the-power",
    title: "I Have The Power",
    categories: ["Web & Apps"],
    kind: "Website",
    platform: "website",
    tags: ["Personal growth", "Portugal"],
    image: img("i-have-the-power/devices.webp"),
    gallery: mockups("i-have-the-power", "devices", "home", "pages", "potential", "coaching", "team"),
    headline: "Website for a Personal Growth Brand",
    summary: "A website for a Portuguese personal growth brand, designed to look the same on laptop, tablet, and phone.",
    details: {
      overviewMore: "People and companies each get their own path to the solutions that fit them. Coaching, programs and events have clear calls to action, a team page introduces every coach and trainer, and results and numbers build trust from the first screen.",
      solutionPoints: [
        "Solutions for people and for companies, each with its own path",
        "Coaching, programs and events pages with clear calls to action",
        "Team page that introduces every coach and trainer",
        "Results and numbers that build trust from the first screen",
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
    image: img("pet-ai-coach/screens.webp"),
    gallery: mockups("pet-ai-coach", "screens", "profile-chat", "goals", "condition-tracker", "daily-progress", "ai-assistant"),
    headline: "AI Coaching App for Pet Owners",
    summary: "A mobile app where pet owners chat or talk with an AI coach about the diet, health, and training of their pets.",
    details: {
      overviewMore: "Every pet starts with a guided setup that builds its own digital profile. From there, owners can ask the Buddy assistant a question by text or voice, follow personal goals for health, routines and training, and use a weekly visual tracker to notice changes in coat, eyes, energy and stool.",
      solutionPoints: [
        "Guided onboarding that builds a digital profile for each pet",
        "Buddy AI assistant with text chat and a voice mode",
        "Weekly visual condition tracker for coat, eyes, energy and stool",
        "Personal goals for health and nutrition, routines and alerts, and behavior training",
      ],
    },
  },
  {
    slug: "impress",
    title: "Impress Engineering",
    categories: ["Custom Software & CRM"],
    kind: "Management System",
    platform: "software",
    tags: ["Store & purchase", "Dispatch", "Accounts"],
    image: img("impress/devices.webp"),
    wideCrop: "57%",
    gallery: mockups("impress", "devices", "purchase-report", "desktops", "quality-control"),
    headline: "Motorcycle Parts Management System",
    summary: "One web system that runs store, purchase, dispatch, sales and accounts for a motorcycle parts business, with a quality check on every incoming part.",
    details: {
      overviewMore: "Accounts, cities and other core records are entered once and used across the whole system. Every incoming part is checked against its purchase order, and quality reports can be viewed by date, vendor, item or remaining balance, so the team always knows what has arrived, what passed and what is still pending.",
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
    image: img("lunar-solar/servicing.webp"),
    gallery: mockups("lunar-solar", "servicing", "savings-calculator", "battery-storage", "pages", "home"),
    headline: "Solar Energy Website with a Savings Calculator",
    summary: "A conversion-focused website for a UK solar specialist that turns complex energy data into clear savings and makes booking a free survey easy.",
    details: {
      overviewMore: "Visitors can estimate their annual savings, grid dependency and CO2 impact before they speak to anyone. The website also presents solar panels, batteries, EV chargers and air-to-water machines, backed by case studies with real system specs, and leads people to a free estimate or a 30-minute survey booking.",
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
    image: img("mapalu/laptop-phone.webp"),
    gallery: mockups("mapalu", "laptop-phone", "laptops", "sales-report", "devices"),
    headline: "Store and Inventory Management System",
    summary: "An admin panel that brings sales, inventory, purchasing and team operations into one place, with real-time visibility for store owners.",
    details: {
      overviewMore: "Store owners can see revenue, orders, taxes, discounts and returns by date without opening a spreadsheet. Products, categories, customers and suppliers are managed in the same place as purchase orders, and roles and tasks make it clear who in the team is responsible for what.",
      solutionPoints: [
        "Sales summary with revenue, orders, taxes, discounts and returns by date",
        "Product, category, customer and supplier management with stock and pricing",
        "Purchase orders with live order states",
        "Administrators, roles, employees and task management",
      ],
    },
  },
  {
    slug: "acefc",
    title: "ACEFC",
    categories: ["Web & Apps"],
    kind: "Business Website",
    platform: "website",
    tags: ["Property", "Finance"],
    image: img("acefc/devices.webp"),
    gallery: mockups("acefc", "devices", "desktop-tablet", "laptop-pages", "pages"),
    headline: "Website for a Property and Finance Platform",
    summary: "A clean, structured website that explains property sourcing, structuring and specialist finance to investors, partners and councils.",
    details: {
      overviewMore: "Property and finance each have their own section, so visitors reach the right service quickly. Short lists explain which types of property are considered, how deals are structured and which finance solutions are supported, while investors, partners, councils and commissioners each get a clear way in.",
      solutionPoints: [
        "Property sourcing and structuring explained in short, clear sections",
        "Finance pages covering bridging, development and refurbishment finance",
        "Separate routes for investors and partners, and for councils and commissioners",
        "One clean green and white style on desktop, tablet and phone",
      ],
    },
  },
  {
    slug: "samarth-path",
    title: "Samarth Path",
    categories: ["Web & Apps", "Custom Software & CRM"],
    kind: "Mobile App & Admin Panel",
    platform: "app",
    tags: ["Personal growth", "Daily content", "Admin panel"],
    image: img("samarth-path/dashboard-app.webp"),
    gallery: mockups("samarth-path", "dashboard-app", "app-screens", "tablet", "desktop-laptop", "guidance"),
    headline: "Daily Guidance App with an Admin Panel",
    summary: "A mobile app that gives people a short read, a quiz and a video every day, with an admin panel to manage the content and the users.",
    details: {
      overviewMore: "Each day follows a simple rhythm: a read in the morning, a quiz in the afternoon and a video in the evening, with past content kept in an archive. Behind the app, the team manages users, texts, quizzes, videos, consultants, winners and prizes from one dashboard.",
      solutionPoints: [
        "A daily read, quiz and video, each at its own time of day",
        "An archive to go back to past content",
        "Dashboard with users, content, winners and revenue at a glance",
        "One admin panel for texts, quizzes, videos, consultants and prizes",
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
    image: img("tradedge/screens.webp"),
    gallery: mockups("tradedge", "screens", "overview", "performance", "notifications", "currency-pairs"),
    headline: "Trading Signal App for Traders",
    summary: "A mobile app that brings real-time trading signals from multiple providers into one platform, built with React Native and Node.js.",
    details: {
      overviewMore: "Each signal shows its entry, targets and stop loss, so a trader can understand it at a glance. Top traders, daily news and an economic calendar sit in one feed, performance is tracked by win rate and profit, and a notification arrives as soon as a signal reaches its target or stop loss.",
      solutionPoints: [
        "Live currency pair signals with entry, targets and stop loss",
        "Top traders, daily news and an economic calendar in one feed",
        "Performance tracking with win rate and profit by period",
        "Instant notifications when a signal hits its target or stop loss",
      ],
    },
  },
  {
    slug: "kajnow",
    title: "KajNow",
    categories: ["Web & Apps"],
    kind: "Mobile App & Dashboard",
    platform: "app",
    tags: ["Service booking", "React Native", "Admin dashboard"],
    image: img("kajnow/app.webp"),
    gallery: mockups("kajnow", "app", "dashboard", "provider", "jobs-map", "services"),
    headline: "Service Booking App",
    summary: "A mobile app that connects people with service providers, so they can discover, schedule and manage appointments in one place.",
    details: {
      overviewMore: "Customers choose from services such as AC repair, cleaning, car care and electrical work, and follow the booking until the job is complete. Providers get their own app with the jobs of the day, their earnings and a job map, while the admin dashboard shows revenue, completion rate and transactions.",
      solutionPoints: [
        "Service list for AC repair, cleaning, car care, electrical work and more",
        "Provider app with today's jobs, earnings and a job map",
        "Booking flow from finding a service to starting and completing the job",
        "Admin dashboard with revenue, jobs, completion rate and transactions",
      ],
    },
  },
  {
    slug: "house-of-play",
    title: "House of Play",
    categories: ["Custom Software & CRM"],
    kind: "Admin Platform",
    platform: "software",
    tags: ["Products & suppliers", "Reports"],
    image: img("house-of-play/laptop-phone.webp"),
    wideCrop: "50%",
    gallery: mockups("house-of-play", "laptop-phone", "devices", "reports", "tablet", "user-management"),
    headline: "Product and Supplier Management System",
    summary: "An admin platform that keeps the pricing, data and media of a large play equipment catalog organized, and shows the team exactly what is still missing.",
    details: {
      overviewMore: "Each product keeps its cost, markup and sell price together with its specs, CAD files and visuals. A completeness report points out what is missing, bulk CSV import and export saves time on a large catalog, and roles and reports keep suppliers and users organized.",
      solutionPoints: [
        "Product management with cost, markup and sell price",
        "Data completeness report for missing thumbnails, specs, CAD files and visuals",
        "Bulk CSV import and export for a large catalog",
        "Supplier and user management with roles and reports",
      ],
    },
  },
  // {
  //   slug: "cars245",
  //   title: "Cars245",
  //   categories: ["Web & Apps"],
  //   kind: "E-commerce Website",
  //   platform: "website",
  //   tags: ["4.2M+ products", "Worldwide shipping"],
  //   image: img("cars245.webp"),
  //   fit: "browser",
  //   stage: "#123a6b",
  //   gallery: [img("cars245.webp"), img("cars245-catalog.webp"), img("cars245-product.webp")],
  //   headline: "Auto Parts Store with Shop by Vehicle",
  //   summary: "A global online store for auto parts, with vehicle-based search, a catalog of millions of products and worldwide delivery.",
  //   details: {
  //     overviewMore: "Shoppers can start with their vehicle or search directly by product code, category or manufacturer. Clear categories such as filters, bulbs, lighting and braking systems narrow the catalog down, and each product page keeps the price, availability and delivery details close to the add to cart button.",
  //   },
  // },
  {
    slug: "gorun-fitness",
    title: "GoRun Fitness",
    categories: ["Web & Apps", "AI Agents & Chatbots"],
    kind: "Mobile App",
    platform: "app",
    tags: ["Built-in chatbot", "Fitness"],
    image: img("gorun-fitness/screens.webp"),
    gallery: mockups("gorun-fitness", "screens", "navigation", "communities", "activity", "plans", "welcome"),
    headline: "Fitness App with Real-Time Feedback",
    summary: "A fitness app that helps runners set goals, get real-time feedback, and ask a built-in chatbot for help.",
    details: {
      overviewMore: "Runners can join plans and challenges, follow a live route with distance, pace and time, and see their steps, calories and weekly progress in clear charts. Communities and events keep them motivated, and the GoRun chatbot is there whenever they need help.",
      solutionPoints: [
        "Running plans and challenges with progress for every goal",
        "Live route navigation with distance, pace and time",
        "Activity analytics for steps, calories and weekly progress",
        "Communities and events, plus the GoRun chatbot for help",
      ],
    },
  },
  
  {
    slug: "sunraysia-supplements",
    title: "Sunraysia Supplements",
    categories: ["Web & Apps"],
    kind: "Online Store",
    platform: "website",
    tags: ["Supplements", "Australia"],
    image: img("sunraysia/showcase.webp"),
    gallery: mockups("sunraysia", "showcase", "home", "product", "brand"),
    headline: "Online Store for Fitness Supplements",
    summary: "An Australian supplement store with clear categories, bold branding, and an easy way to find the right product.",
    details: {
      overviewMore: "Customers can shop by goal instead of searching through a long list of products. Each product page brings price, flavors, sizes and reviews together, the home page highlights top brands, specials and new arrivals, and the bold black and yellow branding stays the same throughout.",
      solutionPoints: [
        "Shop by goal, so customers find the right product quickly",
        "Product pages with prices, flavors, sizes and reviews",
        "Top brands, specials and new arrivals on the home page",
        "Bold black and yellow branding across every page",
      ],
    },
  },
  {
    slug: "why-not",
    title: "WhyNot",
    categories: ["Web & Apps", "Custom Software & CRM"],
    kind: "Social App & Admin Panel",
    platform: "app",
    tags: ["Social plans", "Matching & chat", "Admin panel"],
    image: img("why-not/match.webp"),
    gallery: mockups("why-not", "match", "admin", "app-screens", "discover", "home"),
    headline: "Social App for Spontaneous Plans",
    summary: "A social platform where people create live plans in their city, like dinner, coffee or a hike, and join others who want to go right now.",
    details: {
      overviewMore: "People can browse live plans nearby and filter them by dinner, coffee, hiking, music, nightlife and more. When two people join the same plan they are matched and a chat opens right away. Verified users and ratings support safer meetups, and an admin panel handles users, reports and verification requests.",
      solutionPoints: [
        "Live plans near you, filtered by dinner, coffee, hiking, music, nightlife and more",
        "Matching when two people join the same plan, with chat that opens right away",
        "Verified users and ratings to keep every meetup safe",
        "Admin panel for users, plans, verification requests, reports and audit logs",
      ],
    },
  },
];

/** Projects shown under one filter */
export const projectsIn = (category: Category) =>
  category === "All Projects" ? projects : projects.filter((p) => p.categories.includes(category));

/** General text for the detail page. It names the project and fits its type. */
export function getDetails(project: Project): ProjectDetails {
  const { title } = project;
  const product = { app: "app", website: "website", software: "system" }[project.platform];
  const aProduct = project.platform === "app" ? "an app" : `a ${product}`;

  return {
    overview: `${project.summary} Our team worked on the structure, the look, and the details of every screen, so that ${title} is clear to new visitors and comfortable for people who come back often.`,
    experience: `We planned each screen of the ${product} around what people want to do first. Text is easy to read, buttons are easy to find, and every step leads naturally to the next one.`,
    challenge: `${title} needed ${aProduct} that explains a lot without feeling crowded. The challenge was to keep the brand personality strong while making every important action quick and simple.`,
    design: `Good design makes a brand feel reliable. We built one visual language for ${title} and used it on every screen.`,
    designPoints: [
      "One consistent style for colors, type, and icons",
      "Clear headings that guide people through the content",
      "Layouts with enough space to keep the focus on what matters",
      "Reusable parts that keep new screens in the same style",
    ],
    solution: `We delivered ${aProduct} that is simple on the surface and well organized underneath, so ${title} can keep growing without starting over.`,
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
