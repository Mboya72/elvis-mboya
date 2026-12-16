"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash;
    if (!hash) return;

    // Wait for transition + layout to settle
    const scroll = () => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const t = setTimeout(scroll, 400); // adjust if your transition is longer
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}