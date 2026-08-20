import { useEffect, useRef } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Background from "./components/Background.jsx";
import Footer from "./components/Footer.jsx";
import Inicio from "./pages/Inicio.jsx";
import Conocimientos from "./pages/Conocimientos.jsx";
import Proyectos from "./pages/Proyectos.jsx";
import Contacto from "./pages/Contacto.jsx";
import { PAGES, canonicalFor } from "./seo.js";
import { usePageEffects } from "./hooks/usePageEffects.js";

export default function App() {
  const { pathname } = useLocation();
  const firstRender = useRef(true);

  /* Título, description y canonical al navegar client-side.
     (El HTML prerenderizado ya trae los correctos de cada página.) */
  useEffect(() => {
    const page = PAGES[pathname] || PAGES["/"];
    document.title = page.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", page.description);
    document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", canonicalFor(pathname in PAGES ? pathname : "/"));

    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    /* a11y: mover el foco al contenido tras navegar */
    document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname]);

  usePageEffects(pathname);

  return (
    <>
      <a href="#main" className="skip-link">Saltar al contenido</a>
      <Header />
      <Background />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/index.html" element={<Navigate to="/" replace />} />
          <Route path="/conocimientos.html" element={<Conocimientos />} />
          <Route path="/proyectos.html" element={<Proyectos />} />
          <Route path="/contacto.html" element={<Contacto />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
