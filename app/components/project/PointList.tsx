import { Check } from "lucide-react";

type Props = { items: string[]; dark?: boolean; className?: string };

/** Short points with a line above each one. Use `dark` on a dark background. */
export default function PointList({ items, dark = false, className = "" }: Props) {
  return (
    <ul className={`border-b ${dark ? "border-white/15" : "border-black/15"} ${className}`}>
      {items.map((item) => (
        <li
          key={item}
          className={`flex gap-4 border-t py-5 text-base leading-relaxed lg:text-lg ${
            dark ? "border-white/15 text-white/90" : "border-black/15 text-black/80"
          }`}
        >
          <Check size={20} aria-hidden="true" className={`mt-1 shrink-0 ${dark ? "text-accent" : "text-[#0d7a76]"}`} />
          {item}
        </li>
      ))}
    </ul>
  );
}
