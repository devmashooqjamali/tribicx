/*
  Content for the inner pages linked from the footer. Each page is a list of
  blocks that InfoPageView renders in order, so a new page is just new data.
  Pages live at /{section}/{slug}; see pageHref.
*/

export type Item = { title: string; text: string };

export type Block =
  | { type: "intro"; heading: string; paragraphs: string[]; points?: string[] }
  | { type: "cards"; heading: string; text?: string; items: Item[] }
  | { type: "steps"; heading: string; text?: string; items: Item[] }
  | { type: "chips"; heading: string; text?: string; groups: { title: string; items: string[] }[] }
  | { type: "faqs"; heading: string; items: { q: string; a: string }[] }
  | { type: "legal"; updated: string; sections: { heading: string; paragraphs: string[] }[] };

export type Section = "services" | "process" | "company" | "resources" | "legal";

export type InfoPage = {
  section: Section;
  slug: string;
  /** Short name, used in the footer */
  label: string;
  description: string;
  hero: { tagline: string; title: string; text: string; image: string };
  blocks: Block[];
};

const img = {
  services: "/assets/img/services/hero.webp",
  about: "/assets/img/about/hero.webp",
  office: "/assets/img/about/office.webp",
  contact: "/assets/img/contact/hero.webp",
  schedule: "/assets/img/schedule/hero.webp",
  team: "/assets/img/saas/team.webp",
  coding: "/assets/img/saas/coding.webp",
};

const steps = {
  build: {
    type: "steps",
    heading: "How We Work",
    text: "A clear, four-stage process so you always know what is happening and what comes next.",
    items: [
      { title: "Discover", text: "We learn your goals, users and constraints, then agree on scope, timeline and budget." },
      { title: "Design", text: "Wireframes and polished UI you can click through and approve before we write code." },
      { title: "Build", text: "Two-week sprints with working demos, code reviews and testing at every step." },
      { title: "Launch & Grow", text: "We release, monitor and keep improving the product with you after go-live." },
    ],
  },
} satisfies Record<string, Block>;

export const sitePages: InfoPage[] = [
  /* ---------------------------------------------------------------- Services */
  {
    section: "services",
    slug: "mobile-app-development",
    label: "Mobile App Development",
    description: "Native and cross-platform iOS and Android apps designed, built and launched by Tribicx.",
    hero: {
      tagline: "Mobile App Development",
      title: "Mobile Apps People Love to Use",
      text: "iOS and Android apps with clear flows, fast screens and the small details that keep users coming back.",
      image: img.coding,
    },
    blocks: [
      {
        type: "intro",
        heading: "From Idea to App Store",
        paragraphs: [
          "We design and build mobile apps that feel at home on every phone. Whether you need a native iOS and Android app or one cross-platform codebase, we pick the stack that fits your budget, timeline and long-term plans.",
          "Every app is built to pass App Store and Google Play review the first time, and to scale as your users grow.",
        ],
        points: ["iOS (Swift) and Android (Kotlin)", "Cross-platform with React Native and Flutter", "App Store and Google Play launch support", "Analytics, crash reporting and push notifications"],
      },
      {
        type: "cards",
        heading: "What We Build",
        items: [
          { title: "Consumer Apps", text: "Social, lifestyle, fitness and content apps with smooth onboarding and engaging UX." },
          { title: "On-Demand Apps", text: "Booking, delivery and marketplace apps with real-time tracking and payments." },
          { title: "Business Apps", text: "Field service, sales and internal tools that work offline and sync securely." },
          { title: "AI-Powered Apps", text: "Chat, voice and vision features that make your app smarter for every user." },
          { title: "MVPs for Startups", text: "A focused first version that tests your idea with real users, fast." },
          { title: "App Modernisation", text: "Rebuild or refresh an ageing app with a modern stack and better performance." },
        ],
      },
      steps.build,
      {
        type: "faqs",
        heading: "Mobile App FAQs",
        items: [
          { q: "How long does it take to build an app?", a: "A focused MVP usually takes 8 to 12 weeks. Larger apps are delivered in phases, so you can launch early and keep adding features." },
          { q: "Native or cross-platform?", a: "Cross-platform is faster and cheaper for most apps. We recommend native when you need heavy device features or the best possible performance." },
          { q: "Do you publish the app for us?", a: "Yes. We prepare store listings, screenshots and review notes, and handle submission on your developer accounts." },
        ],
      },
    ],
  },
  {
    section: "services",
    slug: "web-development",
    label: "Web Development",
    description: "Fast, secure and SEO-friendly websites and web apps built with Next.js, React and WordPress.",
    hero: {
      tagline: "Web Development",
      title: "Websites That Load Fast and Convert",
      text: "Modern websites and web apps built for speed, search visibility and the results your business needs.",
      image: img.services,
    },
    blocks: [
      {
        type: "intro",
        heading: "Built for Speed, Search and Scale",
        paragraphs: [
          "Your website is often the first impression of your business. We build sites that load in a blink, rank well on Google and guide visitors toward a clear next step.",
          "From marketing sites to complex web applications, we use proven frameworks and clean code that your team can grow with.",
        ],
        points: ["Next.js, React and Node.js", "WordPress and headless CMS", "Core Web Vitals and technical SEO", "Responsive on every screen size"],
      },
      {
        type: "cards",
        heading: "Web Solutions",
        items: [
          { title: "Corporate Websites", text: "Professional sites that tell your story and turn visitors into leads." },
          { title: "Landing Pages", text: "High-converting pages for campaigns, launches and paid ads." },
          { title: "Web Applications", text: "Dashboards, portals and SaaS products with secure user accounts." },
          { title: "WordPress Development", text: "Custom themes and plugins your team can update without a developer." },
          { title: "API & Integrations", text: "Connect your site to CRMs, payment gateways and the tools you already use." },
          { title: "Maintenance & Support", text: "Updates, backups, monitoring and fixes so your site keeps running smoothly." },
        ],
      },
      steps.build,
      {
        type: "faqs",
        heading: "Web Development FAQs",
        items: [
          { q: "Will my website be mobile friendly?", a: "Yes. Every site we build is designed mobile-first and tested on phones, tablets and desktops." },
          { q: "Can I edit the content myself?", a: "Yes. We set up an easy CMS so you can change text, images and pages without touching code." },
          { q: "Do you help with SEO?", a: "Technical SEO is built in: clean structure, fast loading, metadata and schema. We also offer ongoing SEO as part of digital marketing." },
        ],
      },
    ],
  },
  {
    section: "services",
    slug: "ecommerce-development",
    label: "Ecommerce Development",
    description: "Shopify, WooCommerce and custom ecommerce stores designed to sell more.",
    hero: {
      tagline: "Ecommerce Development",
      title: "Online Stores Built to Sell",
      text: "Shopify, WooCommerce and custom storefronts with smooth checkout, fast pages and the integrations you need.",
      image: img.contact,
    },
    blocks: [
      {
        type: "intro",
        heading: "Turn Browsers Into Buyers",
        paragraphs: [
          "A great store is more than a product grid. We design shopping journeys that make it easy to find, trust and buy, then connect your store to payments, shipping, inventory and marketing tools.",
          "Whether you are launching your first store or moving from another platform, we handle the setup, design and migration end to end.",
        ],
        points: ["Shopify and Shopify Plus", "WooCommerce and headless commerce", "Secure payment gateways", "Store migration without losing SEO"],
      },
      {
        type: "cards",
        heading: "Ecommerce Services",
        items: [
          { title: "Store Design", text: "Custom themes that match your brand and highlight your best products." },
          { title: "Checkout Optimisation", text: "Fewer steps, more payment options and less cart abandonment." },
          { title: "Marketplace Builds", text: "Multi-vendor platforms with seller dashboards and commission handling." },
          { title: "Integrations", text: "ERP, inventory, shipping, reviews and email tools connected to your store." },
          { title: "Subscriptions", text: "Recurring orders and memberships that build predictable revenue." },
          { title: "Growth & CRO", text: "A/B testing, speed work and analytics to lift your conversion rate." },
        ],
      },
      steps.build,
    ],
  },
  {
    section: "services",
    slug: "ai-machine-learning",
    label: "AI & Machine Learning",
    description: "AI agents, chatbots and machine learning solutions that automate work and improve decisions.",
    hero: {
      tagline: "AI & Machine Learning",
      title: "AI That Works for Your Business",
      text: "AI agents, chatbots and custom models that automate repetitive work and help your team decide faster.",
      image: img.coding,
    },
    blocks: [
      {
        type: "intro",
        heading: "Practical AI, Not Just a Demo",
        paragraphs: [
          "Many teams can connect an app to an AI model. We turn it into a product people rely on: grounded in your data, tested against real cases and safe to put in front of customers.",
          "We start with one clear problem, prove the value quickly, then scale what works.",
        ],
        points: ["AI agents and workflow automation", "Customer support chatbots", "Retrieval over your documents (RAG)", "Model evaluation and guardrails"],
      },
      {
        type: "cards",
        heading: "AI Solutions",
        items: [
          { title: "AI Agents", text: "Agents that take actions in your tools: answer tickets, qualify leads, update records." },
          { title: "Chatbots & Assistants", text: "24/7 support on your website, WhatsApp or app, trained on your content." },
          { title: "Document Intelligence", text: "Extract, classify and summarise invoices, contracts and forms automatically." },
          { title: "Predictive Analytics", text: "Forecast demand, churn and sales with models trained on your data." },
          { title: "Recommendation Engines", text: "Personalised products and content that raise engagement and order value." },
          { title: "AI Integration", text: "Add AI features to your existing software with secure, well-tested APIs." },
        ],
      },
      steps.build,
      {
        type: "faqs",
        heading: "AI FAQs",
        items: [
          { q: "Is my data safe?", a: "Yes. We use providers that do not train on your data, keep access restricted and can deploy in your own cloud when needed." },
          { q: "How do you measure if the AI works?", a: "We build a test set from real examples and track accuracy, cost and speed before and after launch." },
          { q: "Can AI replace my support team?", a: "It usually handles the repetitive questions so your team can focus on complex ones, with a smooth hand-off when needed." },
        ],
      },
    ],
  },
  {
    section: "services",
    slug: "blockchain-development",
    label: "Blockchain Development",
    description: "Smart contracts, dApps and Web3 integrations built with security first.",
    hero: {
      tagline: "Blockchain Development",
      title: "Secure Blockchain Solutions",
      text: "Smart contracts, decentralised apps and Web3 integrations, built and tested with security first.",
      image: img.coding,
    },
    blocks: [
      {
        type: "intro",
        heading: "Web3, Done Carefully",
        paragraphs: [
          "Blockchain can add transparency, ownership and trust to your product, but mistakes are costly and permanent. We design contracts and apps with careful testing, audits and clear user experiences.",
        ],
        points: ["Ethereum, Polygon and EVM chains", "Solidity smart contracts", "Wallet connection and Web3 UX", "Testing and third-party audit support"],
      },
      {
        type: "cards",
        heading: "Blockchain Services",
        items: [
          { title: "Smart Contracts", text: "Token, NFT, staking and escrow contracts written and tested to high standards." },
          { title: "dApp Development", text: "Web and mobile front ends that make on-chain features easy to use." },
          { title: "Token & NFT Platforms", text: "Minting, marketplaces and loyalty programmes built on-chain." },
          { title: "Wallet Integration", text: "MetaMask, WalletConnect and embedded wallets with simple onboarding." },
          { title: "Supply Chain Tracking", text: "Tamper-proof records for goods, documents and certificates." },
          { title: "Consulting", text: "Honest advice on whether blockchain is the right fit for your idea." },
        ],
      },
      steps.build,
    ],
  },
  {
    section: "services",
    slug: "devops-consulting",
    label: "DevOps Consulting",
    description: "Cloud infrastructure, CI/CD and monitoring that keep your software fast and reliable.",
    hero: {
      tagline: "DevOps Consulting",
      title: "Ship Faster, Sleep Better",
      text: "Cloud infrastructure, automated deployments and monitoring that keep your product fast, secure and online.",
      image: img.team,
    },
    blocks: [
      {
        type: "intro",
        heading: "Reliable Infrastructure, Fewer Surprises",
        paragraphs: [
          "We set up the pipelines, cloud and monitoring that let your team release with confidence. Fewer manual steps means fewer mistakes, faster releases and lower hosting bills.",
        ],
        points: ["AWS, Google Cloud, Azure and Vercel", "CI/CD with GitHub Actions", "Docker and Kubernetes", "Monitoring, alerts and backups"],
      },
      {
        type: "cards",
        heading: "DevOps Services",
        items: [
          { title: "Cloud Setup & Migration", text: "Move to the cloud or between providers with a clear plan and no downtime." },
          { title: "CI/CD Pipelines", text: "Every change tested and deployed automatically, with one-click rollbacks." },
          { title: "Containerisation", text: "Docker and Kubernetes setups that run the same everywhere." },
          { title: "Monitoring & Alerts", text: "Know about problems before your users do, with dashboards and alerts." },
          { title: "Security Hardening", text: "Secrets management, access control and regular patching." },
          { title: "Cost Optimisation", text: "Right-size servers and remove waste to cut your monthly cloud bill." },
        ],
      },
      steps.build,
    ],
  },
  {
    section: "services",
    slug: "digital-marketing",
    label: "Digital Marketing",
    description: "SEO, paid ads, social media and email campaigns that bring measurable growth.",
    hero: {
      tagline: "Digital Marketing",
      title: "Marketing That Brings Real Results",
      text: "SEO, paid ads, social media and email campaigns focused on leads, sales and measurable growth.",
      image: img.schedule,
    },
    blocks: [
      {
        type: "intro",
        heading: "Growth You Can Measure",
        paragraphs: [
          "We plan, run and optimise campaigns across search, social and email, and report on what matters: leads, sales and return on ad spend.",
          "Every month you get a clear report showing what worked, what did not and what we will do next.",
        ],
        points: ["Search engine optimisation", "Google and Meta ads", "Social media management", "Email marketing and automation"],
      },
      {
        type: "cards",
        heading: "Marketing Services",
        items: [
          { title: "SEO", text: "Technical fixes, content and links that grow your organic traffic month after month." },
          { title: "Paid Advertising", text: "Google, Meta and TikTok ads with tight targeting and constant optimisation." },
          { title: "Social Media", text: "Content calendars, design and community management for your brand." },
          { title: "Email Marketing", text: "Newsletters and automated flows that turn subscribers into customers." },
          { title: "Content & Copy", text: "Website, blog and ad copy that speaks to your audience and drives action." },
          { title: "Analytics & Reporting", text: "Tracking set up right, with dashboards that show your true ROI." },
        ],
      },
      steps.build,
    ],
  },

  /* ----------------------------------------------------------------- Process */
  {
    section: "process",
    slug: "overview",
    label: "Process Overview",
    description: "How Tribicx takes your product from first idea to launch and beyond.",
    hero: {
      tagline: "Our Process",
      title: "A Clear Path From Idea to Launch",
      text: "A proven, transparent process that keeps every project on time, on budget and focused on results.",
      image: img.team,
    },
    blocks: [
      {
        type: "intro",
        heading: "No Surprises, Just Progress",
        paragraphs: [
          "Software projects fail when expectations are unclear. Our process makes scope, cost and progress visible from day one, with a working demo every two weeks.",
        ],
        points: ["Dedicated project manager", "Fortnightly demos and reports", "Shared board you can follow live", "You own all code and designs"],
      },
      {
        type: "steps",
        heading: "Six Stages of Every Project",
        items: [
          { title: "Discovery", text: "Workshops to understand your goals, users and success measures." },
          { title: "Planning", text: "Scope, roadmap, estimate and tech stack, agreed in writing." },
          { title: "UI/UX Design", text: "Wireframes and clickable prototypes you approve before development." },
          { title: "Development", text: "Agile sprints with code reviews, testing and regular demos." },
          { title: "QA & Launch", text: "Manual and automated testing, then a smooth release to production." },
          { title: "Support & Growth", text: "Monitoring, fixes and new features as your product grows." },
        ],
      },
    ],
  },
  {
    section: "process",
    slug: "fixed-cost-project",
    label: "Fixed Cost Project",
    description: "A fixed price, fixed scope engagement for projects with clear requirements.",
    hero: {
      tagline: "Fixed Cost Project",
      title: "One Price. Clear Scope. No Surprises.",
      text: "Know exactly what you will get, when you will get it and what it will cost before work begins.",
      image: img.office,
    },
    blocks: [
      {
        type: "intro",
        heading: "Best for Well-Defined Projects",
        paragraphs: [
          "When your requirements are clear, a fixed cost project gives you budget certainty. We agree the scope, timeline and price up front, and deliver against milestones.",
        ],
        points: ["Fixed price agreed up front", "Milestone-based payments", "Detailed scope document", "Free bug fixes after launch"],
      },
      {
        type: "cards",
        heading: "Why Choose Fixed Cost",
        items: [
          { title: "Budget Certainty", text: "The price will not change unless you decide to change the scope." },
          { title: "Clear Deliverables", text: "Every feature and screen is listed, so both sides know what done means." },
          { title: "Lower Risk", text: "Pay by milestone, only when each stage is delivered and approved." },
        ],
      },
      {
        type: "faqs",
        heading: "Common Questions",
        items: [
          { q: "What if I need changes mid-project?", a: "Small tweaks are fine. Larger changes are estimated separately and only added when you approve them." },
          { q: "Which projects suit this model?", a: "Websites, MVPs and apps with clear requirements. For evolving products, Talent on Demand is usually a better fit." },
        ],
      },
    ],
  },
  {
    section: "process",
    slug: "talent-on-demand",
    label: "Talent On Demand",
    description: "Hire dedicated Tribicx developers and designers who work as part of your team.",
    hero: {
      tagline: "Talent On Demand",
      title: "Extend Your Team in Days, Not Months",
      text: "Dedicated developers, designers and QA engineers who join your team and work your way.",
      image: img.team,
    },
    blocks: [
      {
        type: "intro",
        heading: "Skilled People, Ready When You Are",
        paragraphs: [
          "Skip the long hiring process. Our vetted engineers and designers join your standups, use your tools and follow your processes, while we handle HR, equipment and replacements.",
        ],
        points: ["Start in as little as one week", "Monthly rolling contracts", "Scale up or down anytime", "Overlap with your working hours"],
      },
      {
        type: "cards",
        heading: "Roles Available",
        items: [
          { title: "Frontend Developers", text: "React, Next.js and Vue specialists who build fast, polished interfaces." },
          { title: "Backend Developers", text: "Node.js, Python and PHP engineers for APIs, databases and integrations." },
          { title: "Mobile Developers", text: "React Native, Flutter, iOS and Android experts." },
          { title: "UI/UX Designers", text: "Product designers for research, wireframes and design systems." },
          { title: "QA Engineers", text: "Manual and automated testing to keep releases stable." },
          { title: "DevOps Engineers", text: "Cloud, CI/CD and monitoring to keep your product running." },
        ],
      },
    ],
  },
  {
    section: "process",
    slug: "product-engineering",
    label: "Product Engineering",
    description: "End-to-end product engineering: strategy, design, development and growth.",
    hero: {
      tagline: "Product Engineering",
      title: "We Build Products, Not Just Code",
      text: "Strategy, design, engineering and growth from one team that cares about your product's success.",
      image: img.coding,
    },
    blocks: [
      {
        type: "intro",
        heading: "A Partner for the Whole Journey",
        paragraphs: [
          "Product engineering means owning the outcome with you. We help shape the roadmap, validate ideas with users, build the product and improve it with real data after launch.",
        ],
        points: ["Product strategy and roadmapping", "User research and validation", "Scalable architecture", "Data-driven iteration"],
      },
      steps.build,
      {
        type: "cards",
        heading: "What You Get",
        items: [
          { title: "One Accountable Team", text: "Product, design and engineering working together, not handing off." },
          { title: "Faster Time to Market", text: "Ship a focused first version, then grow it with real user feedback." },
          { title: "Built to Scale", text: "Architecture that handles growth without a costly rewrite later." },
        ],
      },
    ],
  },

  /* ----------------------------------------------------------------- Company */
  {
    section: "company",
    slug: "careers",
    label: "Careers",
    description: "Join Tribicx and build digital products for clients around the world.",
    hero: {
      tagline: "Careers",
      title: "Build Your Career With Tribicx",
      text: "Join a team of designers, developers and marketers who love building products that matter.",
      image: img.office,
    },
    blocks: [
      {
        type: "intro",
        heading: "Why Work With Us",
        paragraphs: [
          "At Tribicx you will work on real products for clients around the world, learn from experienced teammates and have room to grow. We value ownership, curiosity and clear communication.",
          "We do not have open positions listed right now, but we are always happy to hear from talented people. Send your CV and portfolio through our contact page.",
        ],
        points: ["Remote-friendly culture", "Learning and growth budget", "Modern tools and tech stack", "Friendly, supportive team"],
      },
      {
        type: "cards",
        heading: "Teams We Hire For",
        items: [
          { title: "Engineering", text: "Frontend, backend, mobile and DevOps engineers." },
          { title: "Design", text: "UI/UX and product designers who sweat the details." },
          { title: "Marketing", text: "SEO, ads, content and social media specialists." },
          { title: "Project Management", text: "Organised people who keep projects and clients on track." },
        ],
      },
    ],
  },
  {
    section: "company",
    slug: "white-label-partnership",
    label: "White Label Partnership",
    description: "Agencies can resell Tribicx design and development services under their own brand.",
    hero: {
      tagline: "White Label Partnership",
      title: "Your Brand. Our Team.",
      text: "Deliver more to your clients by adding our design and development team behind your agency's name.",
      image: img.team,
    },
    blocks: [
      {
        type: "intro",
        heading: "Grow Your Agency Without Hiring",
        paragraphs: [
          "Take on more projects without growing your payroll. We work quietly behind your brand, follow your processes and never contact your clients directly.",
        ],
        points: ["Strict NDA and confidentiality", "Your branding on all deliverables", "Partner pricing", "Dedicated partner manager"],
      },
      {
        type: "steps",
        heading: "How the Partnership Works",
        items: [
          { title: "Share the Brief", text: "Send us the project requirements and your deadline." },
          { title: "Get a Quote", text: "We reply with a partner price and timeline within 48 hours." },
          { title: "We Build", text: "Our team delivers with regular updates to you only." },
          { title: "You Deliver", text: "Hand over the finished work under your own brand." },
        ],
      },
    ],
  },
  {
    section: "company",
    slug: "referral-program",
    label: "Referral Program",
    description: "Refer a client to Tribicx and earn a reward when the project starts.",
    hero: {
      tagline: "Referral Program",
      title: "Refer a Client, Earn a Reward",
      text: "Know someone who needs a website, app or marketing? Introduce them to Tribicx and get rewarded.",
      image: img.contact,
    },
    blocks: [
      {
        type: "steps",
        heading: "How It Works",
        items: [
          { title: "Introduce", text: "Tell us about the person or business through our contact form." },
          { title: "We Connect", text: "We reach out, understand their needs and send a proposal." },
          { title: "Project Starts", text: "Once they sign and make the first payment, your referral is confirmed." },
          { title: "Get Rewarded", text: "You receive your referral reward. Terms are shared when you sign up." },
        ],
      },
      {
        type: "faqs",
        heading: "Referral FAQs",
        items: [
          { q: "Who can join?", a: "Anyone: past clients, partners, freelancers or friends of Tribicx." },
          { q: "Is there a limit?", a: "No. Refer as many clients as you like." },
        ],
      },
    ],
  },
  {
    section: "company",
    slug: "startup-accelerator",
    label: "Startup Accelerator",
    description: "MVP development, technical guidance and launch support for early-stage startups.",
    hero: {
      tagline: "Startup Accelerator",
      title: "From Idea to MVP, Fast",
      text: "Startup-friendly packages to design, build and launch your first product, with guidance at every step.",
      image: img.schedule,
    },
    blocks: [
      {
        type: "intro",
        heading: "Built for Founders",
        paragraphs: [
          "Early-stage startups need speed, focus and smart spending. We help you cut your idea down to the features that prove it works, build them well and launch quickly.",
        ],
        points: ["MVP in 8 to 12 weeks", "Startup-friendly pricing", "Technical co-founder style guidance", "Pitch-ready product demos"],
      },
      {
        type: "cards",
        heading: "What the Programme Includes",
        items: [
          { title: "Idea Validation", text: "Workshops to define your users, problem and the smallest useful product." },
          { title: "Design Sprint", text: "A clickable prototype you can test with users and show investors." },
          { title: "MVP Build", text: "A production-ready first version on a stack that can grow." },
          { title: "Launch Support", text: "Store submission, analytics and a plan for your first users." },
        ],
      },
    ],
  },

  /* --------------------------------------------------------------- Resources */
  {
    section: "resources",
    slug: "tools",
    label: "Tools",
    description: "The design, development and project tools the Tribicx team uses every day.",
    hero: {
      tagline: "Tools",
      title: "The Tools Behind Our Work",
      text: "The design, development and collaboration tools we use to deliver quality work on time.",
      image: img.coding,
    },
    blocks: [
      {
        type: "chips",
        heading: "Our Everyday Toolkit",
        text: "We pick reliable, well-supported tools so your project is easy to hand over and maintain.",
        groups: [
          { title: "Design", items: ["Figma", "FigJam", "Adobe Photoshop", "Adobe Illustrator", "Spline"] },
          { title: "Development", items: ["VS Code", "GitHub", "Postman", "Docker", "Vercel"] },
          { title: "Project Management", items: ["Jira", "ClickUp", "Notion", "Slack", "Google Meet"] },
          { title: "Marketing & Analytics", items: ["Google Analytics", "Search Console", "Semrush", "Meta Ads Manager", "Mailchimp"] },
        ],
      },
    ],
  },
  {
    section: "resources",
    slug: "industries",
    label: "Industries",
    description: "Industries Tribicx builds digital products for.",
    hero: {
      tagline: "Industries",
      title: "Solutions for Every Industry",
      text: "We bring the same care and craft to every industry, with an understanding of its users and rules.",
      image: img.office,
    },
    blocks: [
      {
        type: "cards",
        heading: "Industries We Serve",
        items: [
          { title: "Healthcare", text: "Patient apps, booking systems and secure portals built around privacy." },
          { title: "Ecommerce & Retail", text: "Online stores, marketplaces and loyalty apps that drive sales." },
          { title: "Fintech", text: "Payments, wallets and dashboards with strong security." },
          { title: "Education", text: "Learning platforms, course apps and student portals." },
          { title: "Real Estate", text: "Listing sites, CRMs and virtual tour experiences." },
          { title: "Logistics", text: "Tracking, fleet and delivery management systems." },
          { title: "Travel & Hospitality", text: "Booking engines and guest apps for hotels and travel brands." },
          { title: "Fitness & Wellness", text: "Workout, nutrition and coaching apps that keep users motivated." },
          { title: "Startups & SaaS", text: "MVPs and SaaS products built to scale with your growth." },
        ],
      },
    ],
  },
  {
    section: "resources",
    slug: "technologies",
    label: "Technologies",
    description: "The languages, frameworks and platforms Tribicx builds with.",
    hero: {
      tagline: "Technologies",
      title: "Modern Technology, Proven Results",
      text: "We build with modern, well-supported technologies chosen for performance, security and long-term value.",
      image: img.coding,
    },
    blocks: [
      {
        type: "chips",
        heading: "Our Technology Stack",
        groups: [
          { title: "Frontend", items: ["React", "Next.js", "Vue.js", "TypeScript", "Tailwind CSS"] },
          { title: "Backend", items: ["Node.js", "Python", "PHP / Laravel", "GraphQL", "REST APIs"] },
          { title: "Mobile", items: ["React Native", "Flutter", "Swift", "Kotlin"] },
          { title: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Redis"] },
          { title: "Cloud & DevOps", items: ["AWS", "Google Cloud", "Azure", "Docker", "Kubernetes", "GitHub Actions"] },
          { title: "AI & Data", items: ["OpenAI", "Claude", "LangChain", "TensorFlow", "Pinecone"] },
          { title: "CMS & Ecommerce", items: ["WordPress", "Shopify", "WooCommerce", "Sanity", "Strapi"] },
        ],
      },
    ],
  },
  {
    section: "resources",
    slug: "faqs",
    label: "FAQs",
    description: "Answers to common questions about working with Tribicx.",
    hero: {
      tagline: "FAQs",
      title: "Frequently Asked Questions",
      text: "Quick answers about our services, pricing, process and support.",
      image: img.contact,
    },
    blocks: [
      {
        type: "faqs",
        heading: "Working With Tribicx",
        items: [
          { q: "What services does Tribicx offer?", a: "Web and mobile app development, UI/UX design, ecommerce, AI solutions, custom software, DevOps and digital marketing." },
          { q: "How much does a project cost?", a: "It depends on scope. After a short call we send a clear estimate. We offer fixed cost projects and dedicated team options." },
          { q: "How long will my project take?", a: "Websites usually take 3 to 6 weeks and MVP apps 8 to 12 weeks. Larger products are delivered in phases." },
          { q: "Do I own the code?", a: "Yes. Once the project is paid for, you own all source code, designs and assets." },
          { q: "Do you sign an NDA?", a: "Yes. We are happy to sign an NDA before you share any details about your idea." },
          { q: "Do you offer support after launch?", a: "Yes. Every project includes a free bug-fix period, and we offer monthly maintenance and growth plans." },
          { q: "Can you work with my existing team?", a: "Absolutely. We can join your team through Talent on Demand or take ownership of a specific part of the product." },
          { q: "How do we communicate?", a: "You get a dedicated project manager, a shared project board, and regular calls on Google Meet or Zoom." },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------- Legal */
  {
    section: "legal",
    slug: "privacy-policy",
    label: "Privacy Policy",
    description: "How Tribicx collects, uses and protects your personal information.",
    hero: {
      tagline: "Legal",
      title: "Privacy Policy",
      text: "How we collect, use and protect the information you share with us.",
      image: img.office,
    },
    blocks: [
      {
        type: "legal",
        updated: "December 2026",
        sections: [
          { heading: "Information We Collect", paragraphs: ["When you contact us, book a meeting or subscribe to updates, we collect the details you provide, such as your name, email address, phone number, company and project information.", "We also collect basic usage data, such as pages visited and device type, through analytics tools to improve our website."] },
          { heading: "How We Use Your Information", paragraphs: ["We use your information to respond to enquiries, prepare proposals, deliver our services, send updates you asked for and improve our website. We do not sell your personal information."] },
          { heading: "Sharing Your Information", paragraphs: ["We only share information with trusted service providers who help us run our business, such as hosting, email and analytics providers, and only as needed to provide their service. We may also share information when required by law."] },
          { heading: "Cookies", paragraphs: ["Our website uses cookies and similar technologies for analytics and to remember your preferences. You can control cookies through your browser settings."] },
          { heading: "Data Security", paragraphs: ["We use reasonable technical and organisational measures to protect your information. No method of transmission over the internet is completely secure, but we work hard to keep your data safe."] },
          { heading: "Your Rights", paragraphs: ["You may ask to access, correct or delete the personal information we hold about you, or to stop receiving marketing messages, by contacting us through our contact page."] },
          { heading: "Changes to This Policy", paragraphs: ["We may update this policy from time to time. The latest version will always be available on this page."] },
        ],
      },
    ],
  },
  {
    section: "legal",
    slug: "terms-and-conditions",
    label: "Terms & Conditions",
    description: "The terms that apply when you use the Tribicx website and services.",
    hero: {
      tagline: "Legal",
      title: "Terms & Conditions",
      text: "The terms that apply when you use our website and work with Tribicx.",
      image: img.office,
    },
    blocks: [
      {
        type: "legal",
        updated: "December 2026",
        sections: [
          { heading: "Using This Website", paragraphs: ["By using this website you agree to these terms. The content is for general information and may change without notice."] },
          { heading: "Our Services", paragraphs: ["The scope, timeline, price and deliverables of each project are set out in a separate proposal or agreement. If that agreement conflicts with these terms, the agreement applies."] },
          { heading: "Payments", paragraphs: ["Invoices are payable according to the schedule in your agreement. Work may be paused if payments are overdue."] },
          { heading: "Intellectual Property", paragraphs: ["Once a project is paid in full, you own the final deliverables created for you. We may keep the right to use general know-how, tools and code libraries that are not specific to your project, and to show the work in our portfolio unless agreed otherwise."] },
          { heading: "Confidentiality", paragraphs: ["We keep your business information confidential and are happy to sign a separate NDA on request."] },
          { heading: "Limitation of Liability", paragraphs: ["To the extent allowed by law, Tribicx is not liable for indirect or consequential losses arising from the use of this website or our services."] },
          { heading: "Contact", paragraphs: ["If you have questions about these terms, please reach out through our contact page."] },
        ],
      },
    ],
  },
];

export const pageHref = (page: Pick<InfoPage, "section" | "slug">) =>
  page.section === "process" && page.slug === "overview" ? "/process" : `/${page.section}/${page.slug}`;

export const findPage = (section: Section, slug: string) =>
  sitePages.find((p) => p.section === section && p.slug === slug);

export const pagesIn = (section: Section) => sitePages.filter((p) => p.section === section);
