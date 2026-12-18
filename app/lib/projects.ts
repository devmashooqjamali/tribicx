export const categories = ["All Project", "Mobile App", "Website Designing", "Web Development"] as const;
export type Category = (typeof categories)[number];
type ProjectCategory = Exclude<Category, "All Project">;

export type Project = {
  /** Last part of the page address: /portfolio/<slug> */
  slug: string;
  title: string;
  category: ProjectCategory;
  // Put the file in public/assets/img/portfolio/ and set its path here.
  // Leave empty to show a placeholder.
  image?: string;
  /** More pictures for the detail page. Until there are some, the main image is repeated. */
  gallery?: string[];
  /** Big heading and first lines of the detail page */
  headline: string;
  summary: string;
  /** Use these to replace the general text of the detail page for one project */
  details?: Partial<ProjectDetails>;
};

export type ProjectDetails = {
  overview: string;
  experience: string;
  challenge: string;
  engagement: string;
  design: string;
  designPoints: string[];
  solution: string;
  solutionPoints: string[];
  results: string[];
};

const img = (file: string) => `/assets/img/portfolio/${file}`;

export const projects: Project[] = [
  {
    slug: "pet-ai-coach",
    title: "Pet AI Coach",
    category: "Mobile App",
    image: img("pet-ai.webp"),
    headline: "AI Coaching App for Pet Owners",
    summary: "A mobile app where pet owners chat or talk with an AI coach about the diet, health, and training of their pets.",
  },
  {
    slug: "tradedge",
    title: "TradEdge",
    category: "Mobile App",
    image: img("tradedge.webp"),
    headline: "Trading Performance App for Traders",
    summary: "A mobile app that shows traders their performance, key numbers, and AI insights on one clear dashboard.",
  },
  {
    slug: "gorun-fitness",
    title: "GoRun Fitness",
    category: "Mobile App",
    image: img("gorun-fitness.webp"),
    headline: "Fitness App with Real-Time Feedback",
    summary: "A fitness app that helps runners set goals, get real-time feedback, and ask a built-in chatbot for help.",
  },
  {
    slug: "velin",
    title: "Velin",
    category: "Website Designing",
    image: img("velin.webp"),
    headline: "Online Store for a Modern Bag Brand",
    summary: "An elegant online store for a handbag brand, designed to feel premium on desktop and on mobile.",
  },
  {
    slug: "heiston",
    title: "Heiston Bulk Mobile LCD",
    category: "Web Development",
    image: img("heiston.webp"),
    headline: "Website for a Global LCD Screen Supplier",
    summary: "A business website that presents a bulk mobile LCD supplier to distributors and makes it easy to request a quote.",
  },
  {
    slug: "click-to-integrate",
    title: "Click To Integrate",
    category: "Web Development",
    image: img("click-to-integrate.webp"),
    headline: "One Platform for All Tech Repairs",
    summary: "A web platform that brings tech repair services together in one place, with a clear path from problem to booking.",
  },
  {
    slug: "global-select",
    title: "Global Select",
    category: "Web Development",
    image: img("global-select.webp"),
    headline: "Online Marketplace for Everyday Deals",
    summary: "An online store for the Italian market with offers, product categories, and simple shopping from start to finish.",
  },
  {
    slug: "i-have-the-power",
    title: "I Have The Power",
    category: "Website Designing",
    image: img("i-have-the-power.webp"),
    headline: "Website for a Personal Growth Brand",
    summary: "A website for a Portuguese personal growth brand, designed to look the same on laptop, tablet, and phone.",
  },
  {
    slug: "sunraysia-supplements",
    title: "Sunraysia Supplements",
    category: "Website Designing",
    image: img("sunraysia.webp"),
    headline: "Online Store for Fitness Supplements",
    summary: "An Australian supplement store with clear categories, bold branding, and an easy way to find the right product.",
  },
];

/** General text for the detail page. It names the project and fits its type. */
export function getDetails(project: Project): ProjectDetails {
  const { title } = project;
  const product = project.category === "Mobile App" ? "app" : "website";

  return {
    overview: `${project.summary} Our team worked on the structure, the look, and the details of every screen, so that ${title} is clear to new visitors and comfortable for people who come back often.`,
    experience: `We planned each screen of the ${product} around what people want to do first. Text is easy to read, buttons are easy to find, and every step leads naturally to the next one.`,
    challenge: `${title} needed a ${product} that explains a lot without feeling crowded. The challenge was to keep the brand personality strong while making every important action quick and simple.`,
    engagement: `A clear layout, strong visuals, and consistent screens give people a reason to stay longer and explore more of what ${title} offers.`,
    design: `Good design makes a brand feel reliable. We built one visual language for ${title} and used it on every screen.`,
    designPoints: [
      "One consistent style for colors, type, and icons",
      "Clear headings that guide people through the content",
      "Layouts with enough space to keep the focus on what matters",
      "Reusable parts that keep new screens in the same style",
    ],
    solution: `We delivered a ${product} that is simple on the surface and well organized underneath, so ${title} can keep growing without starting over.`,
    solutionPoints: [
      "Simple navigation with the main actions always in reach",
      "Screens planned for small and large displays",
      "Content arranged in the order people look for it",
      "A structure that is easy to update and extend",
    ],
    results: [
      "A complete, modern look",
      "Clear path for every user",
      "Consistent brand style",
      "Easy to read content",
      "Design ready for all screen sizes",
      "Organized screens and sections",
      "Reusable design components",
      "Room to add new features",
    ],
    ...project.details,
  };
}
