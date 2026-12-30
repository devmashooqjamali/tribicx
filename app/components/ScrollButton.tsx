"use client";

import { useEffect, useState } from "react";
import { ArrowDown } from "lucide-react";

/**
 * One small round button in the bottom right corner. It goes down to the end of the page while you
 * are on the first screen, and back up to the top after that. Hidden on pages too short to need it.
 */
export default function ScrollButton({ onScroll }: { onScroll: (target: "top" | "bottom") => void }) {
  const [target, setTarget] = useState<"top" | "bottom" | null>(null);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setTarget(max < innerHeight / 2 ? null : scrollY > Math.min(innerHeight, max / 2) ? "top" : "bottom");
    };
    update();
    // The page height also changes without scrolling: on navigation, or when a question opens
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      observer.disconnect();
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, []);

  if (!target) return null;

  return (
    <button
      type="button"
      aria-label={target === "top" ? "Back to top" : "Go to the bottom of the page"}
      onClick={() => onScroll(target)}
      className="fixed bottom-4 right-4 z-40 grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-black/10 bg-white text-[#0d7a76] shadow-[0_4px_14px_-4px_rgba(4,17,17,0.3)] transition-colors duration-300 hover:bg-[#0d7a76] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7a76] lg:bottom-6 lg:right-6 print:hidden"
    >
      <ArrowDown size={17} strokeWidth={2} aria-hidden="true" className={`transition-transform duration-300 motion-reduce:transition-none ${target === "top" ? "rotate-180" : ""}`} />
    </button>
  );
}
