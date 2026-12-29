/*
  The nine industry pages at /industries/<slug>. This file holds what every page has:
  its name, description, related projects, services and questions. The design and the
  text of each page are in app/components/industries/, one file per industry.
  Photos are in public/assets/img/industries/, all from Pexels (free to use, no attribution needed).
*/

export type Industry = {
  slug: string;
  /** Same as the title in the navbar menu and on the Industries page */
  title: string;
  metaTitle: string;
  description: string;
  /** Slugs from projects.ts, each with what makes it relevant here */
  work: { heading: string; items: { slug: string; why: string }[] };
  /** Slugs from servicePages.ts */
  services: string[];
  faqs: { q: string; a: string }[];
};

export const industries: Industry[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    metaTitle: "Healthcare App & Software Development",
    description: "Patient apps, booking systems and secure portals for clinics and health startups, built around privacy.",
    work: {
      heading: "Projects With Similar Needs",
      items: [
        { slug: "pet-ai-coach", why: "Health tracking, personal goals and an AI assistant, built for pet owners." },
        { slug: "kajnow", why: "Booking and appointment management for customers, providers and admins." },
        { slug: "samarth-path", why: "Daily guidance for users, with one admin panel for the team behind it." },
      ],
    },
    services: ["mobile-app-development", "web-development", "ai-machine-learning", "crm-solutions"],
    faqs: [
      { q: "Can you build to HIPAA and GDPR requirements?", a: "Yes. We plan encryption, role-based access, consent and audit logs from the start. Where a formal audit is required, we prepare the product and its documentation for it." },
      { q: "Can the app connect to our existing patient system?", a: "In most cases, yes. If your system offers an API or a standard such as FHIR, we connect to it. We check this during discovery, before you commit to a build." },
      { q: "Can you add an AI assistant for patients?", a: "Yes, for tasks such as answering common questions, collecting details before a visit and sending reminders. Medical decisions stay with your clinicians." },
    ],
  },
  {
    slug: "ecommerce-retail",
    title: "Ecommerce & Retail",
    metaTitle: "Ecommerce & Retail Development",
    description: "Online stores, marketplaces and loyalty apps that are easy to shop and easy to run.",
    // The projects are the pictures at the top of the page
    work: {
      heading: "Stores We Have Built",
      items: [
        { slug: "noire", why: "Fine jewellery" },
        { slug: "global-select", why: "Marketplace for Italy" },
        { slug: "velin", why: "Fashion and bags" },
        { slug: "sunraysia-supplements", why: "Fitness supplements" },
      ],
    },
    services: ["ecommerce-development", "graphic-design", "social-media-marketing", "cms-development"],
    faqs: [
      { q: "Should we use Shopify, WooCommerce or a custom store?", a: "It depends on your catalog, your team and your budget. Shopify is quick to run, WooCommerce is flexible, and a custom store suits unusual products or large catalogs. We recommend one after looking at how you sell." },
      { q: "Can you move our store without losing search rankings?", a: "We plan redirects, page titles and product data before the move, and check them again after launch, to protect the rankings you already have." },
      { q: "Can you connect our stock and accounting tools?", a: "Yes. We connect stock, shipping, payment and accounting tools that offer an API, so your team does not have to enter the same data twice." },
    ],
  },
  {
    slug: "fintech",
    title: "Fintech",
    metaTitle: "Fintech App & Software Development",
    description: "Payments, wallets, trading tools and financial dashboards with security planned in from the first sprint.",
    work: {
      heading: "Money, Signals and Savings",
      items: [
        { slug: "tradedge", why: "Real-time trading signals, performance tracking and instant alerts." },
        { slug: "click-to-integrate", why: "Escrow payments, wallets and commissions inside a marketplace." },
        { slug: "lunar-solar", why: "A calculator that turns complex figures into clear savings." },
      ],
    },
    services: ["web-development", "mobile-app-development", "blockchain-development", "devops-consulting"],
    faqs: [
      { q: "Do you store card data?", a: "No. Card details go straight to a certified payment gateway. Your product keeps only a token, which lowers your risk and your PCI DSS scope." },
      { q: "Can you add identity checks?", a: "Yes. We connect identity and KYC providers to your sign-up flow and design the steps so that genuine customers get through quickly." },
      { q: "Do you handle licences and regulation?", a: "Licences and legal advice stay with you and your legal team. We turn their requirements into features, such as limits, approvals, records and reports." },
    ],
  },
  {
    slug: "education",
    title: "Education",
    metaTitle: "Education App & Learning Platform Development",
    description: "Learning platforms, course apps and student portals that keep people coming back to learn.",
    work: {
      heading: "Learning and Guidance Products",
      items: [
        { slug: "samarth-path", why: "A daily read, a quiz and a video, each at its own time of day." },
        { slug: "i-have-the-power", why: "Coaching, programs and events for people and for companies." },
        { slug: "pet-ai-coach", why: "An AI coach that answers by text or voice and follows personal goals." },
      ],
    },
    services: ["web-development", "mobile-app-development", "ai-machine-learning", "cms-development"],
    faqs: [
      { q: "Should we build our own platform or use an existing one?", a: "If a ready-made learning system covers your needs, we will say so. A custom platform makes sense when your teaching method, pricing or student experience does not fit one." },
      { q: "Can students learn offline?", a: "Yes. A mobile app can save lessons and quizzes on the phone and send the progress once the student is back online." },
      { q: "Will teachers be able to add content themselves?", a: "Yes. We build an editor for lessons, quizzes and videos, so teachers can publish without a developer." },
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    metaTitle: "Real Estate Website & CRM Development",
    description: "Listing sites, property CRMs and virtual tours that turn views into viewings.",
    work: {
      heading: "From Property to Planning",
      items: [
        { slug: "acefc", why: "Property sourcing and finance explained to investors, partners and councils." },
        { slug: "lunar-solar", why: "Free estimates and survey bookings for homeowners." },
        { slug: "mapalu", why: "Customers, tasks, roles and reports in one admin panel." },
      ],
    },
    services: ["web-development", "crm-solutions", "ai-machine-learning", "social-media-marketing"],
    faqs: [
      { q: "Can listings update automatically?", a: "Yes, when your listing feed or property system offers an API or a regular export. Otherwise your team manages listings from a simple admin panel." },
      { q: "Can you add virtual tours?", a: "Yes. We can embed tours from the tool you already use, or build a gallery with floor plans, video and 360-degree photos." },
      { q: "Can you build a CRM for our agents?", a: "Yes. Enquiries, viewings, offers and follow-ups can sit in one place, with each agent seeing their own clients and managers seeing the whole team." },
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    metaTitle: "Logistics Software Development",
    description: "Tracking, fleet, warehouse and delivery systems that keep the whole team on the same page.",
    work: {
      heading: "Systems That Keep Goods Moving",
      items: [
        { slug: "impress", why: "Store, purchase, dispatch and quality control for motorcycle parts." },
        { slug: "mapalu", why: "Stock, suppliers and purchase orders with live order states." },
        { slug: "house-of-play", why: "A large product catalog with suppliers, imports and reports." },
      ],
    },
    services: ["erp-systems", "mobile-app-development", "ai-machine-learning", "devops-consulting"],
    faqs: [
      { q: "Will the driver app work without a signal?", a: "Yes. Jobs, photos and signatures are saved on the phone and sent as soon as the connection is back." },
      { q: "Can you replace our spreadsheets step by step?", a: "Yes, and we recommend it. We start with the sheet that causes the most trouble, move it into the system and continue once your team is comfortable." },
      { q: "Can it work with our GPS devices and barcode scanners?", a: "Usually. Most trackers and scanners offer an API or behave like a keyboard. We test your exact models during discovery." },
    ],
  },
  {
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    metaTitle: "Travel & Hospitality App Development",
    description: "Booking engines, guest apps and websites for hotels and travel brands.",
    work: {
      heading: "Bookings, Plans and Discovery",
      items: [
        { slug: "kajnow", why: "Discover, book and follow a service from one mobile app." },
        { slug: "why-not", why: "Live plans in your city, with matching and chat." },
        { slug: "global-select", why: "Offers and simple shopping for the Italian market." },
      ],
    },
    services: ["web-development", "mobile-app-development", "graphic-design", "social-media-marketing"],
    faqs: [
      { q: "Can guests book directly on our website?", a: "Yes. We build the booking flow on your own site, connected to your payment provider, so guests do not have to leave to complete it." },
      { q: "Can it sync with the booking sites we use?", a: "Yes, through your channel manager or property management system when it offers an API. That keeps rooms and rates the same everywhere." },
      { q: "Can the website support several languages and currencies?", a: "Yes. We plan languages, currencies and local formats into the structure, so you can add a new market later without a rebuild." },
    ],
  },
  {
    slug: "fitness-wellness",
    title: "Fitness & Wellness",
    metaTitle: "Fitness & Wellness App Development",
    description: "Workout, nutrition and coaching apps that keep users motivated after the first week.",
    work: {
      heading: "Built for People Who Train",
      items: [
        { slug: "gorun-fitness", why: "Running plans, live routes, communities and a built-in chatbot." },
        { slug: "sunraysia-supplements", why: "A supplement store where customers shop by goal." },
        { slug: "i-have-the-power", why: "Coaching, programs and events for a personal growth brand." },
      ],
    },
    services: ["mobile-app-development", "ai-machine-learning", "ecommerce-development", "graphic-design"],
    faqs: [
      { q: "Can the app read data from watches and health apps?", a: "Yes. With the user's permission we can read steps, heart rate and workouts from Apple Health and Health Connect on Android." },
      { q: "Can we sell subscriptions in the app?", a: "Yes. We set up in-app subscriptions, free trials and renewals, and follow the payment rules of both app stores." },
      { q: "Can coaches manage their own clients?", a: "Yes. Coaches can have their own view to assign plans, follow progress and message clients." },
    ],
  },
  {
    slug: "startups-saas",
    title: "Startups & SaaS",
    metaTitle: "MVP & SaaS Development for Startups",
    description: "MVPs and SaaS products for founders: a focused first version, built to grow.",
    work: {
      heading: "New Ideas, Built and Shipped",
      items: [
        { slug: "click-to-integrate", why: "A two-sided marketplace with apps, dashboards and escrow payments." },
        { slug: "why-not", why: "A new kind of social app, with matching, chat and moderation." },
        { slug: "pet-ai-coach", why: "An AI product that people can talk to, by text or by voice." },
      ],
    },
    services: ["saas-development", "mobile-app-development", "ai-machine-learning", "devops-consulting"],
    faqs: [
      { q: "How long does an MVP take?", a: "Most MVP apps take 8 to 12 weeks. The exact plan depends on the features you need to test your idea, and we agree on it before work starts." },
      { q: "Do we own the code?", a: "Yes. Once the project is paid for, you own all source code, designs and assets." },
      { q: "What if our idea changes halfway?", a: "That is normal for a new product. We work in two-week sprints, so you can change priorities between them after seeing a working demo." },
    ],
  },
];

export const industryHref = (slug: string) => `/industries/${slug}`;
