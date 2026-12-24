import type { SubServiceDetails } from "./types";

/* DevOps Consulting and Social Media Marketing */
export const devopsSocial: Record<string, SubServiceDetails> = {
  "Cloud Setup & Migration": {
    overview:
      "A well-planned cloud setup is secure, documented and sized for your traffic. We set up networks, servers and storage on AWS or DigitalOcean, and move existing systems between hosts in planned steps with a way back at each stage.",
    audience: [
      { title: "New products", text: "Setting up hosting the right way from day one." },
      { title: "Teams on shared hosting", text: "Outgrowing their current server." },
      { title: "Companies changing provider", text: "Moving with minimal downtime." },
    ],
    process: [
      { title: "Assessment", text: "Current setup, traffic and costs reviewed." },
      { title: "Architecture", text: "Networks, compute and storage designed." },
      { title: "Migration plan", text: "Steps, timing and rollback agreed." },
      { title: "Move and verify", text: "Systems moved, tested and documented." },
    ],
    tech: [
      { name: "AWS", use: "Scalable cloud services." },
      { name: "DigitalOcean", use: "Simple, cost-effective hosting." },
      { name: "Terraform", use: "Infrastructure defined as code." },
      { name: "Nginx & Linux", use: "Reliable web servers." },
    ],
    faqs: [
      { q: "AWS or DigitalOcean?", a: "AWS suits complex or fast-growing products. DigitalOcean suits simpler setups on a tighter budget." },
      { q: "Will there be downtime?", a: "We plan migrations to keep downtime minimal, often to a few minutes or none." },
      { q: "Can you reduce our cloud bill?", a: "Often, by right-sizing servers and removing unused resources." },
    ],
  },
  "CI/CD Pipelines": {
    overview:
      "Releases should be routine, not risky. We set up pipelines that build, test and deploy every change the same way, with staging environments and quick rollbacks, so your team ships more often with fewer surprises.",
    audience: [
      { title: "Development teams", text: "Deploying by hand today." },
      { title: "Growing products", text: "Releasing often without breaking things." },
      { title: "Agencies", text: "Managing many client projects." },
    ],
    process: [
      { title: "Current release review", text: "How code reaches production today." },
      { title: "Pipeline design", text: "Build, test and deploy stages." },
      { title: "Environments", text: "Staging and production set up." },
      { title: "Rollback", text: "Fast return to the last good release." },
    ],
    tech: [
      { name: "GitHub Actions", use: "Automated build and deploy workflows." },
      { name: "Docker", use: "The same build everywhere." },
      { name: "Automated tests", use: "Problems caught before release." },
      { name: "AWS / DigitalOcean", use: "Deployment targets." },
    ],
    faqs: [
      { q: "Do we need tests first?", a: "Pipelines help even without tests, and we can add key tests as part of the work." },
      { q: "Can we approve releases manually?", a: "Yes. Production deploys can require an approval step." },
      { q: "Which Git platforms do you support?", a: "GitHub, GitLab and Bitbucket." },
    ],
  },
  "Containers & Orchestration": {
    overview:
      "Containers make every environment the same, from a developer's laptop to production. We package applications with Docker, run them with Kubernetes where it makes sense and keep the setup in code, so scaling and recovery are automatic.",
    audience: [
      { title: "Teams with several services", text: "APIs, workers and frontends." },
      { title: "Products with uneven traffic", text: "Needing to scale up and down." },
      { title: "Teams fighting environment bugs", text: "Code that works in one place only." },
    ],
    process: [
      { title: "Containerise", text: "Each service packaged with Docker." },
      { title: "Orchestrate", text: "Kubernetes or a simpler option, as needed." },
      { title: "Configure", text: "Secrets, scaling and health checks." },
      { title: "Document", text: "Runbooks your team can follow." },
    ],
    tech: [
      { name: "Docker", use: "Portable, repeatable containers." },
      { name: "Kubernetes", use: "Scaling, restarts and rolling updates." },
      { name: "Terraform", use: "Clusters defined as code." },
      { name: "Nginx", use: "Routing and load balancing." },
    ],
    faqs: [
      { q: "Do we need Kubernetes?", a: "Not always. Smaller products often run well on simpler container hosting. We recommend what fits." },
      { q: "Will developers need to learn Docker?", a: "A little. We set up simple commands and documentation." },
      { q: "Can staging match production?", a: "Yes. Both use the same containers and configuration." },
    ],
  },
  "Monitoring, Backups & Security": {
    overview:
      "Problems should reach your team before they reach your customers. We set up monitoring and alerts, scheduled and tested backups, SSL, least-privilege access and a disaster recovery plan, so your systems stay up and your data stays safe.",
    audience: [
      { title: "Live products", text: "Where downtime costs money and trust." },
      { title: "Teams without DevOps staff", text: "Needing a reliable baseline." },
      { title: "Companies with sensitive data", text: "Requiring strong access control." },
    ],
    process: [
      { title: "Risk review", text: "Single points of failure and gaps listed." },
      { title: "Monitoring", text: "Uptime, errors and resources tracked." },
      { title: "Backups", text: "Scheduled backups with tested restores." },
      { title: "Hardening", text: "SSL, IAM and access rules tightened." },
    ],
    tech: [
      { name: "Uptime & error monitoring", use: "Alerts when something breaks." },
      { name: "AWS IAM", use: "Least-privilege access." },
      { name: "Let's Encrypt / SSL", use: "Encrypted traffic." },
      { name: "Automated backups", use: "Recovery points you can trust." },
    ],
    faqs: [
      { q: "How do we know backups work?", a: "We test restores on a schedule, not just the backups." },
      { q: "Who gets the alerts?", a: "Your chosen people, by email, Slack or SMS." },
      { q: "Can you help with ISO 27001 or SOC 2?", a: "We can put the technical controls in place and prepare documentation for an audit." },
    ],
  },

  "Content Strategy & Calendars": {
    overview:
      "Consistent posting starts with a plan. We define goals, audiences and content themes, then turn them into a calendar with platform-specific hooks and formats, so every post has a purpose and your channels never go quiet.",
    audience: [
      { title: "Brands starting on social", text: "Needing a clear direction." },
      { title: "Busy teams", text: "Posting irregularly today." },
      { title: "Businesses on several platforms", text: "Adapting content for each one." },
    ],
    process: [
      { title: "Audit", text: "Current channels, competitors and audience." },
      { title: "Strategy", text: "Goals, pillars and tone of voice." },
      { title: "Calendar", text: "Posts planned by date and platform." },
      { title: "Review", text: "Monthly results and next month's plan." },
    ],
    tech: [
      { name: "Buffer / Metricool", use: "Scheduling and planning." },
      { name: "GA4", use: "Traffic from social to your site." },
      { name: "Native platform insights", use: "Reach and engagement data." },
      { name: "Canva", use: "Templates for regular posts." },
    ],
    faqs: [
      { q: "Which platforms should we be on?", a: "Where your audience spends time. We recommend a focused set rather than every network." },
      { q: "How often should we post?", a: "It depends on the platform and your capacity. Consistency matters more than volume." },
      { q: "Do you write the captions?", a: "Yes. Captions, hooks and hashtags are part of the calendar." },
    ],
  },
  "Paid Social & Ad Campaigns": {
    overview:
      "Paid social works when the right people see the right message. We plan targeting, test creatives and copy, retarget people who already know you and scale what performs, with clear reports on spend and return.",
    audience: [
      { title: "E-commerce brands", text: "Driving sales from social ads." },
      { title: "Lead-based businesses", text: "Collecting enquiries and bookings." },
      { title: "B2B companies", text: "Reaching decision makers on LinkedIn." },
    ],
    process: [
      { title: "Setup", text: "Pixels, conversions and audiences ready." },
      { title: "Launch", text: "Campaigns with several creative tests." },
      { title: "Optimise", text: "Budget moved to what performs." },
      { title: "Report", text: "Spend, results and next steps." },
    ],
    tech: [
      { name: "Meta Ads Manager", use: "Facebook and Instagram campaigns." },
      { name: "TikTok & Pinterest Ads", use: "Reach on visual platforms." },
      { name: "LinkedIn Campaign Manager", use: "B2B targeting." },
      { name: "GA4", use: "Conversion and revenue tracking." },
    ],
    faqs: [
      { q: "What budget do we need?", a: "Enough to test properly on your chosen platforms. We suggest a starting budget after the audit." },
      { q: "How soon will we see results?", a: "Early data comes within days. Steady performance usually follows after a few rounds of testing." },
      { q: "Who owns the ad accounts?", a: "You do. We work inside your accounts so you keep all data." },
    ],
  },
  "Short-Form Video & Reels": {
    overview:
      "Short video is where attention is. We script hooks, edit with pace, add captions that work with the sound off and keep a steady flow of reels and short-form videos that people watch to the end.",
    audience: [
      { title: "Brands growing on Instagram and TikTok", text: "Needing regular video." },
      { title: "Founders and experts", text: "Building a personal brand." },
      { title: "Product companies", text: "Showing products in action." },
    ],
    process: [
      { title: "Ideas and scripts", text: "Hooks and outlines for each video." },
      { title: "Filming guidance", text: "Simple shot lists, or your existing footage." },
      { title: "Editing", text: "Cuts, captions, music and branding." },
      { title: "Publish and learn", text: "Watch time reviewed to improve the next batch." },
    ],
    tech: [
      { name: "CapCut", use: "Fast, trend-ready edits." },
      { name: "Premiere Pro", use: "Polished, branded videos." },
      { name: "After Effects", use: "Motion graphics and titles." },
      { name: "Auto captions", use: "Readable subtitles." },
    ],
    faqs: [
      { q: "Do we need to film ourselves?", a: "You can, with our shot lists, or we can edit from your existing footage." },
      { q: "How many videos per month?", a: "Agreed in the plan based on your goals and budget." },
      { q: "Can one video work on every platform?", a: "Yes, with small edits for length, captions and format." },
    ],
  },
  "Community & Account Management": {
    overview:
      "An active, responsive account builds trust. We reply to comments and DMs, optimise profiles and highlights, encourage conversation and send a monthly report, so your audience feels heard and you can see how the account is growing.",
    audience: [
      { title: "Busy business owners", text: "No time to manage social daily." },
      { title: "Customer-facing brands", text: "Many comments and messages." },
      { title: "Growing communities", text: "Needing steady engagement." },
    ],
    process: [
      { title: "Profile setup", text: "Bios, links and highlights optimised." },
      { title: "Response guide", text: "Tone, FAQs and escalation rules agreed." },
      { title: "Daily management", text: "Comments and DMs answered." },
      { title: "Monthly report", text: "Growth, engagement and insights." },
    ],
    tech: [
      { name: "Meta Business Suite", use: "Inbox for Facebook and Instagram." },
      { name: "Buffer / Metricool", use: "Engagement and reporting." },
      { name: "GA4", use: "Traffic and conversions from social." },
    ],
    faqs: [
      { q: "How fast do you reply?", a: "Within agreed working hours, with urgent issues passed to your team." },
      { q: "Do you handle negative comments?", a: "Yes, calmly and following the escalation rules we agree with you." },
      { q: "What is in the monthly report?", a: "Followers, reach, engagement, top posts and recommendations." },
    ],
  },
};
