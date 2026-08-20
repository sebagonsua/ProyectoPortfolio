import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles/base.css";
import "./styles/inicio.css";
import "./styles/conocimientos.css";
import "./styles/proyectos.css";
import "./styles/contacto.css";

/* Detecta el basename para que el router funcione tanto en un dominio
   propio (/) como en un subpath tipo GitHub Pages (/Portfolio/). */
const PAGE_FILE = /(?:index|conocimientos|proyectos|contacto)\.html$/;

/* si se entra por /index.html, se normaliza la url antes de montar:
   si no, el router redirige durante la hidratación y React descarta el HTML */
if (/index\.html$/.test(window.location.pathname)) {
  window.history.replaceState(
    null,
    "",
    window.location.pathname.replace(/index\.html$/, "") + window.location.search + window.location.hash
  );
}

const basename =
  window.location.pathname.replace(PAGE_FILE, "").replace(/\/+$/, "") || "/";

const rootEl = document.getElementById("root");
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

/* Las páginas llegan prerenderizadas desde la build → hidratar.
   En dev (vite) el root está vacío → render normal. */
if (rootEl.firstElementChild) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
