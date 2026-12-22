import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// The router changes pages without a browser page load, so nothing scrolls by itself.
// New pages open at the top, or at their #section when the link has one.
export function ScrollManager() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const firstLoad = previousPath.current === null;
    const samePage = previousPath.current === pathname;
    previousPath.current = pathname;

    if (samePage) return; // Links within a page scroll smoothly on their own.
    if (!firstLoad && navigationType === "POP") {
      // The browser restores the position for Back and Forward. The site's smooth scrolling would turn
      // that into a long glide from the top of the page, so switch it off while the browser does it.
      const root = document.documentElement;
      root.style.scrollBehavior = "auto";
      const timer = setTimeout(() => root.style.removeProperty("scroll-behavior"), 100);
      return () => {
        clearTimeout(timer);
        root.style.removeProperty("scroll-behavior");
      };
    }
    if (firstLoad && (!hash || window.scrollY > 0)) return; // Already where the browser put it.

    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, navigationType]);

  return null;
}
