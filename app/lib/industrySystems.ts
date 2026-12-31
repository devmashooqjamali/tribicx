/*
  What the industry pages at /industries/<slug> show: the opening photo and text, the systems we build,
  the example system and app, the standards that apply, and the order of the sections.
  The screens are drawn in app/components/industries/screens.tsx. Names and numbers in them are examples.
  Photos are in public/assets/img/industries/, from Pexels (free to use, no attribution needed).
*/

export type Build = { title: string; text: string; items: [string, string, string]; service: string };

export type Section =
  | "builds-cards" | "builds-list" | "builds-dark"
  | "showcase-dark" | "showcase-light"
  | "problems-rows" | "problems-cards" | "problems-side" | "problems-dark"
  | "workflow" | "approach" | "standards" | "work";

export type IndustrySystem = {
  /** cover: the photo fills the top. split: text beside the photo. stage: the photo stands under the title. */
  hero: { title: string; text: string; layout: "cover" | "split" | "stage"; photo: string; alt: string; /** Tailwind object-position */ position?: string };
  /** The sections after the opening, from top to bottom */
  sections: Section[];
  /** The mobile app in front of the dashboard */
  phone: { app: string; label: string; value: string; note: string; rows: [string, string][]; button: string };
  buildsHeading: string;
  /** `service` is a slug from servicePages.ts */
  builds: Build[];
  showcase: { heading: string; text: string; points: [string, string, string] };
  /** Names from standards.ts */
  standards: { heading: string; text: string; names: string[] };
};

export const industrySystems: Record<string, IndustrySystem> = {
  healthcare: {
    hero: { title: "Healthcare software development", text: "Tribicx builds the software clinics and health startups run on: booking systems, patient apps, telemedicine and secure records.", layout: "cover", photo: "healthcare-screens", alt: "Specialist pointing at a scan on a hospital computer", position: "object-[40%_50%]" },
    sections: ["problems-side", "showcase-dark", "workflow", "builds-list", "standards", "approach"],
    phone: { app: "Patient app", label: "Next visit", value: "Tue, 10:30", note: "Dr. Reed, video call", rows: [["Lab results", "Ready"], ["Intake form", "Done"], ["Prescription", "2 refills"]], button: "Join video visit" },
    buildsHeading: "Healthcare systems we build",
    builds: [
      { title: "Patient apps", text: "Care in the pocket of your patients, on iOS and Android.", items: ["Appointments and reminders", "Results and documents", "Messages to the clinic"], service: "mobile-app-development" },
      { title: "Telemedicine", text: "Video visits with everything around them.", items: ["Virtual waiting room", "Notes during the call", "Payment and follow-up"], service: "web-development" },
      { title: "Clinic management", text: "One system for the front desk, doctors and rooms.", items: ["Calendars without double bookings", "Billing and invoices", "Staff and room planning"], service: "erp-systems" },
      { title: "Patient records", text: "A full history that opens only for the right people.", items: ["Role-based access", "FHIR and API connections", "Audit log of every view"], service: "web-development" },
      { title: "Healthcare CRM", text: "Follow each patient from first enquiry to regular care.", items: ["Referrals and leads", "Automatic reminders", "Recall lists"], service: "crm-solutions" },
      { title: "AI assistants", text: "Answers and intake at any hour, with your team in control.", items: ["Common questions", "Details before the visit", "Handover to staff"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "The clinic system your team opens every morning", text: "Calendar, patients, records and video visits in one place. Your front desk, doctors and patients all see the same information.", points: ["No double bookings, even on a busy day", "Records open only for the right people", "Patients book, check in and get results on their phone"] },
    standards: { heading: "Built around healthcare standards", text: "Health data needs more care than any other. We plan for these rules from the first sprint.", names: ["HIPAA", "GDPR", "CCPA / CPRA", "ISO 27001", "SOC 2", "NIST CSF", "OWASP Top 10", "WCAG 2.2"] },
  },
  "ecommerce-retail": {
    hero: { title: "Ecommerce and retail software development", text: "Tribicx builds online stores, marketplaces and the systems behind them: stock, orders, payments and loyalty.", layout: "split", photo: "ecommerce-laptop", alt: "Person shopping in an online store on a laptop", position: "object-[70%_50%]" },
    sections: ["builds-cards", "showcase-light", "workflow", "problems-rows", "standards", "approach", "work"],
    phone: { app: "Store app", label: "Your bag", value: "$148.00", note: "2 items, free delivery", rows: [["Leather tote", "$96"], ["Silk scarf", "$52"], ["Reward points", "+148"]], button: "Pay now" },
    buildsHeading: "Ecommerce systems we build",
    builds: [
      { title: "Online stores", text: "Fast shops in your own brand, made to sell on a phone.", items: ["Search and filters", "Short checkout", "Offers you can edit"], service: "ecommerce-development" },
      { title: "B2B stores", text: "Wholesale ordering without emails and spreadsheets.", items: ["Company accounts and roles", "Agreed prices and bulk orders", "Quotes and approvals"], service: "web-development" },
      { title: "Marketplaces", text: "Many sellers, one place to shop.", items: ["Seller accounts", "Commissions and payouts", "Reviews and disputes"], service: "ecommerce-development" },
      { title: "Store integrations", text: "Your shop and your other tools share the same data.", items: ["Stock and accounting", "Payment and shipping", "CRM and loyalty points"], service: "crm-solutions" },
      { title: "Store migration", text: "Move to a better platform and keep what you have built.", items: ["Products and customers", "Order history", "Redirects for search engines"], service: "cms-development" },
      { title: "AI for shopping", text: "Help customers find the right product.", items: ["Product suggestions", "Chat support", "Product text drafts"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "Run the whole store from one screen", text: "Sales, orders, stock and offers come together, so your team knows what sells and what runs low.", points: ["Stock changes the moment an order is paid", "Your team edits products and offers without a developer", "Customers shop, pay and collect points in the app"] },
    standards: { heading: "Safe to pay, easy to use", text: "Customers buy where they feel safe. These are the standards we build stores around.", names: ["PCI DSS", "GDPR", "CCPA / CPRA", "OWASP Top 10", "WCAG 2.2", "Core Web Vitals"] },
  },
  fintech: {
    hero: { title: "Fintech software development", text: "Tribicx builds payment products, wallets, trading tools and the back office that keeps them under control.", layout: "cover", photo: "fintech-charts", alt: "Two people discussing market charts on a laptop and a tablet", position: "object-[60%_50%]" },
    sections: ["builds-cards", "problems-cards", "workflow", "approach", "standards"],
    phone: { app: "Wallet app", label: "Balance", value: "$8,426.30", note: "Updated just now", rows: [["Salary", "+ $3,200"], ["Card payment", "- $48.20"], ["Transfer", "- $150.00"]], button: "Send money" },
    buildsHeading: "Financial systems we build",
    builds: [
      { title: "Digital wallets", text: "Store, send and receive money in a clear app.", items: ["Cards and transfers", "Spending limits", "Biometric sign-in"], service: "mobile-app-development" },
      { title: "Payment platforms", text: "Collect and pay out through certified providers.", items: ["Several gateways", "Escrow and splits", "Refunds"], service: "web-development" },
      { title: "Trading tools", text: "Live market data that can be read at a glance.", items: ["Charts and signals", "Instant alerts", "Performance history"], service: "mobile-app-development" },
      { title: "KYC and onboarding", text: "Identity checks that real customers can finish.", items: ["Document upload", "Provider connection", "Review queue"], service: "web-development" },
      { title: "Back office", text: "Control for the team that runs the product.", items: ["Approvals and limits", "Reconciliation", "Reports and exports"], service: "erp-systems" },
      { title: "Blockchain and AI", text: "Used where they solve a real problem.", items: ["Smart contracts", "Unusual activity alerts", "Document reading"], service: "blockchain-development" },
    ],
    showcase: { heading: "See where the money is, at any moment", text: "Balances, payments, limits and approvals in one clear back office, with a wallet app for your customers.", points: ["Large payments wait for a second approval", "Limits are visible before they are reached", "Every movement can be traced later"] },
    standards: { heading: "Security planned from the first sprint", text: "These are the standards we design financial products around.", names: ["PCI DSS", "SOC 2", "ISO 27001", "NIST CSF", "GDPR", "OWASP Top 10"] },
  },
  education: {
    hero: { title: "Education software development", text: "Tribicx builds learning platforms, course apps and student portals that students enjoy and teachers can run themselves.", layout: "stage", photo: "education-online-class", alt: "Student talking to a teacher in an online class on a laptop", position: "object-[50%_35%]" },
    sections: ["problems-rows", "builds-dark", "workflow", "showcase-light", "standards", "approach"],
    phone: { app: "Student app", label: "Continue learning", value: "Lesson 7", note: "Fractions, 8 minutes left", rows: [["Lesson 6", "Done"], ["Quiz", "9 of 10"], ["Live class", "Thu 16:00"]], button: "Continue" },
    buildsHeading: "Learning systems we build",
    builds: [
      { title: "Learning platforms", text: "Courses, students and teachers in one place.", items: ["Lessons and quizzes", "Certificates", "Payments and plans"], service: "web-development" },
      { title: "Course apps", text: "Short lessons that fit into a busy day.", items: ["Offline lessons", "Reminders and streaks", "iOS and Android"], service: "mobile-app-development" },
      { title: "Student portals", text: "One sign-in for everything about school.", items: ["Timetable and grades", "Documents and fees", "Access for parents"], service: "web-development" },
      { title: "Virtual classrooms", text: "Live teaching with the tools around it.", items: ["Video classes", "Recordings", "Shared whiteboard"], service: "saas-development" },
      { title: "Course editor", text: "Teachers publish without a developer.", items: ["Text, video and quizzes", "Drafts and preview", "Reusable lessons"], service: "cms-development" },
      { title: "AI tutor", text: "Explains again, from your own course material.", items: ["Answers with sources", "Next lesson ideas", "Teacher review"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "Teachers see who is learning and who is stuck", text: "Courses, progress and messages on one screen for the teacher, and one clear next lesson for the student.", points: ["Progress of every class at a glance", "A short list of students who need help", "Lessons continue on the phone, also offline"] },
    standards: { heading: "Safe and open for every student", text: "Learning software is used by all kinds of people, often by children. We build with that in mind.", names: ["WCAG 2.2", "GDPR", "OWASP Top 10", "Core Web Vitals", "App Store Guidelines", "Google Play Policies"] },
  },
  "real-estate": {
    hero: { title: "Real estate software development", text: "Tribicx builds property platforms, agent CRMs and virtual tours that turn a view on the screen into a viewing.", layout: "split", photo: "real-estate-laptop", alt: "Adviser showing a client a house design on a laptop", position: "object-[45%_50%]" },
    sections: ["showcase-dark", "builds-list", "workflow", "problems-dark", "approach", "standards", "work"],
    phone: { app: "Property app", label: "Garden Avenue 31", value: "$420,000", note: "3 rooms, 96 m²", rows: [["Virtual tour", "Open"], ["Floor plan", "PDF"], ["Viewing", "Sat 11:00"]], button: "Book a viewing" },
    buildsHeading: "Property systems we build",
    builds: [
      { title: "Listing platforms", text: "Search the way buyers think: area, price, size.", items: ["Map search", "Saved homes and alerts", "Fast photo galleries"], service: "web-development" },
      { title: "Agent CRM", text: "Every contact belongs to the agency, not to a phone.", items: ["Leads and viewings", "Offers and documents", "Automatic follow-up"], service: "crm-solutions" },
      { title: "Virtual tours", text: "Buyers arrive at a viewing already interested.", items: ["360-degree photos", "Floor plans", "Video"], service: "web-development" },
      { title: "Tenant portals", text: "Less email for owners, tenants and managers.", items: ["Rent and invoices", "Repair requests", "Contracts"], service: "saas-development" },
      { title: "Property management", text: "Units, costs and maintenance in one system.", items: ["Units and contracts", "Maintenance planning", "Reports for owners"], service: "erp-systems" },
      { title: "AI lead assistant", text: "Replies at once, also after the office closes.", items: ["Budget and area questions", "Viewing requests", "Summary for the agent"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "Listings, leads and viewings on one map", text: "Your agents see every home and every enquiry together. Buyers tour the home and book a viewing in the app.", points: ["Each new lead goes to the right agent", "Viewings land in the calendar by themselves", "Listings are updated once, everywhere"] },
    standards: { heading: "Built to be found and trusted", text: "These are the standards we build property platforms around.", names: ["Core Web Vitals", "WCAG 2.2", "GDPR", "CCPA / CPRA", "OWASP Top 10", "SOC 2"] },
  },
  logistics: {
    hero: { title: "Logistics software development", text: "Tribicx builds tracking, fleet, warehouse and delivery systems that replace phone calls and spreadsheets with one shared view.", layout: "cover", photo: "logistics-scanner", alt: "Warehouse worker scanning stock with a barcode scanner and a tablet", position: "max-lg:h-[440px]! object-[60%_50%]" },
    sections: ["showcase-light", "workflow", "builds-dark", "problems-side", "standards", "approach"],
    phone: { app: "Driver app", label: "Next stop", value: "Mill Street 4", note: "14 minutes away", rows: [["Parcel TX-2042", "Scanned"], ["Signature", "Required"], ["Stops left", "6"]], button: "Start navigation" },
    buildsHeading: "Logistics systems we build",
    builds: [
      { title: "Live tracking", text: "Every vehicle and order on one map.", items: ["Position and arrival time", "Links for customers", "Alerts for late jobs"], service: "web-development" },
      { title: "Fleet management", text: "Vehicles, drivers and running costs together.", items: ["Vehicle records", "Service reminders", "Fuel and cost reports"], service: "erp-systems" },
      { title: "Warehouse system", text: "Stock that updates as an item is scanned.", items: ["Barcode and QR scanning", "Picking lists", "Stock by location"], service: "erp-systems" },
      { title: "Driver app", text: "A clear next stop, also without a signal.", items: ["Jobs and directions", "Photo and signature", "Offline mode"], service: "mobile-app-development" },
      { title: "Dispatch board", text: "Plan the day and change it in seconds.", items: ["Routes and shifts", "Vehicle capacity", "Messages to drivers"], service: "saas-development" },
      { title: "AI planning", text: "Suggestions from your own data. Your dispatcher decides.", items: ["Route suggestions", "Demand forecasts", "Reading delivery notes"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "Every delivery on one live map", text: "Your dispatcher sees vehicles, stops and delays. Each driver sees only what comes next.", points: ["Arrival times update while the van is moving", "Signature and photo at every stop", "The driver app also works without a signal"] },
    standards: { heading: "Reliable enough for daily operations", text: "When the system stops, trucks stop. These are the standards we build around.", names: ["ISO 27001", "SOC 2", "NIST CSF", "OWASP Top 10", "GDPR", "Google Play Policies"] },
  },
  "travel-hospitality": {
    hero: { title: "Travel and hospitality software development", text: "Tribicx builds booking engines, hotel systems and guest apps that bring direct bookings and less desk work.", layout: "cover", photo: "travel-booking", alt: "Person choosing a place to stay on a booking site with a map", position: "object-[60%_30%]" },
    sections: ["builds-cards", "workflow", "showcase-light", "problems-dark", "approach", "standards"],
    phone: { app: "Guest app", label: "Your stay", value: "Sea view 102", note: "Wed to Sun, 4 nights", rows: [["Check-in", "Online"], ["Breakfast", "Included"], ["Late checkout", "Add"]], button: "Open room key" },
    buildsHeading: "Travel systems we build",
    builds: [
      { title: "Booking engines", text: "Direct bookings on your own website.", items: ["Dates, rooms and extras", "Rates and offers", "Secure payment"], service: "web-development" },
      { title: "Hotel management", text: "Rooms, stays and staff on one calendar.", items: ["Room calendar", "Housekeeping lists", "Invoices"], service: "erp-systems" },
      { title: "Travel apps", text: "The whole trip in your guest's pocket.", items: ["Trips and documents", "Status alerts", "iOS and Android"], service: "mobile-app-development" },
      { title: "Tour software", text: "For operators who run groups and departures.", items: ["Packages and dates", "Group lists", "Guide schedules"], service: "saas-development" },
      { title: "Agency platforms", text: "Clients, quotes and bookings side by side.", items: ["Client profiles", "Quotes and invoices", "Supplier connections"], service: "crm-solutions" },
      { title: "AI concierge", text: "Quick answers, with staff ready to take over.", items: ["Several languages", "Trip suggestions", "Handover to a person"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "Every room and every stay on one calendar", text: "Direct bookings, agencies and groups appear side by side. Guests check in and order extras from their phone.", points: ["A room sold once is closed on every channel", "Staff see arrivals and free rooms at a glance", "Guests check in before they reach the desk"] },
    standards: { heading: "Ready for guests from anywhere", text: "Travel products handle payments and personal data from many countries. We build around these standards.", names: ["PCI DSS", "GDPR", "CCPA / CPRA", "WCAG 2.2", "Core Web Vitals", "OWASP Top 10"] },
  },
  "fitness-wellness": {
    hero: { title: "Fitness and wellness app development", text: "Tribicx builds workout, nutrition and coaching apps, and the systems studios and coaches use to run them.", layout: "split", photo: "fitness-app", alt: "Coach following a boxing session in a training app on a phone", position: "object-[75%_50%]" },
    sections: ["workflow", "builds-list", "showcase-dark", "problems-cards", "standards", "approach", "work"],
    phone: { app: "Training app", label: "Today", value: "Upper body", note: "6 exercises, 35 minutes", rows: [["Warm-up", "Done"], ["Bench press", "3 x 10"], ["Streak", "12 days"]], button: "Start workout" },
    buildsHeading: "Fitness systems we build",
    builds: [
      { title: "Workout apps", text: "Plans that match level, goals and time.", items: ["Video exercises", "Progress and streaks", "Offline workouts"], service: "mobile-app-development" },
      { title: "Coaching platforms", text: "Coaches look after more people, well.", items: ["Client plans", "Chat and check-ins", "Payments"], service: "saas-development" },
      { title: "Studio booking", text: "Classes and memberships in one system.", items: ["Class timetable", "Waiting lists", "Memberships"], service: "web-development" },
      { title: "Nutrition tracking", text: "Meals and water, logged in seconds.", items: ["Meal plans", "Barcode scan", "Daily targets"], service: "mobile-app-development" },
      { title: "Wearable connections", text: "Real activity, without typing it in.", items: ["Apple Health", "Health Connect", "Heart rate and sleep"], service: "mobile-app-development" },
      { title: "AI coaching", text: "Plans that adjust, with a coach in charge.", items: ["Plan suggestions", "Chatbot support", "Form tips"], service: "ai-machine-learning" },
    ],
    showcase: { heading: "Coaches see progress, members see the next step", text: "Plans, workouts and check-ins in one place for the coach, and a simple training app for the member.", points: ["Planned and finished training side by side", "Heart rate and sleep from watches and health apps", "A message goes out when someone starts to slip"] },
    standards: { heading: "Careful with personal health data", text: "Activity and body data are personal. We build around these standards and the rules of both app stores.", names: ["GDPR", "CCPA / CPRA", "OWASP Top 10", "WCAG 2.2", "App Store Guidelines", "Google Play Policies"] },
  },
  "startups-saas": {
    hero: { title: "MVP and SaaS development for startups", text: "Tribicx takes founders from an idea to a working product: design, code, billing, hosting and the first release.", layout: "stage", photo: "startups-dashboard", alt: "Founder showing the team a product dashboard on a screen", position: "object-[50%_35%]" },
    sections: ["workflow", "showcase-dark", "builds-cards", "problems-rows", "standards", "approach", "work"],
    phone: { app: "Your product", label: "New this week", value: "24 sign-ups", note: "Since the last release", rows: [["Trial started", "9"], ["Team invited", "5"], ["Feedback", "7 new"]], button: "Open dashboard" },
    buildsHeading: "What we build for founders",
    builds: [
      { title: "MVP development", text: "The smallest version that proves the idea.", items: ["Clickable prototype", "Core features", "Launch support"], service: "saas-development" },
      { title: "SaaS platforms", text: "Accounts, teams and plans from the start.", items: ["Several customers, one system", "Roles and permissions", "Admin panel"], service: "saas-development" },
      { title: "Mobile apps", text: "One codebase for iOS and Android.", items: ["Native feel", "Push notifications", "Store release"], service: "mobile-app-development" },
      { title: "Billing", text: "Get paid without building it twice.", items: ["Plans and trials", "Invoices", "Upgrades and refunds"], service: "saas-development" },
      { title: "AI features", text: "Useful AI inside the product, not beside it.", items: ["Assistants", "Search in your data", "Automated tasks"], service: "ai-machine-learning" },
      { title: "Cloud and DevOps", text: "Release often and sleep well.", items: ["Automatic deploys", "Monitoring", "Backups"], service: "devops-consulting" },
    ],
    showcase: { heading: "Know what your first users really do", text: "We build a clear view of sign-ups, paying customers and feedback into your product, so you decide with facts.", points: ["Trials, plans and payments from the start", "Feedback goes straight into the plan", "You own the code once the project is paid for"] },
    standards: { heading: "Ready for your first big customer", text: "Larger customers ask about security early. We build around these standards, so you have good answers.", names: ["SOC 2", "ISO 27001", "GDPR", "CCPA / CPRA", "OWASP Top 10", "WCAG 2.2"] },
  },
};
