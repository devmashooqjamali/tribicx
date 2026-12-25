/* Overview and FAQs for each main service page, keyed by its slug */
export const serviceDetails: Record<string, { overview: string; faqs: { q: string; a: string }[] }> = {
  "web-development": {
    overview:
      "Your website is often the first place a customer meets your business. We design and build fast, responsive websites, online stores and web applications that are easy to use on every device, rank well in search and lead visitors clearly to an enquiry, booking or purchase.",
    faqs: [
      { q: "Do you build with WordPress or custom code?", a: "Both. WordPress suits sites your team edits often. Next.js and React suit faster, more custom sites and web apps." },
      { q: "Will the website work on phones?", a: "Yes. Every site is designed and tested for phones, tablets and desktops." },
      { q: "Can you redesign our current website?", a: "Yes. We keep what works, fix what does not and set up redirects to protect your search rankings." },
    ],
  },
  "mobile-app-development": {
    overview:
      "A good app makes one job quick and pleasant. We plan, design and build mobile apps for iOS and Android, from cross-platform apps on one codebase to native apps where performance matters most, backed by a scalable backend and admin dashboards.",
    faqs: [
      { q: "Cross-platform or native?", a: "Cross-platform suits most apps and saves time and budget. Native suits apps that rely heavily on device hardware." },
      { q: "Do you build the backend and admin panel too?", a: "Yes. We build the API, database and dashboards behind the app." },
      { q: "Do you help after launch?", a: "Yes. We handle updates, fixes and new features after the app is live." },
    ],
  },
  "saas-development": {
    overview:
      "A SaaS product needs more than features: it needs tenants, billing, access control and room to grow. We build subscription products on a multi-tenant architecture with billing, user management and admin tools in place from the start.",
    faqs: [
      { q: "Can you build an MVP first?", a: "Yes. We help you choose the smallest set of features that proves the idea, then grow from there." },
      { q: "Which payment provider do you use?", a: "Usually Stripe Billing, which handles subscriptions, invoices and tax." },
      { q: "Will the product scale?", a: "Yes. Architecture, database and hosting are planned for growth from day one." },
    ],
  },
  "cms-development": {
    overview:
      "Your team should be able to update the website without waiting for a developer. We build WordPress and custom CMS platforms around your own content, with an editor your team finds easy and a site that stays fast and secure.",
    faqs: [
      { q: "WordPress or a headless CMS?", a: "WordPress suits marketing sites and blogs. A headless CMS suits content shared across web and apps." },
      { q: "Will you train our team?", a: "Yes. We show your team how to edit pages, posts and products safely." },
      { q: "Do you maintain the site after launch?", a: "Yes. Updates, backups and security monitoring can be included." },
    ],
  },
  "crm-solutions": {
    overview:
      "A CRM should follow how you sell, not the other way round. We build custom CRMs, or extend HubSpot and Zoho, to capture every lead, keep customer history in one place, show deals by stage and keep follow-ups on time.",
    faqs: [
      { q: "Custom CRM or HubSpot and Zoho?", a: "If an existing CRM fits most of your process, we extend it. If not, a custom CRM fits exactly and avoids per-seat costs." },
      { q: "Can you move our data from spreadsheets?", a: "Yes. We import contacts, deals and notes and clean duplicates on the way." },
      { q: "Can it send WhatsApp and SMS?", a: "Yes, through official WhatsApp Business and SMS gateway integrations." },
    ],
  },
  "erp-systems": {
    overview:
      "When inventory, purchasing, HR and finance live in separate tools, the same data is typed again and again. We build integrated ERP systems around your operations, so stock, orders, people and accounts stay in sync and reports are always current.",
    faqs: [
      { q: "Do we have to replace everything at once?", a: "No. We can start with the most painful area, such as inventory, and add modules over time." },
      { q: "Can it work across several branches?", a: "Yes. Multi-location stock, users and reports are supported." },
      { q: "Can it connect to our online store or accounting software?", a: "Yes. We integrate with stores, accounting tools and other systems you use." },
    ],
  },
  "ai-machine-learning": {
    overview:
      "AI is most useful when it is connected to the systems you already run. We manage your internal business systems and add AI chatbots, assistants, knowledge search and automation that take repetitive work off your team.",
    faqs: [
      { q: "Where should we start with AI?", a: "With a frequent, well-defined task such as answering common questions or reading documents." },
      { q: "Is our data safe?", a: "Yes. We keep data private, limit access by role and use API settings that exclude it from model training." },
      { q: "Can AI work with our old systems?", a: "Yes. We build connectors so AI tools can read from and write to existing systems." },
    ],
  },
  "devops-consulting": {
    overview:
      "Reliable infrastructure lets your team ship often and sleep well. We set up cloud environments, CI/CD pipelines, containers, monitoring and backups for growing products, and advise you on the next steps for your setup.",
    faqs: [
      { q: "Do you work with our existing hosting?", a: "Yes. We review your current setup first and improve it, or plan a move if needed." },
      { q: "Can you manage our infrastructure monthly?", a: "Yes. Ongoing monitoring, updates and support are available." },
      { q: "Which cloud providers do you use?", a: "Mainly AWS and DigitalOcean, chosen to fit your product and budget." },
    ],
  },
  "graphic-design": {
    overview:
      "People choose brands they recognise and trust. We create brand identities, design web, mobile and dashboard interfaces, and produce creatives for social, ads and print, all from one visual system so your business looks the same everywhere.",
    faqs: [
      { q: "What do we receive at the end?", a: "Source files in Figma and Adobe formats, exported assets and a brand guideline document." },
      { q: "Can you refresh our existing brand?", a: "Yes. We can keep what people already recognise and modernise the rest." },
      { q: "Do you design app and website screens too?", a: "Yes. We design UI/UX for web, mobile and dashboards, ready for developers." },
    ],
  },
  "social-media-marketing": {
    overview:
      "Social media works when it is planned, consistent and measured. We plan content for each platform, produce short-form video, run paid campaigns and manage your community, then report what is working each month.",
    faqs: [
      { q: "Which platforms do you manage?", a: "Instagram, Facebook, TikTok, LinkedIn and Pinterest." },
      { q: "Can you handle both design and posting?", a: "Yes. We create the content, schedule it and reply to comments and messages." },
      { q: "How do we see results?", a: "A monthly report covers reach, engagement, traffic and campaign results." },
    ],
  },
  "ecommerce-development": {
    overview:
      "An online store has to be easy to browse, quick to load and simple to pay in. We build stores on Shopify, WooCommerce and custom stacks, and connect them to the payment, shipping and inventory tools that keep orders moving.",
    faqs: [
      { q: "Shopify or WooCommerce?", a: "Shopify suits most brands that want a managed platform; WooCommerce suits teams already on WordPress or needing full control. We recommend one after looking at your catalog and plans." },
      { q: "Can you move our existing store?", a: "Yes. We move products, customers and orders, and set up redirects so you keep your search rankings." },
      { q: "Which payment methods can we offer?", a: "Cards, PayPal, Apple Pay, Google Pay and local options, depending on your country and platform." },
    ],
  },
  "blockchain-development": {
    overview:
      "Blockchain adds transparency and ownership, but mistakes on-chain are permanent. We design, test and review smart contracts and dApps carefully, and build Web3 experiences that ordinary users can follow.",
    faqs: [
      { q: "Which blockchains do you work with?", a: "Ethereum, Polygon and other EVM-compatible networks." },
      { q: "Do you audit smart contracts?", a: "We test and review every contract and prepare it for an independent third-party audit, which we recommend before launch." },
      { q: "Do we really need a blockchain?", a: "Not always. We look at your goals first and tell you honestly if a regular database would serve you better." },
    ],
  },
};
