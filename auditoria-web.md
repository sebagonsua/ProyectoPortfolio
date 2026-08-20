# Auditoría de rendimiento — 19/08/2026

Medido sobre el build de producción (`npm run build` + `vite preview`), no sobre `npm run dev`.
Lighthouse 12, Chrome headless. Perfil móvil emulado (el que usa Google para indexar) y desktop.

## Puntajes Lighthouse

| Página | Perfil | Performance | Accesibilidad | Best Practices | SEO |
|---|---|---|---|---|---|
| Inicio | Mobile | 99 → **99** | 100 | 100 | 100 |
| Inicio | Desktop | 100 → **100** | 100 | 100 | 100 |
| Proyectos | Mobile | 97 → **100** | 100 | 100 | 100 |

## Métricas (móvil)

| Métrica | Umbral | Inicio | Proyectos (antes → después) |
|---|---|---|---|
| LCP | < 2,5 s | 1,7 s | 2,3 s → **1,6 s** |
| CLS | < 0,1 | 0,001 | 0,007 |
| TBT | < 200 ms | 50 → 40 ms | 20 ms |
| FCP | < 1,8 s | 1,7 s | 1,6 s |

Lighthouse ya estaba prácticamente perfecto: **el problema del "trancado" no era la carga, era el
scroll**. Lighthouse mide cuánto tarda en aparecer la página, no cuántos frames se pierden mientras
uno la recorre. Por eso la medición que importa acá es la de abajo.

## Fluidez del scroll (fps)

Scroll continuo de 4 s con el CPU frenado 4× (simula un equipo modesto).
`frames largos` = frames que tardaron más de 32 ms, o sea saltos visibles.

| Página / viewport | Antes | Después |
|---|---|---|
| Conocimientos — móvil | 49,7 fps · 38 frames largos | **60 fps · 0** |
| Proyectos — móvil | 50,2 fps · 38 frames largos | **60 fps · 0** |
| Proyectos — desktop | 33,7 fps · 94 frames largos | **46,3 fps · 51** |
| Conocimientos — desktop | 34,3 fps · 94 frames largos | **44,8 fps · 54** |
| Inicio — desktop | 52,5 fps · 28 frames largos | **59,8 fps · 1** |

En desktop se podría llegar a ~56 fps sacando el `backdrop-filter` de las `.glass-card` (como ya se
hace en móvil), pero eso sí cambiaría el cristal de las tarjetas grandes. Queda a decisión.

## Qué se cambió

### Impacto alto

1. **`backdrop-filter` en elementos repetidos** (`src/styles/conocimientos.css:23`, `src/styles/proyectos.css:242` y `:337`).
   Cada superficie con `backdrop-filter` obliga al navegador a volver a desenfocar lo que tiene
   detrás cada vez que algo se mueve. En Conocimientos había ~30 chips, cada uno con su propio
   desenfoque. Se reemplazó por un fondo semiopaco (`--glass-flat`) que se ve prácticamente igual:
   el cristal lo siguen dando el borde, el brillo interior y la sombra.
   Lo mismo en las tarjetas de proyectos, donde encima hay una portada opaca que tapa el fondo igual.

2. **Esferas congeladas durante el scroll** (`src/hooks/usePageEffects.js`, `src/styles/base.css`).
   Mientras se scrollea se agrega `is-scrolling` al `<html>` y las esferas quedan en pausa; a los
   180 ms sin scroll vuelven a moverse. También se pausan si la pestaña pasa a segundo plano.

3. **Esferas: se dejó el `filter: blur(10px)` original** (`src/styles/base.css:553`).
   Probé reemplazarlo por una máscara radial (más barato) pero el aspecto cambiaba, así que volvió
   el desenfoque de siempre. Medido con el resto de las optimizaciones ya aplicadas: cuesta unos
   10 fps en desktop (56 → 46) y **cero en móvil** (60 fps en las dos versiones), porque en móvil ya
   no hay `backdrop-filter` que tenga que volver a leer el fondo desenfocado. Aun con el blur, el
   desktop queda muy por encima del punto de partida (33,7 fps).

4. **Sombra de los logos 3D estática** (`src/styles/proyectos.css:109`).
   El `drop-shadow` seguía la inclinación del mouse, así que se recalculaba en cada movimiento sobre
   una silueta enmascarada. Ahora la sombra es fija y el brillo especular sigue moviéndose con el
   puntero, que es lo que da la sensación de volumen. Medido: 50 → 58,8 fps en Proyectos desktop.
   Los logos se ven igual.

5. **Modo económico bajo 900 px** (`src/styles/base.css`, final).
   En móvil se apaga `backdrop-filter` en tarjetas y header, se usa fondo semiopaco y se muestra una
   esfera menos. Es donde la GPU es más débil y donde más se notaba.

6. **Portadas de proyectos redimensionadas.** Se mostraban a 361×180 px y pesaban hasta 1904 px de
   ancho. Reescaladas a 900 px: `hielo.webp` 123 KB → 38 KB, `joyeriavicar.webp` 51 → 39 KB,
   `babyapp.webp` 38 → 31 KB, `ganasoft.webp` 38 → 31 KB. LCP de Proyectos: 2,3 s → 1,6 s.

7. **Assets muertos fuera de `public/`.** `ganasoft.png` (1,6 MB), `webhielo.png` (2,1 MB),
   `github.png`, `libro2.png` y `GRUPOSIDI.png` (4,2 MB) no los usaba nadie y `public/` se copia
   entero al `dist` en cada build. Movidos a `_to_delete/`: la carpeta quedó en 356 KB.

### Impacto medio

8. **`will-change` sólo en hover** (`src/styles/base.css:685`). El halo de las tarjetas declaraba
   `will-change: transform, opacity` siempre, así que todas las tarjetas de la página quedaban
   promovidas a capa de GPU a la vez. Ahora se declara al pasar el puntero.

9. **Partículas del fondo eliminadas** (`src/components/Background.jsx`). Decisión estética, pero
   también una capa menos.

10. **Menú móvil.** Con el menú abierto el fondo ahora se oscurece (`.nav__scrim`, sin blur: se probó y quedaba raro) y el
    panel es opaco, así que no se lee el texto de atrás. Se toca el fondo y el menú se cierra; el
    scroll del cuerpo queda bloqueado mientras está abierto (`html.menu-open`), que es la parte que
    en iOS suele fallar y hace que la página se mueva por detrás del menú. Probado en viewport de
    iPhone 15 (393×852), claro y oscuro: abre, cierra por el fondo, cierra con Escape y libera el
    bloqueo al cerrar.

### Cosméticos / falsos positivos

- `unused-javascript` (~150 ms): es React Router. Partirlo en chunks por página rompería la
  hidratación del prerender y ahorraría menos de lo que costaría. Se deja.
- `uses-responsive-images` residual: las portadas quedan en 900 px para verse bien en pantallas
  retina; bajarlas más las degradaría en desktop.
- `network-dependency-tree-insight`: informativo, es la cadena normal HTML → CSS → fuentes.

## Pendiente

- El sitio sigue usando `https://TUDOMINIO.com` en canonical, OG y sitemap. Hay que cambiarlo por el
  dominio de Vercel (o el propio) para que el SEO cuente.
