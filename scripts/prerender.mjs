/* Prerender estático (SSG): genera un .html real por ruta usando el bundle
   SSR de la build. Así cada página conserva su SEO (title, description,
   canonical, Open Graph, JSON-LD) sin servidor, y React hidrata encima. */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { render, PAGES, SITE_URL, canonicalFor, JSON_LD } from "../dist-ssr/entry-server.js";

let template = readFileSync(resolve("dist/index.html"), "utf-8");

if (!template.includes("<!--app-head-->") || !template.includes("<!--app-html-->")) {
  throw new Error("El template dist/index.html no contiene los marcadores <!--app-head--> / <!--app-html-->");
}

/* CSS crítico inline: elimina el request render-blocking (Lighthouse 100).
   Se reescriben las urls de fuentes porque dejan de resolverse relativas
   al archivo CSS (dist/assets/) y pasan a resolverse desde el documento. */
const linkMatch = template.match(/<link rel="stylesheet"[^>]*href="\.\/assets\/(index-[^"]+\.css)"[^>]*>/);
if (linkMatch) {
  const css = readFileSync(resolve("dist/assets", linkMatch[1]), "utf-8")
    .replaceAll("url(./", "url(./assets/");
  template = template.replace(linkMatch[0], `<style>${css}</style>`);
}

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;");

function headFor(path, page) {
  const canonical = canonicalFor(path);
  const lines = [
    `<title>${page.title}</title>`,
    `<meta name="description" content="${esc(page.description)}">`,
    `<link rel="canonical" href="${canonical}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="Sebastián González">`,
    `<meta property="og:locale" content="es_UY">`,
    `<meta property="og:title" content="${esc(page.title)}">`,
    `<meta property="og:description" content="${esc(page.description)}">`,
    `<meta property="og:url" content="${canonical}">`,
    `<meta property="og:image" content="${SITE_URL}/media/og.png">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Sebastián González — Desarrollador Web">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(page.title)}">`,
    `<meta name="twitter:description" content="${esc(page.description)}">`,
    `<meta name="twitter:image" content="${SITE_URL}/media/og.png">`,
  ];
  if (path === "/") {
    lines.push(`<script type="application/ld+json">${JSON.stringify(JSON_LD)}</script>`);
  }
  return lines.join("\n    ");
}

for (const [path, page] of Object.entries(PAGES)) {
  const html = template
    .replace("<!--app-head-->", headFor(path, page))
    .replace("<!--app-html-->", render(path));
  writeFileSync(resolve("dist", page.file), html);
  console.log("prerender ✓", page.file);
}
