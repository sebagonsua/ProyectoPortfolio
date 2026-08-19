/* Fondo decorativo por capas (identidad del portfolio):
   aurora estática, grilla y grano (pseudo-elementos), 3 esferas animadas
   y partículas discretas. Solo las esferas animan de forma continua. */
export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg__aurora"></div>
      <span className="bg__blob bg__blob--1"></span>
      <span className="bg__blob bg__blob--2"></span>
      <span className="bg__blob bg__blob--3"></span>
      <span className="bg__particles"></span>
    </div>
  );
}
