export default function Contacto() {
  return (
    <>
      <section className="page-intro">
        <h1>Contacto</h1>
        <p>
          ¿Tenés un proyecto en mente o una propuesta laboral? Estas son las formas más
          rápidas de encontrarme.
        </p>
      </section>

      <section className="contacto-card glass-card reveal" aria-label="Datos de contacto">
        <ul className="contacto-list" data-stagger="">
          <li className="reveal">
            <a className="contacto-item" href="mailto:sebagonsua@gmail.com">
              <span className="contacto-item__label">Email</span>
              <span className="contacto-item__value">sebagonsua@gmail.com</span>
            </a>
          </li>
          <li className="reveal">
            <a className="contacto-item" href="tel:+59892448544">
              <span className="contacto-item__label">Teléfono</span>
              <span className="contacto-item__value">+598&nbsp;92&nbsp;448&nbsp;544</span>
            </a>
          </li>
          <li className="reveal">
            <a className="contacto-item" href="https://www.linkedin.com/in/sebastiangonzalezsuarez/" target="_blank" rel="noopener noreferrer">
              <span className="contacto-item__label">LinkedIn</span>
              <span className="contacto-item__value">/in/sebastiangonzalezsuarez</span>
            </a>
          </li>
          <li className="reveal">
            <a className="contacto-item" href="https://github.com/sebagonsua" target="_blank" rel="noopener noreferrer">
              <span className="contacto-item__label">GitHub</span>
              <span className="contacto-item__value">@sebagonsua</span>
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
