import type { SubServiceDetails } from "./types";

/* SaaS Development, CRM Solutions and ERP Systems */
export const saasCrmErp: Record<string, SubServiceDetails> = {
  "Multi-Tenant SaaS Architecture": {
    overview:
      "A SaaS product should run every customer on one platform while keeping each customer's data private. We design multi-tenant architecture with isolated workspaces, self-serve onboarding and shared releases, so adding a customer never means adding a server.",
    audience: [
      { title: "SaaS founders", text: "Turning an idea or MVP into a product for many customers." },
      { title: "Software agencies", text: "Moving from one install per client to one platform." },
      { title: "Enterprises", text: "Building internal platforms used by many teams." },
    ],
    process: [
      { title: "Tenancy model", text: "Shared or separate databases chosen for your needs." },
      { title: "Core platform", text: "Workspaces, users and settings built first." },
      { title: "Onboarding flow", text: "Sign-up to first value without manual setup." },
      { title: "Scale and observe", text: "Monitoring and limits per tenant." },
    ],
    tech: [
      { name: "Next.js", use: "The customer-facing app and marketing site." },
      { name: "NestJS & Node.js", use: "Structured, testable backend services." },
      { name: "PostgreSQL", use: "Tenant data with row-level security." },
      { name: "Redis", use: "Caching and background jobs." },
      { name: "AWS", use: "Hosting that scales with demand." },
    ],
    faqs: [
      { q: "Shared or separate databases?", a: "Shared databases suit most products. Separate ones suit customers with strict compliance needs. We help you choose." },
      { q: "Can tenants have their own branding?", a: "Yes. Logos, colors and custom domains can be set per workspace." },
      { q: "Can you convert our single-client app?", a: "Yes. We plan the move to multi-tenancy in stages so existing clients are not disrupted." },
    ],
  },
  "Subscription & Usage Billing": {
    overview:
      "Billing should run in the background, not take up your team's month. We build plans, free trials, recurring payments, invoices and usage metering into your product, with clear handling of upgrades, downgrades and failed cards.",
    audience: [
      { title: "SaaS products", text: "Charging monthly or yearly subscriptions." },
      { title: "Usage-based services", text: "Charging by seats, credits or API calls." },
      { title: "Membership businesses", text: "Recurring access to content or services." },
    ],
    process: [
      { title: "Pricing model", text: "Plans, trials and limits translated into rules." },
      { title: "Billing integration", text: "Stripe Billing connected to your product." },
      { title: "Customer portal", text: "Customers manage plans, cards and invoices themselves." },
      { title: "Revenue reporting", text: "MRR, churn and failed payments visible to your team." },
    ],
    tech: [
      { name: "Stripe Billing", use: "Subscriptions, invoices and tax." },
      { name: "Webhooks", use: "Account access updated as payments change." },
      { name: "PostgreSQL", use: "Usage records and plan limits." },
      { name: "Node.js", use: "Metering and billing logic." },
    ],
    faqs: [
      { q: "Can we change pricing later?", a: "Yes. Plans live in configuration, so new prices can be added without rebuilding." },
      { q: "What happens when a card fails?", a: "Automatic retries and reminder emails, with access limited only after a grace period you choose." },
      { q: "Do you handle sales tax and VAT?", a: "Stripe Tax can calculate and collect tax for most regions." },
    ],
  },
  "Auth, RBAC & SSO": {
    overview:
      "Access control is where security and usability meet. We build sign-in, roles and permissions, team invites and single sign-on so the right people see the right data, and larger customers can log in with their own identity provider.",
    audience: [
      { title: "B2B SaaS", text: "Teams with admins, members and guests." },
      { title: "Enterprise sales", text: "Customers who require SSO before they buy." },
      { title: "Internal platforms", text: "Tools where access must follow job roles." },
    ],
    process: [
      { title: "Access model", text: "Roles and permissions mapped to real jobs." },
      { title: "Sign-in", text: "Email, social and two-factor login set up." },
      { title: "Team management", text: "Invites, removals and role changes." },
      { title: "SSO and audit", text: "SAML or OIDC login and an access log." },
    ],
    tech: [
      { name: "Auth.js / Clerk / Auth0", use: "Secure, proven authentication." },
      { name: "SAML & OIDC", use: "Single sign-on with Google, Microsoft and Okta." },
      { name: "JWT & sessions", use: "Secure sessions across web and mobile." },
      { name: "PostgreSQL", use: "Roles, permissions and audit logs." },
    ],
    faqs: [
      { q: "Can we define our own roles?", a: "Yes. Roles and permissions can be fixed or fully custom per workspace." },
      { q: "Which SSO providers do you support?", a: "Any SAML or OIDC provider, including Google Workspace, Microsoft Entra ID and Okta." },
      { q: "Is two-factor authentication included?", a: "Yes. Authenticator apps and email codes are supported." },
    ],
  },
  "Analytics & Admin Portals": {
    overview:
      "You cannot improve what you cannot see. We build admin portals that let your team manage customers, plans and accounts, and usage dashboards that show how the product is really used, with controls customers can use themselves.",
    audience: [
      { title: "SaaS operators", text: "Managing customers and accounts every day." },
      { title: "Support teams", text: "Resolving requests without a developer." },
      { title: "Founders and managers", text: "Watching activity, growth and churn." },
    ],
    process: [
      { title: "Key questions", text: "The numbers and actions your team needs most." },
      { title: "Event tracking", text: "Product usage captured accurately." },
      { title: "Dashboards", text: "Clear charts and tables with filters." },
      { title: "Admin tools", text: "Safe actions with permissions and logs." },
    ],
    tech: [
      { name: "Next.js", use: "Fast admin and dashboard interfaces." },
      { name: "Python", use: "Data processing and reports." },
      { name: "PostgreSQL", use: "Reporting queries and exports." },
      { name: "Charting libraries", use: "Readable, interactive charts." },
    ],
    faqs: [
      { q: "Can customers see their own analytics?", a: "Yes. We can add dashboards inside the product, limited to each customer's data." },
      { q: "Can data be exported?", a: "Yes. CSV and Excel exports, or scheduled reports by email." },
      { q: "Will admin actions be logged?", a: "Yes. Every sensitive action is recorded with who did it and when." },
    ],
  },

  "Custom Sales Pipelines": {
    overview:
      "Every sales team sells differently. We build pipelines with your own deal stages, quotas and forecasting, so reps know what to do next and managers can see where every deal stands and what is likely to close.",
    audience: [
      { title: "B2B sales teams", text: "Long sales cycles with several stages." },
      { title: "Agencies and consultancies", text: "Proposals and project deals." },
      { title: "Sales managers", text: "Needing reliable forecasts and team targets." },
    ],
    process: [
      { title: "Sales process review", text: "Your stages, rules and handovers mapped." },
      { title: "Pipeline setup", text: "Stages, fields and required steps built." },
      { title: "Targets and forecasts", text: "Quotas and expected revenue by period." },
      { title: "Training", text: "Your team onboarded and data migrated." },
    ],
    tech: [
      { name: "React", use: "Drag-and-drop deal boards." },
      { name: "Node.js / Laravel", use: "Pipeline rules and automation." },
      { name: "PostgreSQL", use: "Deals, contacts and history." },
      { name: "HubSpot / Zoho APIs", use: "Extending a CRM you already use." },
    ],
    faqs: [
      { q: "Should we extend HubSpot or build our own?", a: "If HubSpot or Zoho fits most of your needs, we extend it. If it does not, a custom CRM avoids paying for features you work around." },
      { q: "Can you import our existing deals?", a: "Yes. We migrate deals, contacts and notes from spreadsheets or another CRM." },
      { q: "Does it work on mobile?", a: "Yes. The CRM is responsive and can have a companion app if needed." },
    ],
  },
  "Lead Capture & Routing": {
    overview:
      "Leads go cold fast. We capture enquiries from your website, ads and chat in one place, route each lead to the right person with clear rules, and alert the team when a lead waits too long, so no opportunity is missed.",
    audience: [
      { title: "High-enquiry businesses", text: "Many leads a day across channels." },
      { title: "Multi-branch companies", text: "Leads routed by location or region." },
      { title: "Marketing teams", text: "Tracking which campaigns bring real leads." },
    ],
    process: [
      { title: "Lead sources", text: "Every channel that brings enquiries listed." },
      { title: "Capture", text: "Forms and integrations feed one lead inbox." },
      { title: "Routing rules", text: "Assignment by region, product or workload." },
      { title: "Alerts and reports", text: "Response time alerts and source reports." },
    ],
    tech: [
      { name: "Web forms & APIs", use: "Leads from your site and landing pages." },
      { name: "Meta & Google lead ads", use: "Ad leads synced automatically." },
      { name: "Webhooks", use: "Real-time capture from other tools." },
      { name: "Node.js", use: "Routing rules and SLA timers." },
    ],
    faqs: [
      { q: "Can WhatsApp enquiries be captured?", a: "Yes, through the WhatsApp Business API." },
      { q: "Can routing be round-robin?", a: "Yes. Round-robin, by territory, by skill or a mix of rules." },
      { q: "Will duplicates be merged?", a: "Yes. Leads are matched by email or phone to avoid duplicates." },
    ],
  },
  "Automated Follow-Ups": {
    overview:
      "Most deals need several touches. We build follow-up sequences over email, SMS and WhatsApp that send the right message at the right time and stop as soon as a customer replies, so your team spends time on conversations, not reminders.",
    audience: [
      { title: "Sales teams", text: "Nurturing leads that are not ready yet." },
      { title: "Service businesses", text: "Quotes, reminders and rebooking." },
      { title: "E-commerce", text: "Abandoned carts and post-purchase messages." },
    ],
    process: [
      { title: "Journey mapping", text: "Triggers and messages for each stage." },
      { title: "Templates", text: "On-brand messages with personal details." },
      { title: "Automation", text: "Sequences with delays, conditions and stop rules." },
      { title: "Measure", text: "Open, reply and conversion rates tracked." },
    ],
    tech: [
      { name: "Email APIs", use: "Reliable sending and tracking." },
      { name: "SMS gateways", use: "Text reminders and alerts." },
      { name: "WhatsApp Business API", use: "Approved WhatsApp templates." },
      { name: "Background jobs", use: "Scheduled, reliable delivery." },
    ],
    faqs: [
      { q: "Will messages look automated?", a: "Messages use the customer's details and context, and stop the moment they reply." },
      { q: "Can we use WhatsApp?", a: "Yes, through the official WhatsApp Business API with approved templates." },
      { q: "Can sales reps pause a sequence?", a: "Yes. Reps can pause, skip or end a sequence for any contact." },
    ],
  },
  "Support Ticketing & History": {
    overview:
      "Good support starts with context. We build ticketing with a unified customer timeline, so agents see past orders, calls and messages in one view, tickets reach the right person and managers can track response times.",
    audience: [
      { title: "Customer support teams", text: "Handling requests from many channels." },
      { title: "After-sales and service", text: "Repairs, returns and warranty claims." },
      { title: "Account managers", text: "Keeping a full history of each client." },
    ],
    process: [
      { title: "Channels", text: "Email, web form and chat requests collected." },
      { title: "Ticket flow", text: "Statuses, priorities and assignment rules." },
      { title: "Customer timeline", text: "Tickets joined with deals, orders and calls." },
      { title: "Reports", text: "Volumes, response times and resolution rates." },
    ],
    tech: [
      { name: "React", use: "Fast agent workspace." },
      { name: "Node.js / Laravel", use: "Ticket rules and notifications." },
      { name: "MongoDB / PostgreSQL", use: "Conversation and ticket history." },
      { name: "Email parsing", use: "Emails turned into tickets automatically." },
    ],
    faqs: [
      { q: "Can customers track their tickets?", a: "Yes. A customer portal can show ticket status and replies." },
      { q: "Can tickets come from email?", a: "Yes. Emails to your support address become tickets automatically." },
      { q: "Can we set response time targets?", a: "Yes. SLA targets per priority with alerts before they are missed." },
    ],
  },

  "Inventory & Warehouse Control": {
    overview:
      "Accurate stock is the base of every operation. We build inventory systems that track SKUs, variants and quantities across locations, record every transfer and warn you before you run out, so figures on screen match the shelf.",
    audience: [
      { title: "Retail and wholesale", text: "Stock across shops and warehouses." },
      { title: "Parts distributors", text: "Large catalogs with many variants." },
      { title: "Manufacturers", text: "Raw materials and finished goods." },
    ],
    process: [
      { title: "Stock audit", text: "Products, units and locations organised." },
      { title: "Core system", text: "Stock levels, movements and transfers built." },
      { title: "Scanning", text: "Barcode or QR scanning for fast updates." },
      { title: "Alerts and reports", text: "Low stock alerts and valuation reports." },
    ],
    tech: [
      { name: "Python & Django / FastAPI", use: "Inventory logic and APIs." },
      { name: "PostgreSQL / MySQL", use: "Accurate stock records." },
      { name: "Barcode scanning", use: "Fast receiving and picking." },
      { name: "Docker", use: "Easy, consistent deployment." },
    ],
    faqs: [
      { q: "Can it connect to our online store?", a: "Yes. Stock can sync with WooCommerce, Shopify or a custom store." },
      { q: "Do you support batches and expiry dates?", a: "Yes. Batch, serial and expiry tracking can be included." },
      { q: "Can we import current stock?", a: "Yes. We import from spreadsheets or your old system." },
    ],
  },
  "Procurement & Supplier POs": {
    overview:
      "Purchasing touches stock, cash and suppliers. We build procurement flows for purchase orders, approvals, goods received notes and vendor ledgers, so every order is tracked from request to payment and stock updates itself.",
    audience: [
      { title: "Purchasing teams", text: "Raising and approving orders." },
      { title: "Warehouses", text: "Checking deliveries against orders." },
      { title: "Finance teams", text: "Knowing what is owed to each supplier." },
    ],
    process: [
      { title: "Approval rules", text: "Who can order and approve, and up to what value." },
      { title: "PO workflow", text: "Request, approve, send and track." },
      { title: "Receiving", text: "GRNs recorded against each order." },
      { title: "Ledgers", text: "Supplier balances and payment history." },
    ],
    tech: [
      { name: "Python & Django", use: "Procurement workflows and rules." },
      { name: ".NET", use: "Integration with existing enterprise systems." },
      { name: "PostgreSQL", use: "Orders, receipts and ledgers." },
      { name: "PDF & email", use: "POs sent to suppliers automatically." },
    ],
    faqs: [
      { q: "Can POs need several approvals?", a: "Yes. Approval chains can depend on amount, department or category." },
      { q: "What about partial deliveries?", a: "Partial receipts are recorded and the remaining quantity stays open." },
      { q: "Does it link to inventory?", a: "Yes. Received goods update stock levels automatically." },
    ],
  },
  "HR, Payroll & Attendance": {
    overview:
      "People operations should not live in paper registers. We build HR systems for employee records, shifts, attendance, leave and salary runs, so payroll is based on real data and staff can see their own information.",
    audience: [
      { title: "Growing companies", text: "Moving HR off spreadsheets." },
      { title: "Shift-based businesses", text: "Retail, factories and field teams." },
      { title: "HR and finance teams", text: "Running accurate monthly payroll." },
    ],
    process: [
      { title: "Policies", text: "Shifts, leave types and pay rules captured." },
      { title: "Employee records", text: "Roles, documents and reporting lines." },
      { title: "Attendance and leave", text: "Check-ins, requests and approvals." },
      { title: "Payroll", text: "Salary runs, deductions and payslips." },
    ],
    tech: [
      { name: "Python / .NET", use: "Payroll rules and calculations." },
      { name: "PostgreSQL / MySQL", use: "Employee and attendance data." },
      { name: "Mobile check-in", use: "Attendance from phones with location." },
      { name: "Biometric integrations", use: "Data from existing attendance devices." },
    ],
    faqs: [
      { q: "Can staff apply for leave from their phone?", a: "Yes. Employees can request leave and see balances on mobile." },
      { q: "Can it follow our local pay rules?", a: "Yes. Allowances, deductions and tax rules are configured for your country." },
      { q: "Is employee data secure?", a: "Yes. Access is limited by role and sensitive data is encrypted." },
    ],
  },
  "Finance & Reporting": {
    overview:
      "When finance sits in the same system as sales and stock, reports are ready when you need them. We build invoicing, tax summaries, profit and loss exports and filterable reports on top of your operational data, with no double entry.",
    audience: [
      { title: "Owners and managers", text: "Needing a clear view of the business." },
      { title: "Finance teams", text: "Closing the month faster." },
      { title: "Accountants", text: "Receiving clean exports for filing." },
    ],
    process: [
      { title: "Chart of accounts", text: "Your accounts and tax rules set up." },
      { title: "Invoicing", text: "Invoices from sales and orders." },
      { title: "Reports", text: "P&L, tax and sales reports with filters." },
      { title: "Exports", text: "Excel, PDF and accounting software exports." },
    ],
    tech: [
      { name: "Python", use: "Calculations and report generation." },
      { name: "PostgreSQL", use: "Reliable financial records." },
      { name: "Accounting APIs", use: "Sync with QuickBooks or Xero where needed." },
      { name: "PDF & Excel export", use: "Shareable reports." },
    ],
    faqs: [
      { q: "Does this replace our accounting software?", a: "It can, or it can feed clean data into the software your accountant uses." },
      { q: "Can reports be filtered?", a: "Yes. By date, branch, product, customer and more." },
      { q: "Is tax handled?", a: "Tax rates and summaries are configured for your region." },
    ],
  },
};
