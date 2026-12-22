import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";

// Used at build time by scripts/prerender-routes.mjs to write each page's full content into its HTML file.
export function renderRoute(path: string) {
  return renderToString(
    <StaticRouter location={path}>
      <AppContent />
    </StaticRouter>
  );
}
