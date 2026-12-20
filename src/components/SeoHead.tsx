import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { caseStudies } from "@/pages/CaseStudy";
import profile from "@/profile.json";

const SITE_URL = "https://sudipkumr.pages.dev";
const DEFAULT_TITLE = "Sudip Kumar | Growth Marketing & AI Automation Lead";
const DEFAULT_DESCRIPTION =
  "Explore Sudip Kumar’s growth marketing results, try interactive AI workflow simulations and see his first 90 days leading a growth team.";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

// Sets title, description, canonical and social URL for each route of this single-page app.
export function SeoHead() {
  const { pathname: raw } = useLocation();
  const pathname = raw.replace(/\/+$/, "") || "/";

  useEffect(() => {
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;
    let path = "/";
    let robots = "index, follow, max-image-preview:large";

    if (pathname === "/projects") {
      title = "SEO Projects and Case Studies | Sudip Kumar";
      description = "SEO projects by Sudip Kumar across e-commerce, Shopify, programmatic SEO, B2B and link building.";
      path = "/projects";
    } else if (pathname.startsWith("/case-study/")) {
      const id = pathname.split("/")[2] ?? "";
      const study = pathname === `/case-study/${id}` && Object.prototype.hasOwnProperty.call(caseStudies, id) ? caseStudies[id] : null;
      if (study) {
        title = `${study.title} Case Study | Sudip Kumar`;
        description = `${study.title} case study (${study.industry}, ${study.duration}) by Sudip Kumar.`;
        path = `/case-study/${id}`;
      } else {
        // Unknown case study: the page shows "not found", so keep it out of the index.
        title = "Case Study Not Found | Sudip Kumar";
        robots = "noindex, follow";
        path = pathname;
      }
    }

    if (pathname !== "/" && path === "/") {
      title = "Page Not Found | Sudip Kumar";
      path = pathname;
      robots = "noindex, follow";
    }
    const url = `${SITE_URL}${path}`;
    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "robots", robots);
    setMeta("property", "og:type", pathname === "/" ? "profile" : "website");
    setCanonical(url);

    const existing = document.getElementById("profile-jsonld");
    if (pathname !== "/") existing?.remove();
    else if (!existing) {
      const el = document.createElement("script");
      el.id = "profile-jsonld";
      el.type = "application/ld+json";
      el.textContent = JSON.stringify(profile);
      document.head.appendChild(el);
    }
  }, [pathname]);

  return null;
}
