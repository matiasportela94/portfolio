# CLAUDE.md — portfolio-v2

Portfolio personal de Matías Portela, versión 2. Reemplaza a la v1 en Angular, que sigue en `../portfolio`.
La dirección de arte y el concepto están en `DESIGN.md`: leerlo antes de tocar algo visual.

## Stack y por qué

- **Astro 7, salida estática.** El sitio es contenido + una animación firma; no hay datos dinámicos.
  Astro manda HTML y ~50 KB de JS gzip (GSAP + Lenis).
- **Sin framework de UI ni Tailwind.** Componentes `.astro` con CSS scoped y tokens en `src/styles/global.css`.
- **GSAP + ScrollTrigger + Lenis**, solo en `src/scripts/motion.ts`. Todo lo demás se anima con CSS.
- **Navegación = carga completa** con `@view-transition { navigation: auto; }`. No se usa `ClientRouter`:
  así `motion.ts` corre una vez por página y no hace falta limpiar nada entre navegaciones.

## Estructura

```
src/i18n/es.json, en.json   TODO el texto visible. en.json espeja es.json (index.ts lo fuerza por tipo)
src/i18n/index.ts           getCopy(lang) y las rutas: es en "/", en en "/en/"
src/components/Scene.astro  paisaje SVG generado por código (día/noche)
src/components/Laptop.astro laptop + mate; la pantalla es HTML real (slot)
src/components/Hero.astro   escena + laptop + nombre; contenedor [data-camera] que motion.ts escala
src/components/Home.astro   home completa (Hoy, Proyectos, Trayectoria, Formación)
src/components/Contact.astro cierre nocturno; se usa como footer en todas las páginas
src/components/ProjectCase.astro página de caso
src/pages/                  wrappers finos por idioma + 404 bilingüe
src/assets/projects/        capturas originales (PNG); Astro las pasa a webp en el build
public/cv/                  CV en es y en
public/fonts/               Switzer y Kalam self-hosted
```

Rutas: `/`, `/en/`, `/proyectos/<slug>/`, `/en/projects/<slug>/`, `/404.html`.

## Reglas e invariantes

- **Texto nuevo → clave en `es.json` y en `en.json`**, nunca hardcodeado en el template. Excepción
  consciente: los textos decorativos `aria-hidden` dentro de la pantalla del mail en `Contact.astro`.
- **Un proyecto nuevo** = un item en `work.items` de ambos JSON + sus capturas en `src/assets/projects/`.
  Las páginas de caso salen solas de `getStaticPaths`. Si falta una captura, el build falla (`lib/shots.ts`).
- **El fondo de la pantalla de la laptop (`--ground`) tiene que ser igual al fondo del sitio.** El zoom del
  hero depende de eso: cuando la pantalla cubre el viewport, la sección siguiente empieza con el mismo color.
- **Sin movimiento (`prefers-reduced-motion` o sin JS) todo queda visible y estático.** La clase `motion`
  en `<html>` la pone un script inline antes del primer paint; las animaciones cuelgan de `html.motion`.
- En `Scene.astro` todas las formas de un `<path>` tienen que ir en sentido horario (ver trampa abajo).
- No usar `transform` en CSS sobre elementos que anima GSAP (`[data-camera]`, `[data-layer]`,
  `[data-hero-copy]`): usar `translate`/`scale` individuales o dejar que GSAP lo maneje.

## Trampas que ya costaron

- **Agujeros en los árboles.** Los coihues son un solo `<path>` con tronco + elipses. Las elipses estaban
  dibujadas antihorario y el tronco horario: con `fill-rule: nonzero` la superposición daba winding 0 y
  aparecía un damero. Regla: todas las subrutas en el mismo sentido (arcos con sweep-flag 1).
- **Medir la pantalla para el zoom.** `heroCamera()` mide con `offsetLeft/offsetTop` (no con
  `getBoundingClientRect`) porque se recalcula con `invalidateOnRefresh` en cualquier punto del scroll, con la
  cámara ya transformada.
- **Popover del menú en desktop.** El `<nav popover>` se muestra en línea desde 760px pisando el estilo del UA
  (`display: flex; position: static`). Si se cambia el selector, el menú desaparece en desktop.

## Desarrollo

```bash
npm run dev       # o: npx astro dev --background (ver astro dev stop / status / logs)
npm run build     # salida en dist/
npx astro check   # tipos (incluye que en.json espeje es.json)
```

QA visual con el skill `awwwards` (capturas desktop/mobile/reduced-motion, axe, vitals):

```bash
npm run build && node <skill>/scripts/serve.mjs dist --port 4400   # en otra terminal
node <skill>/scripts/shoot.mjs http://127.0.0.1:4400/ --crawl --nav
node <skill>/scripts/audit.mjs http://127.0.0.1:4400/
```

## Estado

- Hecho: home es/en, 2 casos de estudio por idioma, 404, SEO (canonical, hreflang, OG, JSON-LD, sitemap,
  robots), QA en 1440px y 390px, reduced-motion y teclado. Audit: 0 FAIL. axe: 0 serias.
- Errores conocidos del QA headless, no del sitio: navegar al PDF del CV no "llega" (es una descarga) y
  "Transition was aborted" al volver atrás durante una view transition.
- **Pendiente: deploy.** `astro.config.mjs` apunta `site` al hosting de la v1 (`portfolio-5e185.web.app`).
  Falta decidir si la v2 reemplaza ese sitio o va a otro proyecto de Firebase, y agregar `firebase.json`
  con `"public": "dist"` (sin rewrite a index.html: es multipágina y tiene 404.html propio).
- Pendiente de confirmar con Matías: ver "Pendientes" en `DESIGN.md`.
- No probado en un teléfono real ni en Safari/Firefox (solo Chromium headless). Firefox no soporta
  `animation-timeline`: las apariciones quedan sin animar, el contenido se ve igual.
