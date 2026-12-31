import type { Industry } from "../../lib/industries";
import { SideList } from "../PageSections";

/** Why we work in this industry, and what we do about its everyday problems. The text is in industries.ts. */
export default function Contribution({ industry }: { industry: Industry }) {
  const { heading, purpose, problems } = industry.contribution;
  return <SideList heading={heading} text={purpose} items={problems.map((p) => ({ title: p.problem, text: p.work }))} />;
}
