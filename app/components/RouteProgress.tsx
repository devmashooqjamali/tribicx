"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Thin line at the top of the screen while the next page loads. */
export default function RouteProgress() {
  const pathname = usePathname();
  const last = useRef(pathname);

  useLayoutEffect(() => {
    if (last.current === pathname) return;
    last.current = pathname;
    const root = document.documentElement;
    // The opening screen is over, so heroes no longer wait for it (see .rise in globals.css)
    root.dataset.opened = "";
    if (root.dataset.nav !== "loading") return;
    root.dataset.nav = "done";
    const timer = setTimeout(() => delete root.dataset.nav, 500);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    let giveUp: ReturnType<typeof setTimeout>;
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link || (link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      if (link.origin !== location.origin || link.pathname === location.pathname) return;
      document.documentElement.dataset.nav = "loading";
      clearTimeout(giveUp);
      giveUp = setTimeout(() => delete document.documentElement.dataset.nav, 10000);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(giveUp);
    };
  }, []);

  return <div aria-hidden="true" className="route-progress" />;
}
