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
  /** Projects from projects.ts by slug, each with the industry it was built for */
  | { type: "work"; heading: string; text?: string; items: { industry: string; slug: string }[] }
  | { type: "chips"; heading: string; text?: string; groups: { title: string; items: string[] }[] }
  | { type: "faqs"; heading: string; items: { q: string; a: string }[] }
  | { type: "legal"; updated: string; sections: { heading: string; paragraphs: string[]; points?: string[] }[] };

export type Section = "services" | "process" | "company" | "resources" | "legal";

export type InfoPage = {
  section: Section;
  slug: string;
  /** Short name, used in the footer */
  label: string;
  description: string;
  /** `action` is the label of the button to the contact form, when "Start Your Project" does not fit */
  hero: { title: string; text: string; action?: string };
  blocks: Block[];
};

export const steps = {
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
  /* ----------------------------------------------------------------- Process */
  {
    section: "process",
    slug: "overview",
    label: "Process Overview",
    description: "How Tribicx takes your product from first idea to launch and beyond.",
    hero: {
      title: "A Clear Path From Idea to Launch",
      text: "A proven, transparent process that keeps every project on time, on budget and focused on results.",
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
      {
        type: "cards",
        heading: "What You Receive Along the Way",
        text: "Each stage ends with something you can open, read or click, so you never have to take our word for it.",
        items: [
          { title: "A Written Scope", text: "The features, screens and limits of the first version, in plain language." },
          { title: "A Clickable Prototype", text: "The main journeys of your product, ready to test with real users before we write code." },
          { title: "A Working Demo Every Sprint", text: "The product itself on a private link, every two weeks." },
          { title: "A Shared Board", text: "Every task, its status and who is working on it." },
          { title: "Tested Releases", text: "Each release is checked on phones, tablets and desktop browsers before it goes live." },
          { title: "A Complete Handover", text: "Source code, design files, accounts and documentation in your name." },
        ],
      },
      {
        type: "faqs",
        heading: "Process Questions",
        items: [
          { q: "What do you need from us to start?", a: "A short description of the idea, who it is for and what it should achieve. Designs, documents or links to a current product help, but they are not required." },
          { q: "How much of our time will it take?", a: "Most of it comes at the beginning, while we agree on scope and design. After that, plan for a demo every two weeks and quick answers when we have a question." },
          { q: "Can we change our mind during the project?", a: "Yes. New ideas go on the board, and we agree together whether they replace something, wait for later or are added with their own estimate." },
          { q: "Where does AI fit into the process?", a: "During discovery we look for tasks that AI could take over, such as answering common questions or sorting documents. We suggest it only when it makes the product better, and a person stays in control of important decisions." },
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
      title: "One Price. Clear Scope. No Surprises.",
      text: "Know exactly what you will get, when you will get it and what it will cost before work begins.",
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
        type: "steps",
        heading: "How a Fixed Cost Project Runs",
        text: "You approve each stage before the next one begins.",
        items: [
          { title: "Tell Us What You Need", text: "We go through your idea on a call and ask about anything that could change the price." },
          { title: "Receive the Scope Document", text: "It lists every feature and screen, what is not included, the timeline and the price." },
          { title: "Approve the Design", text: "You click through the screens and request changes before development starts." },
          { title: "Follow the Build", text: "Work is split into milestones. You see a demo and approve each one." },
          { title: "Launch With Support", text: "We publish the product, hand over the files and fix bugs after launch." },
        ],
      },
      {
        type: "faqs",
        heading: "Common Questions",
        items: [
          { q: "What if I need changes mid-project?", a: "Small tweaks are fine. Larger changes are estimated separately and only added when you approve them." },
          { q: "Which projects suit this model?", a: "Websites, MVPs and apps with clear requirements. For evolving products, Talent on Demand is usually a better fit." },
          { q: "How are payments split?", a: "By milestone. The schedule is written in your agreement, so you know each payment and what it covers before work begins." },
          { q: "What if our requirements are not clear yet?", a: "We can start with discovery and a prototype. Once the scope is clear, we give you a fixed price for the build." },
          { q: "What is usually not included?", a: "Costs paid to other companies, such as hosting, domains, app store accounts and licences. We list the ones we expect in the scope document." },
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
      title: "Extend Your Team in Days, Not Months",
      text: "Dedicated developers, designers and QA engineers who join your team and work your way.",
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
      {
        type: "steps",
        heading: "From First Call to First Task",
        items: [
          { title: "Describe the Role", text: "Tell us the skills, the time zone and the kind of work waiting on your board." },
          { title: "Meet the Candidates", text: "We suggest people from our team who fit. You interview them and decide." },
          { title: "Set Up Access", text: "We agree on tools, working hours and an NDA, and prepare accounts with you." },
          { title: "Work as One Team", text: "They join your standups and take tasks from your board. We stay in touch about how it is going." },
        ],
      },
      {
        type: "faqs",
        heading: "Talent On Demand Questions",
        items: [
          { q: "Who manages the person day to day?", a: "You do. They follow your priorities and your process, while we take care of HR, equipment and leave." },
          { q: "Can we talk to people before we decide?", a: "Yes. You meet each candidate and can go through a technical interview or a small task." },
          { q: "What happens if it is not a good match?", a: "Tell us early. We look for the cause with you and arrange a replacement when it is needed." },
          { q: "Who owns the work?", a: "You do. Code, designs and documents created for you belong to you once they are paid for." },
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
      title: "We Build Products, Not Just Code",
      text: "Strategy, design, engineering and growth from one team that cares about your product's success.",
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
      {
        type: "cards",
        heading: "Where We Can Join You",
        text: "You do not have to start from zero. We begin with the stage your product is in.",
        items: [
          { title: "You Have an Idea", text: "We define the users and the problem, then test a prototype before you invest in a build." },
          { title: "You Have a First Version", text: "We review the code, the design and the feedback, and plan what to fix and what to build next." },
          { title: "You Have a Growing Product", text: "We work on speed, stability and new features, and add AI and automation where they save time." },
        ],
      },
      {
        type: "faqs",
        heading: "Product Engineering Questions",
        items: [
          { q: "How is this different from a fixed cost project?", a: "A fixed cost project delivers an agreed list of features. Product engineering is ongoing: priorities change as we learn from users, and the same team stays with the product." },
          { q: "Can you take over a product built by someone else?", a: "Yes. We start with a review of the code, hosting and documentation, and tell you honestly what is solid and what is risky before we change anything." },
          { q: "Who decides what gets built?", a: "You do. We bring data, estimates and an opinion, and you set the priorities." },
          { q: "How do you measure success?", a: "We agree on a few measures at the start, such as sign-ups, completed orders or time saved, and look at them with you after each release." },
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
      title: "Build Your Career With Tribicx",
      text: "Join a team of designers, developers and marketers who love building products that matter.",
      action: "Send Your CV",
    },
    blocks: [
      {
        type: "intro",
        heading: "Why Work With Us",
        paragraphs: [
          "At Tribicx you will work on real products for clients around the world, learn from experienced teammates and have room to grow. We value ownership, curiosity and clear communication.",
          "We do not have open positions listed right now, but we are always happy to hear from talented people. Send your CV and portfolio with the form on this page.",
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
      title: "Your Brand. Our Team.",
      text: "Deliver more to your clients by adding our design and development team behind your agency's name.",
      action: "Become a Partner",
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
      title: "Refer a Client, Earn a Reward",
      text: "Know someone who needs a website, app or marketing? Introduce them to Tribicx and get rewarded.",
      action: "Refer a Client",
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
      title: "From Idea to MVP, Fast",
      text: "Startup-friendly packages to design, build and launch your first product, with guidance at every step.",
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
      title: "The Tools Behind Our Work",
      text: "The design, development and collaboration tools we use to deliver quality work on time.",
    },
    blocks: [
      {
        type: "intro",
        heading: "Good Tools, Easy to Hand Over",
        paragraphs: [
          "Tools should make a project easier to follow, for us and for you. We work with well-known products that your own team, or another developer, can pick up later.",
          "If you already have your own setup, we are happy to work inside it.",
        ],
        points: ["You see the same board as we do", "Files and accounts in your name", "Every code change is reviewed", "No tools you cannot leave"],
      },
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
      {
        type: "cards",
        heading: "How We Use Them on Your Project",
        items: [
          { title: "Design You Can Comment On", text: "You open the screens in Figma, leave comments on the exact spot and see the changes there." },
          { title: "Code You Can Trace", text: "Every change is stored in GitHub, checked by another developer and linked to a task." },
          { title: "Previews Before Release", text: "New work goes to a private link first, so you can try it before your customers do." },
          { title: "Updates in One Place", text: "Tasks live on a shared board and quick questions in a shared channel, so nothing is lost in long emails." },
        ],
      },
      {
        type: "faqs",
        heading: "Questions About Our Tools",
        items: [
          { q: "Do we have to pay for these tools?", a: "We use our own accounts for our daily work. If your product needs a paid service, such as hosting or an email provider, we tell you the cost before you decide." },
          { q: "Can you use our Jira, Slack or GitHub?", a: "Yes. Invite the team and we follow your setup and naming." },
          { q: "Do you use AI tools when you write code?", a: "Yes, for tasks such as drafts, tests and reviews. A developer reads and is responsible for every line that goes into your product. If your company has rules about AI tools, we follow them." },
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
      title: "Solutions for Every Industry",
      text: "We bring the same care and craft to every industry, with an understanding of its users and rules.",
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
      {
        type: "work",
        heading: "Products We Have Built Across Industries",
        text: "A few of our projects, each shaped around the people who use it and the way their industry works.",
        items: [
          { industry: "Ecommerce & Retail", slug: "noire" },
          { industry: "Fintech", slug: "tradedge" },
          { industry: "Fitness & Wellness", slug: "gorun-fitness" },
          { industry: "Real Estate", slug: "acefc" },
          { industry: "Automotive Parts", slug: "impress" },
        ],
      },
      {
        type: "steps",
        heading: "How We Learn Your Industry",
        text: "You know your business best. We take the time to understand it before we design or build anything.",
        items: [
          { title: "Listen to Your Team", text: "We talk to the people who do the work every day and note where time is lost." },
          { title: "Map Users and Rules", text: "We write down who uses the product, what each of them needs, and which privacy or payment rules apply." },
          { title: "Test the Idea Early", text: "You click through a prototype and share it with real users before development starts." },
          { title: "Build Around Your Workflow", text: "We connect the tools you already use and show you working progress at every stage." },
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
      title: "Modern Technology, Proven Results",
      text: "We build with modern, well-supported technologies chosen for performance, security and long-term value.",
    },
    blocks: [
      {
        type: "intro",
        heading: "Chosen for Your Product, Not for Fashion",
        paragraphs: [
          "We start with what the product has to do, who will maintain it and how much it should cost to run. Then we choose the technology, and explain the choice in plain language.",
          "We prefer tools with a large community and long-term support, so it stays easy to find people who can work on your product.",
        ],
        points: ["Fast on every device", "Simple to maintain", "Room to grow", "No lock-in to our team"],
      },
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
      {
        type: "cards",
        heading: "What We Often Recommend",
        text: "A starting point for the conversation. The final choice depends on your project.",
        items: [
          { title: "Company Websites", text: "Next.js with a CMS such as Sanity or WordPress, so pages load fast and your team can edit them." },
          { title: "Online Stores", text: "Shopify or WooCommerce for most shops, and a custom build for marketplaces and unusual products." },
          { title: "Mobile Apps", text: "React Native or Flutter for one codebase on iOS and Android. Swift or Kotlin when the app depends on the device." },
          { title: "SaaS Platforms", text: "React or Next.js in front, Node.js or Python behind, and PostgreSQL for the data." },
          { title: "AI Features", text: "OpenAI or Claude models connected to your own content, with limits and a person to take over." },
          { title: "Hosting", text: "Vercel, AWS, Google Cloud or Azure, with automatic releases and backups." },
        ],
      },
      {
        type: "faqs",
        heading: "Technology Questions",
        items: [
          { q: "Can you work with our current stack?", a: "In most cases, yes. We review what you have first and suggest a change only when it solves a real problem." },
          { q: "Will we depend on Tribicx later?", a: "No. We use common technologies, write documentation and hand over all access, so another team can continue the work." },
          { q: "How do you keep a product secure?", a: "We follow the OWASP Top 10, keep packages updated, limit access by role and review code before each release." },
          { q: "Which AI model will you use?", a: "It depends on the task, the privacy rules and the cost. We test more than one when it matters, and build the feature so the model can be changed later." },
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
      title: "Frequently Asked Questions",
      text: "Quick answers about our services, pricing, process and support.",
    },
    blocks: [
      {
        type: "faqs",
        heading: "Getting Started",
        items: [
          { q: "What services does Tribicx offer?", a: "Web and mobile app development, SaaS, CRM and ERP systems, AI and automation, ecommerce, CMS, DevOps, blockchain, graphic design and social media marketing." },
          { q: "Who do you work with?", a: "Mostly startup founders and growing businesses, including clients in the US, UK and Europe. Our team is based in Karachi and works remotely." },
          { q: "How do I start a project?", a: "Send us a message or book a strategy call. We ask about your goals, users and budget, then send a clear estimate in writing." },
          { q: "I only have an idea. Is that enough?", a: "Yes. We help you turn it into a short scope and a clickable prototype before you decide on a full build." },
          { q: "Do you sign an NDA?", a: "Yes. We are happy to sign an NDA before you share any details about your idea." },
        ],
      },
      {
        type: "faqs",
        heading: "Cost and Timeline",
        items: [
          { q: "How much does a project cost?", a: "It depends on scope. After a short call we send a clear estimate. We offer fixed cost projects and dedicated team options." },
          { q: "How long will my project take?", a: "Websites usually take 3 to 6 weeks and MVP apps 8 to 12 weeks. Larger products are delivered in phases." },
          { q: "How do payments work?", a: "Fixed cost projects are paid by milestone. Dedicated team members are billed monthly. The schedule is part of your agreement." },
          { q: "What if I need changes during the project?", a: "Small changes are fine. Larger ones get their own estimate, and we add them only when you approve." },
        ],
      },
      {
        type: "faqs",
        heading: "Working Together",
        items: [
          { q: "How do we communicate?", a: "You get a dedicated project manager, a shared project board, and regular calls on Google Meet or Zoom." },
          { q: "Will I see progress before the end?", a: "Yes. You get a working demo every two weeks and can try the product on a private link." },
          { q: "Can you work with my existing team?", a: "Absolutely. We can join your team through Talent on Demand or take ownership of a specific part of the product." },
          { q: "Can you add AI to a product I already have?", a: "Yes. Common examples are a support assistant that answers from your own content, document reading and automated follow-ups. We first check that AI is the right tool for the job." },
        ],
      },
      {
        type: "faqs",
        heading: "Ownership and Support",
        items: [
          { q: "Do I own the code?", a: "Yes. Once the project is paid for, you own all source code, designs and assets." },
          { q: "How do you protect my data?", a: "We limit access to the people who need it, keep passwords and keys out of the code and follow the privacy rules that apply to your product, such as GDPR." },
          { q: "Do you offer support after launch?", a: "Yes. Every project includes a free bug-fix period, and we offer monthly maintenance and growth plans." },
          { q: "Can I move the project to another team later?", a: "Yes. We hand over the code, accounts and documentation, and can walk the new team through them." },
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
      title: "Privacy Policy",
      text: "How we collect, use and protect the information you share with us.",
    },
    blocks: [
      {
        type: "legal",
        updated: "December 2026",
        sections: [
          {
            heading: "About This Policy",
            paragraphs: [
              "This policy explains what personal information Tribicx collects through this website, why we collect it and the choices you have. It applies to visitors, to people who contact us about a project and to people who send us their CV.",
            ],
          },
          {
            heading: "Information You Give Us",
            paragraphs: [
              "We receive personal information when you fill in a form on this website. Depending on the form, this includes:",
            ],
            points: [
              "Your name and email address",
              "Your phone number, if you choose to add it",
              "The service you are interested in, your message and any file you attach",
              "The date, time and time zone you choose for a meeting",
              "Your CV, the team you choose and the link you add, when you apply for a job",
            ],
          },
          {
            heading: "Information Collected Automatically",
            paragraphs: [
              "Like most websites, our hosting provider processes technical details such as your IP address, browser type and the pages requested. This is needed to deliver the pages and keep the website secure. We also use your IP address for a short time to stop a form from being sent too many times.",
            ],
          },
          {
            heading: "How We Use Your Information",
            paragraphs: [
              "We use your information only for the reasons you would expect:",
            ],
            points: [
              "To answer your message or arrange a meeting",
              "To prepare an estimate or proposal",
              "To consider you for a role in our team, when you send us your CV",
              "To deliver the services you order",
              "To protect the website from spam and misuse",
            ],
          },
          {
            heading: "Legal Basis",
            paragraphs: [
              "Where laws such as the GDPR apply, we rely on your request to talk about or enter into a contract, on our legitimate interest in running a safe website, on your consent where we ask for it, and on legal duties we have to meet.",
            ],
          },
          {
            heading: "Sharing Your Information",
            paragraphs: [
              "We do not sell your personal information. We share it only with providers who help us run our business, such as our hosting company (Vercel) and the service that delivers our form messages by email (Resend). We may also share information when the law requires it.",
            ],
          },
          {
            heading: "International Transfers",
            paragraphs: [
              "Our team is based in Pakistan and some of our providers operate in other countries, including the United States. This means your information may be processed outside the country where you live. We share only what is needed for the purpose you contacted us about.",
            ],
          },
          {
            heading: "How Long We Keep It",
            paragraphs: [
              "We keep messages and project information for as long as we need them to answer you, work with you or meet legal and accounting duties. You can ask us to delete your information earlier, and we will do so unless we are required to keep it.",
            ],
          },
          {
            heading: "Cookies",
            paragraphs: [
              "This website does not currently use advertising or analytics cookies. If that changes, we will update this policy and ask for your consent where the law requires it.",
            ],
          },
          {
            heading: "Data Security",
            paragraphs: [
              "We use reasonable technical and organisational measures to protect your information, including encrypted connections and limited access. No method of transmission over the internet is completely secure, so please do not send passwords or payment details through our forms.",
            ],
          },
          {
            heading: "Your Rights",
            paragraphs: [
              "Depending on where you live, you may have the right to:",
            ],
            points: [
              "Ask for a copy of the information we hold about you",
              "Correct information that is wrong",
              "Ask us to delete it or limit how we use it",
              "Object to its use or withdraw your consent",
              "Complain to your local data protection authority",
            ],
          },
          {
            heading: "Children",
            paragraphs: [
              "This website is meant for businesses. We do not knowingly collect personal information from children.",
            ],
          },
          {
            heading: "Links to Other Websites",
            paragraphs: [
              "Our website links to other websites, such as our social media profiles and client projects. Their own privacy policies apply there.",
            ],
          },
          {
            heading: "Changes and Contact",
            paragraphs: [
              "We may update this policy from time to time. The latest version is always on this page, with the date of the last change. To ask a question or use your rights, write to us through our contact page.",
            ],
          },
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
      title: "Terms & Conditions",
      text: "The terms that apply when you use our website and work with Tribicx.",
    },
    blocks: [
      {
        type: "legal",
        updated: "December 2026",
        sections: [
          {
            heading: "About These Terms",
            paragraphs: [
              "These terms apply when you use this website and when you contact Tribicx about our services. By using the website you agree to them. If you do not agree, please do not use it.",
            ],
          },
          {
            heading: "Using This Website",
            paragraphs: [
              "The content is for general information and may change without notice. You agree not to:",
            ],
            points: [
              "Use the website in a way that breaks the law",
              "Try to gain access to systems or data that are not yours",
              "Send spam, harmful code or false information through our forms",
              "Copy our content or designs for commercial use without permission",
            ],
          },
          {
            heading: "Proposals and Agreements",
            paragraphs: [
              "Information on this website, including typical timelines, is not a binding offer. The scope, timeline, price and deliverables of each project are set out in a separate proposal or agreement. If that agreement conflicts with these terms, the agreement applies.",
            ],
          },
          {
            heading: "What We Need From You",
            paragraphs: [
              "To keep a project moving, we rely on you for a few things:",
            ],
            points: [
              "Content, access and information when they are needed",
              "Feedback and approvals in reasonable time",
              "The right to use any material you give us",
              "One person who can make decisions",
            ],
          },
          {
            heading: "Changes to a Project",
            paragraphs: [
              "You can ask for changes at any time. When a change affects the price or the timeline, we send an estimate and start only after you approve it.",
            ],
          },
          {
            heading: "Payments",
            paragraphs: [
              "Invoices are payable according to the schedule in your agreement. Work may be paused if payments are overdue. Costs from other companies, such as hosting, domains and licences, are paid by you unless the agreement says otherwise.",
            ],
          },
          {
            heading: "Intellectual Property",
            paragraphs: [
              "Once a project is paid in full, you own the final deliverables created for you. We may keep the right to use general know-how, tools and code libraries that are not specific to your project, and to show the work in our portfolio unless agreed otherwise.",
              "Open source and third-party components remain under their own licences.",
            ],
          },
          {
            heading: "Confidentiality",
            paragraphs: [
              "We keep your business information confidential and are happy to sign a separate NDA on request.",
            ],
          },
          {
            heading: "Third-Party Services",
            paragraphs: [
              "Many products depend on services from other companies, such as payment providers, app stores, cloud hosting and AI models. Their own terms and prices apply, and we cannot control changes or outages on their side.",
            ],
          },
          {
            heading: "AI Features",
            paragraphs: [
              "AI can make mistakes. When we build AI features, we design limits and a way for a person to step in, but the results should be checked before they are used for important decisions.",
            ],
          },
          {
            heading: "Support After Launch",
            paragraphs: [
              "The period for free bug fixes and any ongoing maintenance are described in your agreement. New features and problems caused by changes made by others are estimated separately.",
            ],
          },
          {
            heading: "Ending a Project",
            paragraphs: [
              "The way a project can be paused or ended is described in your agreement. Work completed up to that point remains payable.",
            ],
          },
          {
            heading: "Limitation of Liability",
            paragraphs: [
              "We take care to keep this website correct and available, but we cannot promise that it is free of errors. To the extent allowed by law, Tribicx is not liable for indirect or consequential losses arising from the use of this website or our services.",
            ],
          },
          {
            heading: "Changes and Contact",
            paragraphs: [
              "We may update these terms from time to time. The version on this page applies from the date shown. If you have questions, please reach out through our contact page.",
            ],
          },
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
