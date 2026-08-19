import Mark3D from "../components/Mark3D.jsx";
import html5 from "../assets/media/logos/html5.svg";
import css3 from "../assets/media/logos/css3.svg";
import bootstrap from "../assets/media/logos/bootstrap.svg";
import javascript from "../assets/media/logos/javascript.svg";
import react from "../assets/media/logos/react.svg";
import csharp from "../assets/media/logos/csharp.svg";
import dotnet from "../assets/media/logos/dotnet.svg";
import sqlserver from "../assets/media/logos/sqlserver.svg";
import genexus from "../assets/media/logos/genexus.svg";
import ionic from "../assets/media/logos/ionic.svg";

function Logo({ src }) {
  return <img src={src} alt="" width="18" height="18" className="skill-chip__logo" />;
}

export default function Conocimientos() {
  return (
    <>
      <section className="page-intro">
        <h1>Conocimientos</h1>
      </section>

      <section className="gh-intro">
        <div className="gh-intro__visual" data-tilt="">
          <div className="gh-intro__halo" aria-hidden="true"></div>
          <div className="gh-intro__stage">
            <div className="gh-intro__float">
              <Mark3D variant="libro" label="Ilustración de un libro abierto" />
            </div>
          </div>
          <div className="gh-intro__pool" aria-hidden="true"></div>
        </div>

        <div className="gh-intro__text">
          <p className="gh-intro__lead">
            Lo que estudio en la facultad, lo pruebo en proyectos propios y lo aplico
            en el trabajo.
          </p>
          <p className="gh-intro__note">
            De React y JavaScript en el front a C#, .NET y SQL Server en el back.
          </p>
        </div>
      </section>

      <section className="skills reveal" aria-labelledby="skills-lenguajes">
        <h2 id="skills-lenguajes" className="section-title">Lenguajes y Tecnologías</h2>
        <ul className="skills__list" data-stagger="">
          <li className="skill-chip reveal"><Logo src={html5} />HTML</li>
          <li className="skill-chip reveal"><Logo src={css3} /><Logo src={bootstrap} />CSS · Bootstrap</li>
          <li className="skill-chip reveal"><Logo src={javascript} />JavaScript (POO)</li>
          <li className="skill-chip reveal"><Logo src={react} />ReactJS</li>
          <li className="skill-chip reveal"><Logo src={csharp} /><Logo src={dotnet} />C# · ASP.NET MVC</li>
          <li className="skill-chip reveal"><Logo src={sqlserver} />SQL Server</li>
          <li className="skill-chip reveal"><Logo src={genexus} />GeneXus</li>
          <li className="skill-chip reveal"><Logo src={ionic} />Ionic</li>
        </ul>
      </section>

      <section className="skills reveal" aria-labelledby="skills-arquitectura">
        <h2 id="skills-arquitectura" className="section-title">Frameworks y Arquitectura</h2>
        <ul className="skills__list" data-stagger="">
          <li className="skill-chip reveal">Patrones SOLID</li>
          <li className="skill-chip reveal">Arquitectura .NET</li>
          <li className="skill-chip reveal">Integración de API REST</li>
          <li className="skill-chip reveal">Análisis de sistemas</li>
          <li className="skill-chip reveal">Modelado UML</li>
        </ul>
      </section>

      <section className="skills reveal" aria-labelledby="skills-herramientas">
        <h2 id="skills-herramientas" className="section-title">Herramientas y Plataformas</h2>
        <ul className="skills__list" data-stagger="">
          <li className="skill-chip reveal">GitHub</li>
          <li className="skill-chip reveal">Postman</li>
          <li className="skill-chip reveal">Adobe Photoshop</li>
          <li className="skill-chip reveal">AWS</li>
          <li className="skill-chip reveal">Azure</li>
          <li className="skill-chip reveal">Active Directory</li>
          <li className="skill-chip reveal">MS Office</li>
        </ul>
      </section>

      <section className="education glass-card reveal" aria-labelledby="education-title">
        <h2 id="education-title" className="section-title">Educación</h2>
        <div className="education__item">
          <h3>Analista en Tecnologías de la Información</h3>
          <p>Universidad ORT Uruguay</p>
          <p className="education__meta">Marzo 2023 – en curso · Promedio 83/100</p>
        </div>
      </section>

      <section className="education glass-card reveal" aria-labelledby="education-extra-title">
        <h2 id="education-extra-title" className="section-title">Educación Complementaria</h2>
        <div className="education__item">
          <h3>Especialización en Testing</h3>
          <p>Jóvenes a Programar — Plan Ceibal</p>
          <p className="education__meta">Enero 2025 – Diciembre 2025</p>
        </div>
        <div className="education__item">
          <h3>Computación en la Nube (AWS y Azure)</h3>
          <p>Forge &amp; INEFOP + Coding Dojo</p>
          <p className="education__meta">Octubre 2023 – Febrero 2024</p>
        </div>
      </section>
    </>
  );
}
