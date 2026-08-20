/* Metadatos por ruta — única fuente de verdad para el prerender (build)
   y para las actualizaciones client-side al navegar. */

// ⚠️ Al publicar: reemplazá TUDOMINIO.com por tu dominio real
//    (también en public/robots.txt y public/sitemap.xml)
export const SITE_URL = "https://TUDOMINIO.com";

export const PAGES = {
  "/": {
    file: "index.html",
    title: "Sebastián González — Desarrollador Web",
    description:
      "Portfolio de Sebastián González, estudiante de Analista en Tecnologías de la Información y desarrollador web freelance en Montevideo, Uruguay.",
  },
  "/conocimientos.html": {
    file: "conocimientos.html",
    title: "Conocimientos — Sebastián González",
    description:
      "Lenguajes, frameworks y herramientas que maneja Sebastián González: HTML, CSS, JavaScript, React, C#, SQL Server, GeneXus y más.",
  },
  "/proyectos.html": {
    file: "proyectos.html",
    title: "Proyectos — Sebastián González",
    description:
      "Proyectos web desarrollados por Sebastián González: sitios institucionales y aplicaciones SPA con React, Tailwind CSS y APIs REST.",
  },
  "/contacto.html": {
    file: "contacto.html",
    title: "Contacto — Sebastián González",
    description: "Contactá a Sebastián González por email, teléfono, LinkedIn o GitHub.",
  },
};

export function canonicalFor(path) {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sebastián González",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/media/og.png`,
  jobTitle: "Desarrollador Web",
  description:
    "Estudiante de Analista en Tecnologías de la Información y desarrollador web freelance.",
  email: "mailto:sebagonsua@gmail.com",
  telephone: "+59892448544",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Montevideo",
    addressCountry: "UY",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Universidad ORT Uruguay",
  },
  sameAs: [
    "https://www.linkedin.com/in/sebastiangonzalezsuarez/",
    "https://github.com/sebagonsua",
  ],
};
