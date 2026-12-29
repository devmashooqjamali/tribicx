import { projects, type Project } from "./projects";
import { findServicePage } from "./servicePages";

/*
  Projects shown under "Related work" on each service page, by slug from projects.ts,
  the closest match first. Sub-service pages show their own picks first, then these.
  A project that is not in projects.ts is left out.
*/
const serviceWork: Record<string, string[]> = {
  "web-development": ["lunar-solar", "heiston", "acefc", "velin", "global-select", "noire", "hazine", "i-have-the-power", "sunraysia-supplements", "click-to-integrate", "why-not"],
  "mobile-app-development": ["tradedge", "kajnow", "gorun-fitness", "pet-ai-coach", "why-not", "samarth-path", "click-to-integrate"],
  "saas-development": ["click-to-integrate", "kajnow", "tradedge", "why-not", "samarth-path", "mapalu"],
  "crm-solutions": ["mapalu", "impress", "house-of-play", "click-to-integrate", "kajnow", "samarth-path", "why-not"],
  "erp-systems": ["mapalu", "impress", "house-of-play", "click-to-integrate", "kajnow", "samarth-path"],
  "ai-machine-learning": ["pet-ai-coach", "gorun-fitness", "mapalu", "click-to-integrate", "samarth-path"],
  "cms-development": ["heiston", "sunraysia-supplements", "velin", "acefc", "i-have-the-power"],
  "graphic-design": ["velin", "global-select", "noire", "hazine", "sunraysia-supplements", "i-have-the-power", "gorun-fitness", "acefc"],
  "ecommerce-development": ["heiston", "global-select", "noire", "hazine", "sunraysia-supplements", "velin", "click-to-integrate"],
  "devops-consulting": ["click-to-integrate", "kajnow", "tradedge", "why-not", "mapalu"],
  "social-media-marketing": ["sunraysia-supplements", "global-select", "velin", "heiston", "gorun-fitness", "i-have-the-power"],
  "blockchain-development": ["tradedge", "click-to-integrate", "kajnow", "why-not"],
};

/** Services without a project of exactly that kind yet: their pages say "Selected work" instead of "Related work" */
const general = ["devops-consulting", "social-media-marketing", "blockchain-development"];
export const workHeading = (service: string) => (general.includes(service) ? "Selected work" : "Related work");

type WorkPick = { slug: string; text: string };
export type WorkItem = WorkPick & { title: Project["title"]; kind: Project["kind"]; tags: Project["tags"] };

/** Projects for a service page; `own` are the picks of a sub-service page */
export function workFor(service: string, own: WorkPick[] = []): WorkItem[] {
  const texts = new Map([...(findServicePage(service)?.related ?? []), ...own].map((p) => [p.slug, p.text]));
  const slugs = new Set([...own.map((p) => p.slug), ...(serviceWork[service] ?? [])]);
  return [...slugs].flatMap((slug) => {
    const project = projects.find((p) => p.slug === slug);
    return project ? [{ slug, title: project.title, kind: project.kind, tags: project.tags, text: texts.get(slug) ?? project.summary }] : [];
  });
}
