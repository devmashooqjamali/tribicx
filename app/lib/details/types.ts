import type { Point } from "../servicePages";

/** The longer content of a sub-service page, beside its challenges and benefits */
export type SubServiceDetails = {
  overview: string;
  /** Who it is for */
  audience: Point[];
  /** How we deliver this sub-service, in order */
  process: Point[];
  /** Technology we use and what each is for */
  tech: { name: string; use: string }[];
  faqs: { q: string; a: string }[];
};
