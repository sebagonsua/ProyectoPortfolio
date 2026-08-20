import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle.jsx";

const LINKS = [
  { to: "/", label: "Sobre mí" },
  { to: "/conocimientos.html", label: "Conocimientos" },
  { to: "/proyectos.html", label: "Proyectos" },
  { to: "/contacto.html", label: "Contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  /* cierra el menú móvil al navegar */
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* cierre con Escape y bloqueo del scroll de fondo con el menú abierto */
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  return (
    <header className="header">
      <div className="header__container">
        <nav className="nav" aria-label="Navegación principal">
          <Link to="/" className="logo">Sebastián González</Link>
          <div className="nav__right">
            <ul className={"nav__menu" + (open ? " is-open" : "")} id="nav-menu">
              {LINKS.map((link) => (
                <li className="nav__menu-item" key={link.to}>
                  <NavLink to={link.to} end className="nav__menu-link nav-link">
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className={"nav__scrim" + (open ? " is-open" : "")}
              hidden={!open}
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setOpen(false)}
            ></button>
            <ThemeToggle />
            <button
              className="nav__toggle"
              type="button"
              aria-expanded={open}
              aria-controls="nav-menu"
              aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              onClick={() => setOpen((value) => !value)}
            >
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
