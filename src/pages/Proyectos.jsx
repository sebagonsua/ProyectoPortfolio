import Mark3D from "../components/Mark3D.jsx";
import hielo from "../assets/media/hielo.webp";
import ganasoft from "../assets/media/ganasoft.webp";
import babyapp from "../assets/media/babyapp.webp";
import joyeriavicar from "../assets/media/joyeriavicar.webp";

export default function Proyectos() {
  return (
    <>
      <section className="page-intro">
        <h1>Proyectos</h1>
      </section>

      <section className="gh-intro">
        <div className="gh-intro__visual" data-tilt="">
          <div className="gh-intro__halo" aria-hidden="true"></div>
          <div className="gh-intro__stage">
            <div className="gh-intro__float">
              <Mark3D variant="github" label="Logo de GitHub" />
            </div>
          </div>
          <div className="gh-intro__pool" aria-hidden="true"></div>
        </div>

        <div className="gh-intro__text">
          <p className="gh-intro__lead">
            Cada proyecto de acá abajo tiene su código abierto en GitHub.
          </p>
          <p className="gh-intro__note">
            Sitios institucionales, aplicaciones web y sistemas de gestión: de GeneXus y
            .NET a React.
          </p>
          <a
            className="github-link"
            href="https://github.com/sebagonsua"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="github-link__icon"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
            </svg>
            <span>github.com/sebagonsua</span>
            <svg
              className="github-link__arrow"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7"></line>
              <polyline points="9 7 17 7 17 15"></polyline>
            </svg>
            <span className="sr-only">(se abre en una pestaña nueva)</span>
          </a>
        </div>
      </section>

      <section id="portfolio" aria-labelledby="portfolio-title">
        <h2 id="portfolio-title" className="section-title">Lo que construí</h2>
        <div className="proyectos-grid" data-stagger="">
          <article className="proyecto-card reveal">
            <div className="proyecto-card__cover">
              <img
                src={joyeriavicar}
                alt="Captura de pantalla del sitio web Joyería Vicar"
                width="1000"
                height="667"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="proyecto-card__info">
              <h3>Joyería Vicar</h3>
              <p>Sitio web para la joyería, desarrollado con HTML, JavaScript y React.</p>
              <ul className="proyecto-card__tags">
                <li>HTML</li>
                <li>JavaScript</li>
                <li>React</li>
              </ul>
            </div>
          </article>

          <article className="proyecto-card reveal">
            <div className="proyecto-card__cover">
              <img
                src={babyapp}
                alt="Captura de la aplicación Babyapp en una notebook"
                width="1056"
                height="704"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="proyecto-card__info">
              <h3>Babyapp</h3>
              <p>
                Aplicación web SPA para registrar eventos del desarrollo de un bebé.
                Desarrollada con React, Tailwind CSS y consumo de API REST. Incluye
                gráficas interactivas, filtrado de eventos por fecha e informe diario.
              </p>
              <ul className="proyecto-card__tags">
                <li>HTML</li>
                <li>JavaScript</li>
                <li>React</li>
                <li>Tailwind CSS</li>
                <li>API REST</li>
              </ul>
            </div>
          </article>

          <article className="proyecto-card reveal">
            <div className="proyecto-card__cover">
              <img
                src={ganasoft}
                alt="Pantalla de bienvenida de GanaSoft en una notebook, con un campo ganadero de fondo"
                width="1000"
                height="563"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="proyecto-card__info">
              <h3>Ganasoft</h3>
              <p>Sistema de gestión desarrollado con C# y .NET Framework.</p>
              <ul className="proyecto-card__tags">
                <li>C#</li>
                <li>.NET Framework</li>
              </ul>
            </div>
          </article>

          <article className="proyecto-card reveal">
            <div className="proyecto-card__cover">
              <img
                src={hielo}
                alt="Captura de pantalla del sitio web Fábrica de Hielos Norte"
                width="1904"
                height="909"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="proyecto-card__info">
              <h3>Fábrica de Hielos Norte</h3>
              <p>Sitio institucional con presentación de la empresa, servicios y contacto.</p>
              <ul className="proyecto-card__tags">
                <li>HTML</li>
                <li>CSS</li>
                <li>Angular</li>
              </ul>
            </div>
          </article>

          <article className="proyecto-card reveal">
            {/* TODO: reemplazar por <img> cuando llegue la captura de Grupo Sidi */}
            <div className="proyecto-card__cover proyecto-card__cover--placeholder" aria-hidden="true">
              <span>GSi</span>
            </div>
            <div className="proyecto-card__info">
              <h3>Grupo Sidi</h3>
              <p>Sitio web institucional desarrollado con HTML, JavaScript y React.</p>
              <ul className="proyecto-card__tags">
                <li>HTML</li>
                <li>JavaScript</li>
                <li>React</li>
              </ul>
            </div>
          </article>

          <article className="proyecto-card reveal">
            {/* TODO: reemplazar por <img> cuando llegue la captura del Gestor de Tickets Eventos */}
            <div className="proyecto-card__cover proyecto-card__cover--placeholder" aria-hidden="true">
              <span>GT</span>
            </div>
            <div className="proyecto-card__info">
              <h3>Gestor de Tickets Eventos</h3>
              <p>Sistema de gestión de tickets para eventos, desarrollado con GeneXus.</p>
              <ul className="proyecto-card__tags">
                <li>GeneXus</li>
              </ul>
            </div>
          </article>

          <div className="proyecto-card proyecto-card--soon reveal">
            <div className="proyecto-card__plus" aria-hidden="true">+</div>
            <p>Nuevos proyectos en camino</p>
          </div>
        </div>
      </section>
    </>
  );
}
