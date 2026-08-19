/* Objeto 3D construido con una sola silueta: la misma máscara se pinta en tres
   capas separadas en Z (canto, cara y brillo especular). El color sale de la
   paleta, así que cualquier silueta nueva entra sin tocar el CSS.
   La variante define el archivo y la proporción: ver .mark3d--* en proyectos.css */
export default function Mark3D({ variant, label }) {
  return (
    <div className={`mark3d mark3d--${variant}`} role="img" aria-label={label}>
      <span className="mark3d__edge" aria-hidden="true"></span>
      <span className="mark3d__face" aria-hidden="true"></span>
      <span className="mark3d__gloss" aria-hidden="true"></span>
    </div>
  );
}
