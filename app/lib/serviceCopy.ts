import type { Point } from "./servicePages";

/*
  Section headings and working steps written for one service. A service that is
  not listed here gets the shared headings and steps from app/services/[slug]/page.tsx.
*/

export type ServiceCopy = {
  overview: string;
  challenges: string;
  offer: string;
  process: { heading: string; text: string; items: Point[] };
};

export const serviceCopy: Record<string, ServiceCopy> = {
  "web-development": {
    overview: "A website that does a job, not just a homepage",
    challenges: "Why good businesses lose visitors",
    offer: "What we can build for you",
    process: {
      heading: "From sitemap to launch",
      text: "You see the site take shape at every stage, and nothing is coded before you approve the design.",
      items: [
        { title: "Sitemap & Content", text: "We agree on the pages, what each one has to do and the words it needs." },
        { title: "Page Design", text: "You review clickable designs for desktop and phone before any code is written." },
        { title: "Build & Test", text: "Pages go up on a private link where you can follow progress and leave comments." },
        { title: "Launch & Care", text: "We handle the domain, redirects and tracking, then keep the site updated." },
      ],
    },
  },
  "mobile-app-development": {
    overview: "An app people keep on their phone",
    challenges: "What makes apps hard to get right",
    offer: "New apps, and better versions of old ones",
    process: {
      heading: "From first sketch to the app stores",
      text: "You can hold a working version early, on your own phone, and watch it improve with every build.",
      items: [
        { title: "Map the Flows", text: "We list what users need to do and the shortest path through each task." },
        { title: "Prototype", text: "A clickable version on your phone, tested before development starts." },
        { title: "Build & Beta", text: "Regular test builds through TestFlight and Google Play testing." },
        { title: "Store Release", text: "We prepare the listings, submit both apps and handle review feedback." },
      ],
    },
  },
  "saas-development": {
    overview: "Software your customers subscribe to, run without extra work",
    challenges: "Where SaaS products get stuck",
    offer: "The layers under your product",
    process: {
      heading: "A focused MVP, then steady releases",
      text: "We launch the smallest version customers will pay for, then let real use decide what comes next.",
      items: [
        { title: "Define the MVP", text: "We choose the one problem to solve first and leave the rest for later releases." },
        { title: "Set the Foundation", text: "Accounts, roles, billing and data isolation are in place before features pile up." },
        { title: "Open the Beta", text: "First customers use the product while we fix what slows them down." },
        { title: "Release & Improve", text: "Usage data and customer requests shape a regular release schedule." },
      ],
    },
  },
  "crm-solutions": {
    overview: "A CRM shaped like your sales process",
    challenges: "Where deals get lost",
    offer: "Build the parts you need",
    process: {
      heading: "Your process first, software second",
      text: "We sit with the people who sell before we design a single screen, so the CRM fits how they already work.",
      items: [
        { title: "Follow a Deal", text: "We trace real enquiries from first message to signed contract with your team." },
        { title: "Design the Pipeline", text: "Stages, fields, owners and reminders are agreed on before building." },
        { title: "Move Your Data", text: "Contacts and deals come over from spreadsheets or your current CRM, cleaned up." },
        { title: "Train the Team", text: "Short sessions for sales and support, then changes based on daily use." },
      ],
    },
  },
  "erp-systems": {
    overview: "One set of records for the whole business",
    challenges: "What disconnected tools cost you",
    offer: "Start with one module, add the rest later",
    process: {
      heading: "Rolled out one department at a time",
      text: "Daily work carries on while each module goes live, so there is never one risky switch-over day.",
      items: [
        { title: "Audit Operations", text: "We document how orders, stock, staff and money move today." },
        { title: "Plan the Modules", text: "The most painful area goes first, with a clear order for the rest." },
        { title: "Run in Parallel", text: "The new module runs beside the old way until the records match." },
        { title: "Extend", text: "The next department joins the same system, using the same data." },
      ],
    },
  },
  "ai-machine-learning": {
    overview: "AI that works inside the systems you already run",
    challenges: "Work your team should not be repeating",
    offer: "Where AI and automation fit in",
    process: {
      heading: "Start small, prove it, then expand",
      text: "One useful task first, measured against how it is done today, before AI goes anywhere else.",
      items: [
        { title: "Pick One Task", text: "We look for repeated work with clear right and wrong answers." },
        { title: "Connect the Data", text: "Your documents and tools are linked with access rules kept in place." },
        { title: "Test the Answers", text: "Your team checks results on real questions before customers see them." },
        { title: "Monitor & Expand", text: "We review logs, improve weak answers and move on to the next task." },
      ],
    },
  },
  "cms-development": {
    overview: "Publish without waiting for anyone",
    challenges: "Why updating a website feels hard",
    offer: "The right CMS for how you publish",
    process: {
      heading: "Set up around your editors",
      text: "The people who will update the site are involved from the start, so the editor makes sense to them.",
      items: [
        { title: "List the Content", text: "Pages, posts, products and who is responsible for each one." },
        { title: "Design the Blocks", text: "Reusable sections that look right whatever your team puts in them." },
        { title: "Build & Migrate", text: "Existing pages move across with their addresses and search rankings in mind." },
        { title: "Hand Over", text: "Your editors get training and a short guide written for your own site." },
      ],
    },
  },
  "graphic-design": {
    overview: "One visual system, used everywhere",
    challenges: "When a brand stops looking like itself",
    offer: "Identity, interface and campaign design",
    process: {
      heading: "From rough ideas to final files",
      text: "You choose a direction early, then we refine it until it works at every size and on every surface.",
      items: [
        { title: "Brief & Research", text: "Your audience, competitors and the places your brand has to appear." },
        { title: "Directions", text: "Distinct routes shown in real use, not only as a logo on a white page." },
        { title: "Refine", text: "The chosen direction is developed across color, type and layouts." },
        { title: "Deliver", text: "Organised source files, exports and guidelines your team can use." },
      ],
    },
  },
  "devops-consulting": {
    overview: "Release often, without the late nights",
    challenges: "Where infrastructure lets teams down",
    offer: "The parts of a setup you can trust",
    process: {
      heading: "Your setup, made repeatable",
      text: "We start with what you already run and improve it in steps, so your product stays online while the setup changes.",
      items: [
        { title: "Review the Setup", text: "We look at your hosting, releases and backups and list what to fix first." },
        { title: "Write It as Code", text: "Servers and settings move into Terraform, so any environment can be rebuilt." },
        { title: "Automate Releases", text: "A pipeline tests, builds and deploys every change the same way." },
        { title: "Watch & Improve", text: "Monitoring and alerts go live, backups are tested and costs are reviewed." },
      ],
    },
  },
  "social-media-marketing": {
    overview: "Every post has a reason to be there",
    challenges: "Why channels stop growing",
    offer: "One team for content, ads and community",
    process: {
      heading: "A monthly rhythm you can rely on",
      text: "The same clear cycle every month, with your approval before anything goes live.",
      items: [
        { title: "Set the Goals", text: "What each channel is for, who it speaks to and how we measure it." },
        { title: "Plan the Month", text: "Topics, formats and dates in one calendar for you to approve." },
        { title: "Create & Publish", text: "We design, film, edit, write and post, then reply to your audience." },
        { title: "Report & Adjust", text: "A monthly review shows what worked and what we change next." },
      ],
    },
  },
};
