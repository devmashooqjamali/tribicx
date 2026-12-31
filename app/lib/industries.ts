/*
  The nine industry pages at /industries/<slug>. This file holds the name, description,
  problems we solve, related projects, services and questions of each page. The opening text,
  systems, code and standards are in industrySystems.ts.
*/

export type Industry = {
  slug: string;
  /** Same as the title in the navbar menu and on the Industries page */
  title: string;
  metaTitle: string;
  description: string;
  /** Our purpose in this industry, and what we do about its everyday problems */
  contribution: { heading: string; purpose: string; problems: { problem: string; work: string }[] };
  /** Slugs from projects.ts, each with what makes it relevant here. `mockup` is a file in public/assets/img/portfolio/ that is clearer in a small card than the project's main picture. Only projects built for this industry; leave it out when there are none. */
  work?: { heading: string; items: { slug: string; why: string; mockup?: string }[] };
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
    contribution: {
      heading: "Less admin, more time for patients",
      purpose: "Clinics lose hours to phone calls, paper forms and systems that do not talk to each other. We work in healthcare to give that time back. One Tribicx team takes care of the design, the build, the connections and the launch.",
      problems: [
        { problem: "The phone rings all day for appointments", work: "We design a booking flow patients can finish on their own, and connect it to the real calendars of your doctors and rooms." },
        { problem: "The same details are typed in again and again", work: "We link forms, records and billing, so information is entered once and reaches the person who needs it." },
        { problem: "Staff answer the same questions every morning", work: "We build an AI assistant that answers from your approved information and passes anything medical to your team." },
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
    contribution: {
      heading: "What we bring to your store",
      purpose: "A store has to win the customer and then stay manageable on the busiest day of the year. We plan for both. Brand, shop, stock and marketing are handled by one Tribicx team, so nothing falls between two suppliers.",
      problems: [
        { problem: "Visitors look around, then leave", work: "We find the step where they stop and redesign it, whether that is the search, the product page or the checkout." },
        { problem: "Orders, stock and accounts sit in separate tools", work: "We connect them, so one sale updates everything and your team stops copying numbers by hand." },
        { problem: "Every new offer has to wait for a developer", work: "We build pages, banners and collections your team can edit. Our designers can prepare the campaign around them." },
      ],
    },
    work: {
      heading: "Stores We Have Built",
      items: [
        { slug: "noire", why: "Fine jewellery", mockup: "noire/home.webp" },
        { slug: "global-select", why: "Marketplace for Italy", mockup: "global-select/laptop-tablet-phone.webp" },
        { slug: "velin", why: "Fashion and bags", mockup: "velin/collection.webp" },
        { slug: "sunraysia-supplements", why: "Fitness supplements", mockup: "sunraysia/home.webp" },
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
    contribution: {
      heading: "Our job is to earn trust for you",
      purpose: "People hand over their money when a product is clear and behaves the same way every time. We help you get there with plain design, careful engineering and records that still make sense a year later.",
      problems: [
        { problem: "New customers give up during identity checks", work: "We cut the sign-up to the steps your rules require, explain why each one is needed and let people continue where they left off." },
        { problem: "Payments and records do not match", work: "We design the ledger before the screens, so every movement of money is written once and can be traced." },
        { problem: "The team reviews everything by hand", work: "We build a back office with limits and approvals, and use AI to flag unusual activity for a person to check." },
      ],
    },
    work: {
      heading: "A Trading App We Built",
      items: [
        { slug: "tradedge", why: "Real-time trading signals, performance tracking and instant alerts." },
      ],
    },
    services: ["web-development", "mobile-app-development", "ai-machine-learning", "devops-consulting"],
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
    contribution: {
      heading: "We build so teachers can teach",
      purpose: "Good teaching should not depend on who is best with software. Our purpose is a platform that stays out of the way: students find their next step, teachers publish by themselves, and you can see whether people are learning.",
      problems: [
        { problem: "Students start strong and stop after two weeks", work: "We plan short lessons, reminders and visible progress around the time your students really have." },
        { problem: "Every new course needs technical help", work: "We build an editor that works like the tools teachers already use, so a lesson can go live the same day." },
        { problem: "Nobody notices who is falling behind", work: "We turn progress data into a short list of students who need attention, so a teacher can step in early." },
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
    contribution: {
      heading: "We help the right buyer reach the right agent",
      purpose: "Buyers compare many homes in one evening and remember the agency that made it easy. We build the website, the tours and the CRM as one system, so interest on a screen becomes a conversation with your team.",
      problems: [
        { problem: "Listings get views but few enquiries", work: "We redesign the listing page around what buyers ask first: price, location, floor plan and a quick way to book a viewing." },
        { problem: "Enquiries wait until the office opens", work: "We add an AI assistant that replies at once, asks about budget and area, and leaves the agent a clear summary." },
        { problem: "Leads live in each agent's phone", work: "We build a CRM your agents can use between viewings, so every contact and follow-up belongs to the agency." },
      ],
    },
    work: {
      heading: "A Property Website We Built",
      items: [
        { slug: "acefc", why: "Property sourcing and finance explained to investors, partners and councils." },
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
    contribution: {
      heading: "We close the gaps between people",
      purpose: "Many delays start with missing information. We look at how your planners, warehouse and drivers work today, find where details get lost and build the system that carries them through to the customer.",
      problems: [
        { problem: "Customers keep calling to ask where their order is", work: "We build tracking pages and automatic messages, so they have the answer before they pick up the phone." },
        { problem: "Planning depends on one person and one spreadsheet", work: "We turn that knowledge into a shared planning board, with route suggestions your dispatcher can accept or change." },
        { problem: "Delivery notes come back as paper and photos", work: "We use AI to read them, match them to the right order and show your team only the ones that need a decision." },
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
    contribution: {
      heading: "Our part in your guest's trip",
      purpose: "Booking sites bring guests, and they take a commission for it. We help you build a direct route of your own: a website that sells the place, a booking that takes minutes and service that begins before arrival.",
      problems: [
        { problem: "Guests find you, then book somewhere else", work: "We show real rooms, real dates and the full price on your own website, and make paying there the easy choice." },
        { problem: "Rooms and rates are updated by hand", work: "We connect your website to your property system and channel manager, so a change is made once." },
        { problem: "Questions arrive at midnight, in many languages", work: "We build an AI concierge that answers from your own information and calls your staff when a person is needed." },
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
    contribution: {
      heading: "We build for the week motivation fades",
      purpose: "Starting is easy with any app. Our purpose is to help people continue. We bring together product design, mobile development and AI, and we judge a feature by whether it gives someone a reason to train again.",
      problems: [
        { problem: "People download the app and forget it", work: "We design the first week with care: a quick start, a small win and reminders that respect the user's day." },
        { problem: "Everyone receives the same plan", work: "We use goals, level and logged workouts to adjust each plan, and a coach can always change it." },
        { problem: "Coaches run their clients through chat and spreadsheets", work: "We give them one place for plans, progress, messages and payments, so they can look after more people well." },
      ],
    },
    work: {
      heading: "Built for People Who Train",
      items: [
        { slug: "gorun-fitness", why: "Running plans, live routes, communities and a built-in chatbot." },
        { slug: "sunraysia-supplements", why: "A supplement store where customers shop by goal.", mockup: "sunraysia/home.webp" },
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
    contribution: {
      heading: "A product partner from the first call",
      purpose: "You know your market. We bring product thinking, design, engineering and AI in one team, and we will tell you when a feature can wait. Our purpose is to get your idea in front of real users while you still have budget to learn from them.",
      problems: [
        { problem: "You have the idea but no technical team", work: "We take on the product side, from the first prototype to hosting, and explain each decision in plain language." },
        { problem: "The budget allows one good attempt", work: "We agree on the smallest version that can prove the idea, with scope, price and timeline in writing before we start." },
        { problem: "Investors and users want to see something real", work: "You get a working demo every two weeks, which you can show, test and change your mind about." },
      ],
    },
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
