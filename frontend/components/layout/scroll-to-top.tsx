"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Ensures that whenever the route changes, the window scrolls back to the top.
 * This is essential for a Multi-Page transition to provide a standard browsing experience.
 */
export default function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
