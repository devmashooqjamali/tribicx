import { ArrowUpRight } from "lucide-react";

/** Arrow of the main buttons. The tighter viewBox gives the 14px arrow in a 24px box from Figma. */
export default function ButtonArrow() {
  return <ArrowUpRight size={24} strokeWidth={1.75} viewBox="2 2 20 20" aria-hidden="true" className="shrink-0" />;
}
