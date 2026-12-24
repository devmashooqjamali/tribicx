import type { SubServiceDetails } from "./types";

/* Website Development and Application Development */
export const webApp: Record<string, SubServiceDetails> = {
  "Custom Web Applications": {
    overview:
      "When spreadsheets and off-the-shelf tools stop keeping up, a custom web application gives your team one place to work. We design and build portals, dashboards and internal tools around your real workflow, with secure access for every role and an architecture that can grow as your business does.",
    audience: [
      { title: "Growing businesses", text: "Teams that have outgrown spreadsheets and email threads." },
      { title: "Service companies", text: "Client portals for bookings, documents and updates." },
      { title: "Operations teams", text: "Internal tools that replace manual, repeated steps." },
    ],
    process: [
      { title: "Workflow mapping", text: "We sit with your team to map how work actually moves today." },
      { title: "Prototype", text: "Clickable screens you can test before any code is written." },
      { title: "Build in sprints", text: "Working features every two weeks, reviewed with you." },
      { title: "Launch and support", text: "Data migration, training and fixes after go-live." },
    ],
    tech: [
      { name: "Next.js & React", use: "Fast, server-rendered interfaces." },
      { name: "TypeScript", use: "Safer code that is easier to change later." },
      { name: "Node.js", use: "APIs and business logic." },
      { name: "PostgreSQL", use: "Reliable storage for your business data." },
      { name: "Tailwind CSS", use: "Consistent, responsive screens." },
    ],
    faqs: [
      { q: "How is a custom app different from an off-the-shelf tool?", a: "It is built around your process instead of forcing your team to adapt. You own the code and can add features whenever you need them." },
      { q: "Can it connect to the software we already use?", a: "Yes. We integrate with your CRM, accounting, email and other tools through their APIs or webhooks." },
      { q: "How much does a web application cost?", a: "It depends on scope. After a short discovery we give you a clear estimate, and a fixed price where requirements are well defined." },
    ],
  },
  "E-Commerce Stores": {
    overview:
      "An online store has one job: make it easy to find a product and pay for it. We build storefronts with clear categories, fast product pages and a short checkout, plus an admin your team can run day to day, so more visitors turn into orders.",
    audience: [
      { title: "Retail brands", text: "Selling products directly to customers online." },
      { title: "Wholesalers and B2B", text: "Catalogs with bulk orders and trade pricing." },
      { title: "Parts and spares sellers", text: "Large catalogs that need strong search and filters." },
    ],
    process: [
      { title: "Catalog planning", text: "Categories, attributes and filters shaped around how customers shop." },
      { title: "Store design", text: "Product, cart and checkout pages designed for mobile first." },
      { title: "Build and integrate", text: "Payments, shipping, tax and order emails connected." },
      { title: "Launch and optimise", text: "Speed checks, analytics and improvements after launch." },
    ],
    tech: [
      { name: "Next.js", use: "Fast storefronts that rank well in search." },
      { name: "WooCommerce / Shopify", use: "Proven store engines when they fit the brief." },
      { name: "Stripe", use: "Secure card payments and wallets." },
      { name: "Algolia / search APIs", use: "Instant product search and filters." },
      { name: "GA4", use: "Tracking of views, carts and purchases." },
    ],
    faqs: [
      { q: "Should we use Shopify, WooCommerce or a custom store?", a: "It depends on your catalog, budget and how much control you need. We recommend the simplest option that meets your requirements." },
      { q: "Can you move our existing store?", a: "Yes. We migrate products, customers and orders and set up redirects so you keep your search rankings." },
      { q: "Which payment methods can we accept?", a: "Cards, wallets such as Apple Pay and Google Pay, and local gateways, depending on your market." },
    ],
  },
  "Landing Pages & Funnels": {
    overview:
      "Paid and organic campaigns deserve a page built for one offer and one action. We design focused landing pages and short funnels that load fast, explain the offer clearly and capture leads or bookings, with tracking in place so you can see which campaigns work.",
    audience: [
      { title: "Marketing teams", text: "Running ads on Google, Meta or LinkedIn." },
      { title: "Product launches", text: "A page that explains a new offer and collects interest." },
      { title: "Service businesses", text: "Turning visitors into enquiries and booked calls." },
    ],
    process: [
      { title: "Offer and audience", text: "We agree on one goal, one audience and one message." },
      { title: "Copy and design", text: "Headline, proof and call to action laid out for mobile." },
      { title: "Build and track", text: "Forms, booking and analytics events set up." },
      { title: "Test and improve", text: "Variations tested to lift conversion over time." },
    ],
    tech: [
      { name: "Next.js", use: "Lightweight pages that load quickly." },
      { name: "Tailwind CSS", use: "Fast design iterations." },
      { name: "GA4 & Meta Pixel", use: "Conversion tracking for each campaign." },
      { name: "CRM forms", use: "Leads sent straight to your sales tools." },
    ],
    faqs: [
      { q: "Why not send ads to our homepage?", a: "A homepage speaks to everyone. A landing page matches the ad that brought the visitor, so more of them take the next step." },
      { q: "Can leads go into our CRM?", a: "Yes. Forms can send leads to HubSpot, Zoho, email or a spreadsheet as they arrive." },
      { q: "Do you run A/B tests?", a: "Yes. We can test headlines, layouts and offers once the page has enough traffic." },
    ],
  },
  "API & Payment Integrations": {
    overview:
      "Most businesses run on several tools that do not talk to each other. We connect them: payments with Stripe, events with webhooks and data syncs with your CRM, accounting and shipping systems, so information moves on its own and nothing is typed twice.",
    audience: [
      { title: "Online businesses", text: "Taking payments, subscriptions or deposits." },
      { title: "Teams with many tools", text: "Where data is copied between apps by hand." },
      { title: "Product companies", text: "Needing a clean API for partners or mobile apps." },
    ],
    process: [
      { title: "Systems audit", text: "We list your tools, data and where it needs to go." },
      { title: "Integration design", text: "Clear data flows, error handling and security agreed." },
      { title: "Build and test", text: "Integrations built and tested with sandbox accounts." },
      { title: "Monitor", text: "Logs and alerts so failures are spotted early." },
    ],
    tech: [
      { name: "Stripe", use: "Payments, subscriptions, invoices and refunds." },
      { name: "REST & GraphQL", use: "Clean APIs for apps and partners." },
      { name: "Webhooks", use: "Real-time updates between systems." },
      { name: "Node.js", use: "Integration services and background jobs." },
      { name: "Queues", use: "Retries so no event is lost." },
    ],
    faqs: [
      { q: "Can you integrate a tool without a public API?", a: "Often yes, through exports, email parsing or a small connector. We check what is possible during the audit." },
      { q: "Are payments secure?", a: "Card details are handled by the payment provider, never stored on your servers, which keeps you within PCI DSS rules." },
      { q: "What happens if an integration fails?", a: "Failed events are retried automatically and your team is alerted if a problem persists." },
    ],
  },

  "Cross-Platform Mobile Apps": {
    overview:
      "One codebase, two app stores. We build cross-platform apps with React Native or Flutter that feel at home on both iOS and Android, so you launch sooner, keep both platforms in step and maintain one app instead of two.",
    audience: [
      { title: "Startups", text: "Launching on iOS and Android without doubling the budget." },
      { title: "Businesses", text: "Giving customers an app for bookings, orders or accounts." },
      { title: "Platforms", text: "Marketplaces and communities that need both stores." },
    ],
    process: [
      { title: "Scope and flows", text: "Core features and user journeys agreed first." },
      { title: "UI design", text: "Screens that follow each platform's conventions." },
      { title: "Build and test", text: "Sprints with test builds on real devices." },
      { title: "Store release", text: "App Store and Google Play submission handled for you." },
    ],
    tech: [
      { name: "React Native", use: "Shared code for iOS and Android." },
      { name: "Flutter", use: "Highly custom interfaces with smooth animation." },
      { name: "Expo", use: "Faster builds and over-the-air updates." },
      { name: "Firebase", use: "Auth, push notifications and analytics." },
      { name: "Node.js & PostgreSQL", use: "The backend behind the app." },
    ],
    faqs: [
      { q: "Will a cross-platform app feel native?", a: "Yes. React Native and Flutter use native components and gestures, and most users cannot tell the difference." },
      { q: "When is native a better choice?", a: "When the app depends heavily on device hardware or demanding graphics. We will tell you if that applies." },
      { q: "Do you publish the app for us?", a: "Yes. We prepare the store listings and handle submission and review." },
    ],
  },
  "Native iOS & Android Apps": {
    overview:
      "Some apps need everything the device can offer. We build native apps in Swift for iOS and Kotlin for Android when performance, hardware access or platform-specific experience matter most, following Apple's and Google's design and review guidelines.",
    audience: [
      { title: "Hardware-heavy apps", text: "Camera, Bluetooth, sensors or location at their core." },
      { title: "Performance-critical apps", text: "Real-time data, media or complex animation." },
      { title: "Single-platform products", text: "Apps aimed at iPhone or Android users only." },
    ],
    process: [
      { title: "Technical discovery", text: "Device features and constraints checked early." },
      { title: "Platform design", text: "Interfaces built on Apple and Material guidelines." },
      { title: "Native build", text: "Swift and Kotlin code with automated tests." },
      { title: "Release and monitor", text: "Store release, crash reporting and updates." },
    ],
    tech: [
      { name: "Swift & SwiftUI", use: "Modern iOS apps." },
      { name: "Kotlin & Jetpack Compose", use: "Modern Android apps." },
      { name: "Firebase Crashlytics", use: "Crash reports from real users." },
      { name: "XCTest & Espresso", use: "Automated testing on each platform." },
    ],
    faqs: [
      { q: "Does native cost more than cross-platform?", a: "Usually, because there are two codebases. It pays off when the app needs deep device access or top performance." },
      { q: "Can you take over an existing native app?", a: "Yes. We review the code first and then plan fixes and new features." },
      { q: "Do you support new OS releases?", a: "Yes. We test against new iOS and Android versions and update the app when needed." },
    ],
  },
  "App Modernization & Refactoring": {
    overview:
      "An app that crashes, looks dated or breaks with every change costs users and trust. We audit your existing app, fix what hurts most first and modernise the code and interface step by step, without a risky full rewrite.",
    audience: [
      { title: "Apps with poor reviews", text: "Crashes, slowness or bugs users complain about." },
      { title: "Inherited codebases", text: "Apps built by a previous team that is no longer around." },
      { title: "Ageing products", text: "Apps whose design no longer matches the brand." },
    ],
    process: [
      { title: "Code and UX audit", text: "A clear report of issues ranked by impact." },
      { title: "Stabilise", text: "Crashes and critical bugs fixed first." },
      { title: "Modernise", text: "Outdated libraries, code and screens upgraded in stages." },
      { title: "Hand over", text: "Documentation and tests so future changes are safe." },
    ],
    tech: [
      { name: "React Native / Flutter", use: "Moving old hybrid apps to modern frameworks." },
      { name: "Swift & Kotlin", use: "Updating native codebases." },
      { name: "Crashlytics & Sentry", use: "Finding and tracking real crashes." },
      { name: "Automated tests", use: "Safe changes from here on." },
    ],
    faqs: [
      { q: "Do we need a full rewrite?", a: "Rarely. Most apps can be improved in stages, which is faster and less risky." },
      { q: "Will users lose their data?", a: "No. We plan migrations carefully so accounts and data carry over." },
      { q: "How do you decide what to fix first?", a: "By impact: crashes and blockers first, then performance, then design." },
    ],
  },
  "Push, Chat & Offline Sync": {
    overview:
      "Users expect apps to keep them informed, let them talk and work even with a weak signal. We add push notifications, real-time chat and offline sync with reliable background queues, so your app stays useful everywhere.",
    audience: [
      { title: "Marketplaces", text: "Buyers and sellers who need to message each other." },
      { title: "Field teams", text: "Staff working in places with poor connectivity." },
      { title: "Booking and delivery apps", text: "Status updates users act on quickly." },
    ],
    process: [
      { title: "Event design", text: "Which updates matter and who should receive them." },
      { title: "Real-time layer", text: "Chat and live updates built on proven services." },
      { title: "Offline storage", text: "Local data that syncs safely when back online." },
      { title: "Load testing", text: "Checks under many users and poor networks." },
    ],
    tech: [
      { name: "Firebase Cloud Messaging & APNs", use: "Push notifications on Android and iOS." },
      { name: "WebSockets / Socket.IO", use: "Real-time chat and live updates." },
      { name: "SQLite & local storage", use: "Data available offline." },
      { name: "Background queues", use: "Uploads and syncs that finish reliably." },
    ],
    faqs: [
      { q: "Can notifications be targeted?", a: "Yes. By user, segment, location or behaviour, and scheduled when needed." },
      { q: "How are sync conflicts handled?", a: "We agree rules up front, such as latest change wins or manual review, and build them in." },
      { q: "Can chat include images and files?", a: "Yes. Attachments, read receipts and typing indicators are all possible." },
    ],
  },
};
