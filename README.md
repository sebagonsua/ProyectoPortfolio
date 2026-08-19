# Portfolio — Sebastián González

Portfolio personal construido con **React 18 + Vite + React Router**, con
**prerender estático (SSG)**: la build genera un `.html` real por página
(SEO completo sin servidor) y React hidrata encima para que la navegación
sea instantánea (client-side routing).

## Comandos

```bash
npm install      # una sola vez
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera el sitio final en dist/
npm run preview  # sirve dist/ para probar la build
```

## Publicar

Subí el contenido de `dist/` a cualquier hosting estático (GitHub Pages,
Netlify, Vercel, etc.).

Antes de publicar, reemplazá `https://TUDOMINIO.com` por tu dominio real en:

- `src/seo.js` (constante `SITE_URL`) y volvé a correr `npm run build`
- `public/robots.txt`
- `public/sitemap.xml`

## Estructura

```
index.html            → template (script de tema + favicons + marcadores SSG)
src/
  main.jsx            → entry del cliente (hidratación + router)
  entry-server.jsx    → entry SSR usado por el prerender
  App.jsx             → layout + rutas + metadatos al navegar
  seo.js              → título/description/canonical por ruta + JSON-LD
  components/         → Header, ThemeToggle, Background, Footer, TypedRole
  pages/              → Inicio, Conocimientos, Proyectos, Contacto
  hooks/              → usePageEffects (reveal, glow, header scrolled)
  styles/             → CSS por página + base (tokens, glass, fondo)
  assets/             → fuentes woff2 e imágenes (Vite las hashea)
public/               → favicons, og.png, CV, robots.txt, sitemap.xml
scripts/prerender.mjs → SSG: un .html por ruta tras la build
```

Nota: si el sitio se publica en un subpath (ej. GitHub Pages) los enlaces
funcionan igual porque el router detecta el basename; con JavaScript
deshabilitado en un subpath, los enlaces internos prerenderizados apuntan
a la raíz (limitación conocida de SPA; en dominio propio no aplica).
