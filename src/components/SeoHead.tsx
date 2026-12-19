import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { caseStudies } from "@/pages/CaseStudy";

const SITE_URL = "https://sudipkumr.pages.dev";
const DEFAULT_TITLE = "Sudip Kumar | SEO Team Lead, E-commerce & Technical SEO";
const DEFAULT_DESCRIPTION =
  "Sudip Kumar is an SEO team lead with 12+ years in e-commerce, Shopify and technical SEO, working with businesses in the US, Canada, Malta, Hong Kong and India.";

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
  const { pathname } = useLocation();

  useEffect(() => {
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;
    let path = "/";
    let robots = "index, follow, max-image-preview:large";

    if (pathname.startsWith("/projects")) {
      title = "SEO Projects and Case Studies | Sudip Kumar";
      description = "SEO projects by Sudip Kumar across e-commerce, Shopify, programmatic SEO, B2B and link building.";
      path = "/projects";
    } else if (pathname.startsWith("/case-study/")) {
      const id = pathname.split("/")[2] ?? "";
      const study = caseStudies[id];
      if (study) {
        title = `${study.title} Case Study | Sudip Kumar`;
        description = `${study.title} case study (${study.industry}, ${study.duration}) by Sudip Kumar, SEO team lead.`;
        path = `/case-study/${id}`;
      } else {
        // Unknown case study: the page shows "not found", so keep it out of the index.
        title = "Case Study Not Found | Sudip Kumar";
        robots = "noindex, follow";
        path = pathname;
      }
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

    // The profile schema describes the home page only, so switch it off on other routes.
    const profileSchema = document.getElementById("profile-jsonld");
    if (profileSchema) {
      profileSchema.setAttribute("type", pathname === "/" ? "application/ld+json" : "text/plain");
    }
  }, [pathname]);

  return null;
}
