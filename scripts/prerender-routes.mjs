// After `vite build`, writes one HTML file per route (dist/projects.html, dist/case-study/<id>.html)
// with that route's own title, description, canonical and social tags, so crawlers and link previews
// that don't run JavaScript see the right page. React still renders the full page on load.
// Keep the titles and descriptions in step with src/components/SeoHead.tsx.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SITE_URL = "https://sudipkumr.pages.dev";
const dist = process.argv[2] || "dist";
const caseStudySource = process.argv[3] || "src/pages/CaseStudy.tsx";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function readStudies() {
  const src = readFileSync(caseStudySource, "utf8");
  const re = /id:\s*"([^"]+)",\s*title:\s*"([^"]+)",\s*client:\s*"[^"]*",\s*industry:\s*"([^"]+)",\s*duration:\s*"([^"]+)"/g;
  const studies = [];
  for (const m of src.matchAll(re)) studies.push({ id: m[1], title: m[2], industry: m[3], duration: m[4] });
  // Fail the build rather than silently skip a case study whose fields moved or changed shape.
  const expected = [...src.matchAll(/^\s*id:\s*"([^"]+)",/gm)].map((m) => m[1]);
  const missing = expected.filter((id) => !studies.some((s) => s.id === id));
  if (missing.length) {
    console.error(`prerender-routes: could not read title/industry/duration for: ${missing.join(", ")}`);
    process.exit(1);
  }
  if (new Set(studies.map(s=>s.id)).size !== studies.length || studies.some(s=>!/^[a-z0-9-]+$/.test(s.id))) throw new Error("Invalid case study path");
  return studies;
}

function setTag(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html.replace("</head>", `    ${replacement}\n  </head>`);
}

function render(base, { path, title, description, h1, body }) {
  const url = `${SITE_URL}${path}`;
  let html = base;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(description)}" />`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(description)}" />`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(description)}" />`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  // Profile type, profile tags and profile schema belong to the home page only.
  html = html.replace(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="website" />`);
  html = html.replace(/\s*<meta property="profile:[^"]+"[^>]*>/g, "");
  html = html.replace(/\s*<script id="profile-jsonld"[\s\S]*?<\/script>/, "");
  // Swap the home page's plain HTML copy for this route's own heading and links.
  const main = `<main style="max-width:720px;margin:0 auto;padding:96px 24px;font-family:system-ui,-apple-system,sans-serif;line-height:1.6">
        <h1>${esc(h1)}</h1>
        <p>${esc(description)}</p>
        ${body}
        <p><a href="/">Sudip Kumar, growth marketing and AI automation</a> · <a href="/projects">All projects</a></p>
      </main>`;
  html = html.replace(/<main style=[\s\S]*?<\/main>/, main);
  return html;
}

const raw = readFileSync(join(dist, "index.html"), "utf8");
const profile = JSON.parse(readFileSync("src/profile.json", "utf8"));
const imageHost = process.env.PORTFOLIO_PREVIEW_ORIGIN || SITE_URL;
if (imageHost !== SITE_URL && !/^https:\/\/[a-z0-9-]+\.sudipkumr\.pages\.dev$/.test(imageHost)) throw new Error("Unexpected preview hostname");
const base = raw.replace(/<script id="profile-jsonld"[\s\S]*?<\/script>/, `<script id="profile-jsonld" type="application/ld+json">${JSON.stringify(profile)}</script>`)
  .replaceAll(`${SITE_URL}/og-image.png`, `${imageHost}/og-image.png`);
writeFileSync(join(dist, "index.html"),base);
const studies = readStudies();
if (studies.length === 0) {
  console.error("prerender-routes: no case studies found in " + caseStudySource);
  process.exit(1);
}

const list = `<ul>\n${studies.map((s) => `          <li><a href="/case-study/${s.id}">${esc(s.title)}</a></li>`).join("\n")}\n        </ul>`;
writeFileSync(
  join(dist, "projects.html"),
  render(base, {
    path: "/projects",
    title: "SEO Projects and Case Studies | Sudip Kumar",
    description: "SEO projects by Sudip Kumar across e-commerce, Shopify, programmatic SEO, B2B and link building.",
    h1: "SEO projects and case studies",
    body: list,
  })
);

mkdirSync(join(dist, "case-study"), { recursive: true });
for (const s of studies) {
  writeFileSync(
    join(dist, "case-study", `${s.id}.html`),
    render(base, {
      path: `/case-study/${s.id}`,
      title: `${s.title} Case Study | Sudip Kumar`,
      description: `${s.title} case study (${s.industry}, ${s.duration}) by Sudip Kumar.`,
      h1: s.title,
      body: "",
    })
  );
}
console.log(`prerender-routes: wrote projects.html and ${studies.length} case study pages`);
const routes = ["/", "/projects", ...studies.map(study => `/case-study/${study.id}`)];
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map(path => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}
</urlset>\n`);
