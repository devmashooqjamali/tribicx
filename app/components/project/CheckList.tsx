import { Check } from "lucide-react";

export default function CheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`grid gap-5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-4 text-base text-black/80">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-md bg-[#0d7a76] text-white">
            <Check size={20} aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
