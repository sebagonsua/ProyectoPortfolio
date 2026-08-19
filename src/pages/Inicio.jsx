import { Link } from "react-router-dom";
import TypedRole from "../components/TypedRole.jsx";
import foto from "../assets/media/foto.webp";

export default function Inicio() {
  return (
    <>
      <section id="hero" className="hero" aria-labelledby="hero-title">
        <h1 className="hero__title" id="hero-title">
          Hola, soy Seba<br />
          <TypedRole />
        </h1>
        <p className="hero__subtitle">
          Bienvenido a mi portfolio. Aquí encontrarás los proyectos, tecnologías y
          experiencias que han formado mi camino en el mundo del desarrollo y la tecnología.
        </p>
        <div className="hero__actions">
          <Link className="btn btn--ghost" to="/proyectos.html">
            Ver proyectos
            <svg className="btn__icon btn__icon--arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
          <a className="btn btn--ghost" href="CvSebastianGonzalezSuarez.pdf" download>
            Descargar CV
            <svg className="btn__icon btn__icon--down" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
        </div>
      </section>

      <section className="about" aria-label="Sobre mí">
        <div className="about__card glass-card reveal">
          <div className="about__cover">
            <img src={foto} alt="Foto de Sebastián González" width="640" height="445" decoding="async" />
          </div>
          <h2>Sobre mí</h2>
          <p>
            Estudiante de Analista en Tecnologías de la Información, enfocado en desarrollo.
            Me interesa construir aplicaciones modernas y seguir creciendo profesionalmente
            en el mundo IT.
          </p>
          <hr />
          <div className="about__footer">
            <h3>Sebastián González</h3>
            <span>Analista en TI · Universidad ORT</span>
          </div>
        </div>
      </section>
    </>
  );
}
