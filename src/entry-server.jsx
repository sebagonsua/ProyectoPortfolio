/* Entry de server-side rendering: lo usa scripts/prerender.mjs en la build
   para generar el HTML estático de cada ruta (SEO sin costo en runtime). */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export { PAGES, SITE_URL, canonicalFor, JSON_LD } from "./seo.js";

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
