import {
  Briefcase,
  Building2,
  Dumbbell,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Plane,
  Rocket,
  ShoppingBag,
  Sparkles,
  Truck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/*
  The Industries and Company dropdowns in the navbar.
  Industries follow the list on the Industries page (app/lib/sitePages.ts, resources/industries);
  each one opens its own page (app/lib/industries.ts).
*/

export type NavMenuItem = { title: string; text: string; href: string; icon: LucideIcon };
export type NavMenu = { id: string; label: string; href: string; items: NavMenuItem[]; footer: { label: string; href: string } };

const industriesHref = "/resources/industries";

export const industriesMenu: NavMenu = {
  id: "industries",
  label: "Industries",
  href: industriesHref,
  items: [
    { icon: HeartPulse, title: "Healthcare", text: "Patient apps, bookings and secure portals.", href: "/industries/healthcare" },
    { icon: ShoppingBag, title: "Ecommerce & Retail", text: "Online stores, marketplaces and loyalty apps.", href: "/industries/ecommerce-retail" },
    { icon: Landmark, title: "Fintech", text: "Payments, wallets and secure dashboards.", href: "/industries/fintech" },
    { icon: GraduationCap, title: "Education", text: "Learning platforms and student portals.", href: "/industries/education" },
    { icon: Building2, title: "Real Estate", text: "Listing sites, CRMs and virtual tours.", href: "/industries/real-estate" },
    { icon: Truck, title: "Logistics", text: "Tracking, fleet and delivery systems.", href: "/industries/logistics" },
    { icon: Plane, title: "Travel & Hospitality", text: "Booking engines and guest apps.", href: "/industries/travel-hospitality" },
    { icon: Dumbbell, title: "Fitness & Wellness", text: "Workout, nutrition and coaching apps.", href: "/industries/fitness-wellness" },
    { icon: Rocket, title: "Startups & SaaS", text: "MVPs and SaaS products built to scale.", href: "/industries/startups-saas" },
  ],
  footer: { label: "View all industries", href: industriesHref },
};

export const companyMenu: NavMenu = {
  id: "company",
  label: "Company",
  href: "/about",
  items: [
    { icon: Users, title: "About Us", text: "Who we are and how we work.", href: "/about" },
    { icon: Workflow, title: "Process", text: "The stages from first call to launch.", href: "/process" },
    { icon: Handshake, title: "White-Label Delivery", text: "Resell our work under your brand.", href: "/company/white-label-partnership" },
    { icon: Sparkles, title: "Startup Accelerator", text: "MVPs and launch support for startups.", href: "/company/startup-accelerator" },
    { icon: Briefcase, title: "Careers", text: "Join the team and build with us.", href: "/company/careers" },
  ],
  footer: { label: "Contact the team", href: "/contact" },
};

/** The Company pages as links for a page hero, with the page you are on marked */
export const companyLinks = (current: string) =>
  companyMenu.items.map(({ title, text, href }) => ({ name: title, text, href, current: href === current }));
