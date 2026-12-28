/*
  How each service page looks. Every service has its own hero, order of sections
  and layout for each section, so no two pages share a template. Sub-service
  pages use the design of their service.
  A new layout goes in app/components/service/, then gets a name here.
  Among the ten services in the menu, no layout is used by more than two pages.
  When you change an order, keep two dark sections from touching.
*/

export type SectionId =
  | "overview" | "challenges" | "offer" | "features" | "process"
  | "banner" | "tech" | "standards" | "work" | "faqs";

export type HeroTone = "dark" | "grid" | "rise" | "corners" | "light" | "framed" | "white";

export type ServiceDesign = {
  hero: {
    tone: HeroTone;
    /** How the sub-services are listed, on pages without a drawing in the hero */
    links: "row" | "cards" | "pills" | "numbered";
    /** Drawn around the title: a selected text block, or the corners of an artboard */
    frame?: "selection" | "artboard";
  };
  order: SectionId[];
  /** Show the figures (brands served, projects) in the overview */
  stats?: boolean;
  overview: "classic" | "centered" | "panel" | "split" | "statement" | "band";
  challenges: "photo" | "cards" | "columns" | "split" | "compare";
  offer: "rows" | "bento" | "quad" | "dark" | "photo";
  features: "cards" | "ruled" | "dark" | "columns" | "around";
  process: "line" | "row" | "list" | "stairs" | "stack";
  tech: "pills" | "wall" | "marquee" | "grid" | "sentence";
  standards: "cards" | "list" | "dark" | "panel";
  faqs: "side" | "centered" | "open" | "photo" | "dark";
};

/** For a service without a design of its own */
export const classicDesign: ServiceDesign = {
  hero: { tone: "dark", links: "row" },
  order: ["overview", "challenges", "offer", "features", "process", "tech", "standards", "work", "faqs"],
  stats: true,
  overview: "classic",
  challenges: "photo",
  offer: "rows",
  features: "cards",
  process: "line",
  tech: "pills",
  standards: "cards",
  faqs: "side",
};

const designs: Record<string, ServiceDesign> = {
  "web-development": {
    hero: { tone: "light", links: "cards" },
    order: ["overview", "offer", "work", "features", "challenges", "process", "tech", "standards", "faqs"],
    stats: true,
    overview: "centered", challenges: "split", offer: "quad", features: "dark", process: "row",
    tech: "wall", standards: "list", faqs: "centered",
  },
  "mobile-app-development": {
    hero: { tone: "rise", links: "pills" },
    order: ["overview", "features", "offer", "process", "challenges", "work", "standards", "tech", "faqs"],
    overview: "band", challenges: "cards", offer: "bento", features: "dark", process: "stairs",
    tech: "marquee", standards: "dark", faqs: "photo",
  },
  "saas-development": {
    hero: { tone: "framed", links: "row" },
    order: ["overview", "challenges", "offer", "process", "features", "tech", "standards", "work", "faqs"],
    overview: "statement", challenges: "columns", offer: "photo", features: "cards", process: "list",
    tech: "wall", standards: "list", faqs: "dark",
  },
  "crm-solutions": {
    hero: { tone: "white", links: "numbered" },
    order: ["challenges", "overview", "process", "features", "offer", "tech", "standards", "work", "faqs"],
    overview: "band", challenges: "compare", offer: "quad", features: "around", process: "line",
    tech: "grid", standards: "dark", faqs: "open",
  },
  "erp-systems": {
    hero: { tone: "grid", links: "cards" },
    order: ["overview", "features", "challenges", "offer", "process", "work", "banner", "standards", "tech", "faqs"],
    stats: true,
    overview: "split", challenges: "photo", offer: "bento", features: "columns", process: "row",
    tech: "pills", standards: "panel", faqs: "side",
  },
  "ai-machine-learning": {
    hero: { tone: "dark", links: "cards" },
    order: ["challenges", "offer", "overview", "process", "features", "standards", "tech", "work", "faqs"],
    overview: "panel", challenges: "split", offer: "dark", features: "columns", process: "stairs",
    tech: "marquee", standards: "cards", faqs: "centered",
  },
  "cms-development": {
    hero: { tone: "light", links: "row", frame: "selection" },
    order: ["overview", "features", "offer", "challenges", "process", "banner", "work", "standards", "tech", "faqs"],
    overview: "centered", challenges: "compare", offer: "dark", features: "cards", process: "stack",
    tech: "grid", standards: "panel", faqs: "photo",
  },
  "graphic-design": {
    hero: { tone: "white", links: "pills", frame: "artboard" },
    order: ["offer", "challenges", "features", "overview", "process", "tech", "work", "standards", "faqs"],
    overview: "split", challenges: "columns", offer: "rows", features: "ruled", process: "stack",
    tech: "sentence", standards: "list", faqs: "dark",
  },
  "devops-consulting": {
    hero: { tone: "dark", links: "row" },
    order: ["overview", "challenges", "features", "offer", "process", "tech", "work", "standards", "faqs"],
    stats: true,
    overview: "classic", challenges: "photo", offer: "photo", features: "ruled", process: "list",
    tech: "sentence", standards: "cards", faqs: "side",
  },
  "social-media-marketing": {
    hero: { tone: "corners", links: "cards" },
    order: ["overview", "offer", "banner", "features", "challenges", "process", "tech", "standards", "work", "faqs"],
    overview: "statement", challenges: "cards", offer: "rows", features: "around", process: "line",
    tech: "pills", standards: "list", faqs: "open",
  },
  "ecommerce-development": {
    hero: { tone: "light", links: "pills" },
    order: ["offer", "challenges", "overview", "features", "process", "tech", "standards", "work", "faqs"],
    stats: true,
    overview: "split", challenges: "columns", offer: "bento", features: "ruled", process: "row",
    tech: "marquee", standards: "panel", faqs: "open",
  },
  "blockchain-development": {
    hero: { tone: "grid", links: "row" },
    order: ["challenges", "overview", "offer", "features", "process", "tech", "standards", "work", "faqs"],
    stats: true,
    overview: "panel", challenges: "photo", offer: "quad", features: "dark", process: "list",
    tech: "wall", standards: "cards", faqs: "side",
  },
};

/*
  Sub-service pages explain the one service first: what it is, what you get, the
  problems, the steps. The links to the other sub-services come last.
*/
const subOrder: SectionId[] = ["overview", "features", "challenges", "process", "tech", "standards", "work", "faqs", "offer"];

export const sectionOrder = (design: ServiceDesign, main?: boolean) => (main || design === classicDesign ? design.order : subOrder);

export const serviceDesign = (slug: string) => designs[slug] ?? classicDesign;
