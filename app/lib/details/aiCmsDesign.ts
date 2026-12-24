import type { SubServiceDetails } from "./types";

/* Internal Systems & AI Integration, CMS Development, Graphic Design & Brand Identity */
export const aiCmsDesign: Record<string, SubServiceDetails> = {
  "AI Chatbots & Assistants": {
    overview:
      "An AI assistant can answer the questions your team hears every day, any hour of the day. We build chatbots and copilots trained on your own content for support, onboarding and sales, with a clear handover to a person when a case needs one.",
    audience: [
      { title: "Support teams", text: "Answering the same questions all day." },
      { title: "Sales teams", text: "Qualifying website visitors and booking calls." },
      { title: "SaaS products", text: "Guiding new users through setup." },
    ],
    process: [
      { title: "Use cases", text: "The questions and tasks the assistant should handle." },
      { title: "Knowledge base", text: "Your content prepared and connected." },
      { title: "Build and guardrails", text: "Tone, limits and handover rules set." },
      { title: "Review and improve", text: "Conversations reviewed to improve answers." },
    ],
    tech: [
      { name: "OpenAI & other LLM APIs", use: "Natural language understanding and replies." },
      { name: "LangChain", use: "Tools, memory and multi-step tasks." },
      { name: "Vector databases", use: "Search over your own content." },
      { name: "Python & FastAPI", use: "Assistant backend and integrations." },
    ],
    faqs: [
      { q: "Will the chatbot make things up?", a: "We limit answers to your approved content and have it say when it does not know." },
      { q: "Where can the assistant live?", a: "On your website, inside your app, or in WhatsApp and other chat channels." },
      { q: "Is our data used to train public models?", a: "No. We use API settings that keep your data out of model training." },
    ],
  },
  "Workflow Automation": {
    overview:
      "Many hours go into steps software can do: reading documents, copying data and chasing approvals. We automate these workflows end to end, from parsing invoices and forms to routing work and recording every step, so your team handles exceptions, not routine.",
    audience: [
      { title: "Operations teams", text: "Repeated steps across several tools." },
      { title: "Finance and admin", text: "Invoices, forms and approvals." },
      { title: "Growing companies", text: "Scaling without adding manual work." },
    ],
    process: [
      { title: "Process audit", text: "Repeated tasks ranked by time saved." },
      { title: "Automation design", text: "Triggers, steps and exceptions agreed." },
      { title: "Build and connect", text: "Workflows linked to your tools." },
      { title: "Monitor", text: "Logs and alerts for failed runs." },
    ],
    tech: [
      { name: "n8n", use: "Visual workflows your team can follow." },
      { name: "Python", use: "Custom steps and data processing." },
      { name: "LLM APIs & OCR", use: "Reading invoices, forms and emails." },
      { name: "Webhooks & APIs", use: "Connections to your existing tools." },
    ],
    faqs: [
      { q: "What should we automate first?", a: "Tasks that are frequent, rule-based and time-consuming. We help rank them during the audit." },
      { q: "What if a document is unclear?", a: "It is flagged for a person to review instead of being guessed." },
      { q: "Can our team change workflows later?", a: "Yes. Tools like n8n make simple changes possible without code." },
    ],
  },
  "RAG & Knowledge Search": {
    overview:
      "Your company already has the answers, spread across documents, SOPs and past tickets. We build private AI search that finds them, answers in plain language and links to the source, while respecting who is allowed to see what.",
    audience: [
      { title: "Support teams", text: "Finding answers in past tickets and guides." },
      { title: "New employees", text: "Learning how things are done." },
      { title: "Knowledge-heavy firms", text: "Policies, contracts and procedures." },
    ],
    process: [
      { title: "Sources", text: "Drives, wikis and ticket systems connected." },
      { title: "Indexing", text: "Content split, embedded and kept up to date." },
      { title: "Search and answers", text: "Answers with links to their sources." },
      { title: "Access control", text: "Results limited to each user's permissions." },
    ],
    tech: [
      { name: "LangChain", use: "Retrieval and answer generation." },
      { name: "Vector databases", use: "Fast semantic search." },
      { name: "LLM APIs", use: "Clear answers in plain language." },
      { name: "FastAPI", use: "Secure search API." },
    ],
    faqs: [
      { q: "What is RAG?", a: "Retrieval-augmented generation: the AI first finds relevant passages in your documents, then answers using only those." },
      { q: "Which sources can be connected?", a: "Google Drive, SharePoint, Notion, Confluence, PDFs and ticket systems, among others." },
      { q: "Will people see documents they should not?", a: "No. Search respects the same permissions as the original source." },
    ],
  },
  "Legacy Tool Connectors": {
    overview:
      "Older systems often hold the most important data but have no modern API. We build connectors and ops dashboards that bring that data together, keep it in sync and let you modernise step by step instead of replacing everything at once.",
    audience: [
      { title: "Established companies", text: "Running on older desktop or on-premise systems." },
      { title: "Operations managers", text: "Checking several tools for one answer." },
      { title: "IT teams", text: "Planning a gradual upgrade." },
    ],
    process: [
      { title: "System review", text: "How data can be read from each tool." },
      { title: "Connectors", text: "Exports, database reads or APIs set up." },
      { title: "Dashboards", text: "One view across all systems." },
      { title: "Upgrade path", text: "A plan to retire old tools over time." },
    ],
    tech: [
      { name: "Python", use: "Connectors, scripts and data cleaning." },
      { name: "Node.js", use: "APIs over legacy data." },
      { name: "n8n", use: "Scheduled syncs between tools." },
      { name: "SQL databases", use: "Reading data from older systems." },
    ],
    faqs: [
      { q: "Do we need to replace our old system?", a: "Not right away. Connectors let you keep it running while new tools are added." },
      { q: "Is reading from old systems safe?", a: "Yes. Connectors are read-only unless writing back is agreed and tested." },
      { q: "How often is data synced?", a: "From real time to daily, depending on what the system allows." },
    ],
  },

  "WordPress & Elementor Builds": {
    overview:
      "Your marketing team should be able to change the website without waiting for a developer. We build WordPress sites with Elementor and reusable sections, so new pages and blog posts are easy to publish, while the design stays consistent and the site stays fast.",
    audience: [
      { title: "Marketing teams", text: "Publishing pages and posts often." },
      { title: "Small businesses", text: "A site they can manage themselves." },
      { title: "Content-led brands", text: "Blogs, guides and resources." },
    ],
    process: [
      { title: "Sitemap and content", text: "Pages and content types planned." },
      { title: "Design", text: "Page designs and reusable sections." },
      { title: "Build", text: "WordPress and Elementor with only needed plugins." },
      { title: "Training", text: "Your team shown how to edit safely." },
    ],
    tech: [
      { name: "WordPress", use: "A familiar, flexible CMS." },
      { name: "Elementor", use: "Visual page editing." },
      { name: "PHP", use: "Custom blocks and features." },
      { name: "Cloudflare", use: "Caching, security and speed." },
    ],
    faqs: [
      { q: "Can we edit the site ourselves?", a: "Yes. That is the goal. We train your team and lock the parts that should not change." },
      { q: "Will the site be slow with Elementor?", a: "Not when built carefully. We keep plugins lean and use caching." },
      { q: "Do you handle updates and security?", a: "Yes. We can manage updates, backups and security monitoring." },
    ],
  },
  "WooCommerce Stores": {
    overview:
      "WooCommerce turns a WordPress site into a store without moving platforms. We set up product catalogs, variations, shipping rules and payments, and choose plugins carefully so the store stays fast and easy to run.",
    audience: [
      { title: "WordPress site owners", text: "Adding a shop to an existing site." },
      { title: "Small and mid-size retailers", text: "Full control at a sensible cost." },
      { title: "Spare parts sellers", text: "Large catalogs with variations." },
    ],
    process: [
      { title: "Catalog setup", text: "Categories, attributes and variations." },
      { title: "Shipping and tax", text: "Zones, rates and tax rules." },
      { title: "Payments", text: "Gateways and order emails." },
      { title: "Launch", text: "Testing, speed checks and go-live." },
    ],
    tech: [
      { name: "WooCommerce", use: "Store engine inside WordPress." },
      { name: "PHP", use: "Custom store features." },
      { name: "Stripe & local gateways", use: "Secure payments." },
      { name: "Cloudflare", use: "Fast pages and protection." },
    ],
    faqs: [
      { q: "Is WooCommerce good for large catalogs?", a: "Yes, with the right hosting, caching and search. We set these up from the start." },
      { q: "Can we sell wholesale too?", a: "Yes. Trade pricing, minimum orders and B2B accounts can be added." },
      { q: "Can products be imported?", a: "Yes. From CSV, suppliers' feeds or your old store." },
    ],
  },
  "Headless CMS Setup": {
    overview:
      "With a headless CMS, content is written once and delivered everywhere: website, mobile app and more. We set up Strapi or Sanity with structured content types and connect it to a fast modern frontend your team can grow.",
    audience: [
      { title: "Multi-channel brands", text: "The same content on web and app." },
      { title: "Product teams", text: "Wanting freedom in how the site is built." },
      { title: "Content teams", text: "Needing a clean, simple editor." },
    ],
    process: [
      { title: "Content model", text: "Content types and fields designed." },
      { title: "CMS setup", text: "Strapi or Sanity configured with roles." },
      { title: "Frontend", text: "Website or app connected through the API." },
      { title: "Previews", text: "Editors see changes before they publish." },
    ],
    tech: [
      { name: "Strapi", use: "Self-hosted, open-source CMS." },
      { name: "Sanity", use: "Hosted CMS with real-time editing." },
      { name: "Next.js", use: "Fast frontends powered by the CMS." },
      { name: "Cloudflare", use: "Global delivery and caching." },
    ],
    faqs: [
      { q: "What does headless mean?", a: "The CMS stores content and sends it through an API, while the website or app decides how to show it." },
      { q: "Is it harder to edit than WordPress?", a: "No. Editors get a clean interface with live previews." },
      { q: "Can we move from WordPress?", a: "Yes. We migrate posts, pages and media into the new CMS." },
    ],
  },
  "Speed & Technical SEO": {
    overview:
      "Speed and structure decide whether visitors stay and whether search engines understand your site. We improve Core Web Vitals, set up caching and a CDN, add schema markup and fix the technical issues that hold rankings back.",
    audience: [
      { title: "Slow websites", text: "Pages that take too long to load." },
      { title: "Marketing teams", text: "Organic traffic that has stalled." },
      { title: "Online stores", text: "Product pages that need rich results." },
    ],
    process: [
      { title: "Audit", text: "Speed, crawl and indexing issues listed." },
      { title: "Speed fixes", text: "Images, scripts and caching improved." },
      { title: "Technical SEO", text: "Schema, sitemaps and redirects fixed." },
      { title: "Report", text: "Before-and-after results shared." },
    ],
    tech: [
      { name: "Cloudflare", use: "CDN, caching and image optimisation." },
      { name: "Lighthouse & PageSpeed", use: "Measuring Core Web Vitals." },
      { name: "Schema.org", use: "Structured data for rich results." },
      { name: "Google Search Console", use: "Indexing and search performance." },
    ],
    faqs: [
      { q: "Do you guarantee rankings?", a: "No one can honestly guarantee rankings. We fix what holds your site back and measure the change." },
      { q: "Does speed affect SEO?", a: "Yes. Core Web Vitals are part of Google's ranking signals and affect conversions too." },
      { q: "Will changes break our site?", a: "We test on a staging copy before anything goes live." },
    ],
  },

  "Brand Identity & Guidelines": {
    overview:
      "A strong brand looks and sounds the same wherever people meet it. We design logos, color palettes and typography, and bring them together in clear guidelines and ready-to-use files, so every page, post and print piece feels like one company.",
    audience: [
      { title: "New businesses", text: "Starting with a clear identity." },
      { title: "Growing companies", text: "A brand that no longer fits." },
      { title: "Teams producing content", text: "Needing rules everyone can follow." },
    ],
    process: [
      { title: "Discovery", text: "Your audience, values and competitors." },
      { title: "Concepts", text: "Logo and style directions to choose from." },
      { title: "Refinement", text: "The chosen direction developed in detail." },
      { title: "Guidelines", text: "A brand book and complete asset kit." },
    ],
    tech: [
      { name: "Adobe Illustrator", use: "Logos and vector artwork." },
      { name: "Figma", use: "Brand systems and shared libraries." },
      { name: "Adobe Photoshop", use: "Imagery and mockups." },
    ],
    faqs: [
      { q: "What is included in brand guidelines?", a: "Logo use, colors, typography, imagery style, tone of voice and examples." },
      { q: "How many logo concepts do we get?", a: "We present a small number of distinct directions and refine the one you choose." },
      { q: "Which file formats will we receive?", a: "Vector and image files for web, social and print, in light and dark versions." },
    ],
  },
  "UI/UX & Product Mockups": {
    overview:
      "Good products are designed before they are built. We map user flows, agree wireframes and create polished mockups and clickable prototypes in Figma, so your team and users can test the experience before a line of code is written.",
    audience: [
      { title: "Startups", text: "Designing an MVP before development." },
      { title: "Product teams", text: "Redesigning confusing screens." },
      { title: "Founders raising funds", text: "Prototypes to show investors." },
    ],
    process: [
      { title: "Research", text: "Users, goals and current pain points." },
      { title: "Flows and wireframes", text: "Structure agreed before visuals." },
      { title: "Visual design", text: "High-fidelity screens and components." },
      { title: "Prototype and handoff", text: "Clickable prototype and developer specs." },
    ],
    tech: [
      { name: "Figma", use: "Design, prototyping and handoff." },
      { name: "Design systems", use: "Reusable components for consistency." },
      { name: "FigJam", use: "Flows and workshops." },
    ],
    faqs: [
      { q: "Do you design for web and mobile?", a: "Yes. Websites, mobile apps and dashboards." },
      { q: "Can developers build from your files?", a: "Yes. Figma files include components, spacing and specs for developers." },
      { q: "Can you work with our existing brand?", a: "Yes. We design within your guidelines or help extend them." },
    ],
  },
  "Ad Creatives & Carousels": {
    overview:
      "In a busy feed, the creative decides whether an ad is seen. We design ad graphics and carousels for each platform and placement, consistent with your brand and built around one clear message, so campaigns stand out and stay recognisable.",
    audience: [
      { title: "Paid social teams", text: "Needing fresh creatives often." },
      { title: "E-commerce brands", text: "Product ads and offers." },
      { title: "Product launches", text: "A matching set of launch assets." },
    ],
    process: [
      { title: "Brief", text: "Offer, audience and platforms agreed." },
      { title: "Concepts", text: "A few creative angles to test." },
      { title: "Production", text: "Every size for feeds, stories and reels." },
      { title: "Iterate", text: "New versions based on ad results." },
    ],
    tech: [
      { name: "Adobe Photoshop", use: "Image-based creatives." },
      { name: "Adobe Illustrator", use: "Graphic and vector assets." },
      { name: "After Effects", use: "Motion and animated ads." },
      { name: "Canva", use: "Editable templates for your team." },
    ],
    faqs: [
      { q: "Do you create animated ads?", a: "Yes. Short motion graphics and animated carousels." },
      { q: "Which platforms do you design for?", a: "Meta, TikTok, LinkedIn, Pinterest and Google display." },
      { q: "Can our team edit the designs?", a: "Yes. We can provide editable Canva or Figma templates." },
    ],
  },
  "Print & Pitch Materials": {
    overview:
      "First impressions often happen on paper or a slide. We design company profiles, pitch decks, brochures and business cards that tell your story clearly and match your brand, delivered as print-ready and presentation-ready files.",
    audience: [
      { title: "Sales teams", text: "Profiles and decks for client meetings." },
      { title: "Founders", text: "Pitch decks for investors." },
      { title: "Events and exhibitions", text: "Brochures, flyers and banners." },
    ],
    process: [
      { title: "Story", text: "Key messages and structure agreed." },
      { title: "Layout", text: "Pages and slides designed on brand." },
      { title: "Review", text: "Rounds of feedback and edits." },
      { title: "Delivery", text: "Print-ready PDFs and editable files." },
    ],
    tech: [
      { name: "Adobe InDesign & Illustrator", use: "Print layouts." },
      { name: "Figma", use: "Pitch decks and presentations." },
      { name: "Canva", use: "Editable versions for your team." },
    ],
    faqs: [
      { q: "Can you write the content too?", a: "We can shape and edit the copy from your notes." },
      { q: "Do you handle printing?", a: "We deliver print-ready files with bleed and correct color, and can advise on printers." },
      { q: "Will we get editable files?", a: "Yes. Editable decks in PowerPoint, Google Slides, Figma or Canva." },
    ],
  },
};
