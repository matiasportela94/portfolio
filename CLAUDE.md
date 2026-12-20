# CLAUDE.md — portfolio

Portfolio personal de Matías Portela, versión 2 (Astro). Reemplazó a la v1 en Angular, que quedó en la rama
`v1-angular` de este repo.
La dirección de arte y el concepto están en `DESIGN.md`: leerlo antes de tocar algo visual.

**Ramas:** `main` = la web publicada. Une la historia de la v1 (Angular) con la de la v2, que se armó en la
carpeta `../portfolio-v2` (ramas `main` con escena SVG, `hero-pintado` y `correcciones`; la carpeta se borró
el 2026-12-20, su historia está acá). `v1-angular` = la
v1 completa, como estaba antes del reemplazo.

## Stack y por qué

- **Astro 7, salida estática.** El sitio es contenido; no hay datos dinámicos. ~1 KB de JS gzip
  (el reloj de la sección Hoy, el cierre del menú y la carga del video del hero). Los popovers (menú, CV) son nativos.
- **Sin framework de UI ni Tailwind.** Componentes `.astro` con CSS scoped y tokens en `src/styles/global.css`.
- **Todo el movimiento es CSS** (en esta rama no hay GSAP ni Lenis).
- **Navegación = carga completa** con `@view-transition { navigation: auto; }`. No se usa `ClientRouter`:
  los scripts corren una vez por página y no hace falta limpiar nada entre navegaciones.

## Estructura

```
src/i18n/es.json, en.json   TODO el texto visible. en.json espeja es.json (index.ts lo fuerza por tipo)
src/i18n/index.ts           getCopy(lang) y las rutas: es en "/", en en "/en/"
src/components/Header.astro barra absoluta, sin nombre (alineada a la derecha); prop overlay = blanca con
                            botones de vidrio sobre ilustración
src/components/Hero.astro   hero fijo (sticky): ilustración + video encima + texto + notificaciones (en el
                            plano de la laptop) + píldora; el contenido y la barra se difuminan al bajar
src/components/Home.astro   home completa (Hoy, Proyectos, Cómo trabajo, Trayectoria) + reloj; todas las
                            secciones van en .rise, que sube sobre el hero con un PixelEdge arriba; tokens
                            --cell/--band/--overlap/--lag. Fija la barra en la home
src/components/PixelEdge.astro borde de cuadrados con 8 patrones (flip = denso arriba); quien lo usa pone la
                            posición y la línea de tiempo de los patrones. Lo usan .rise (Home) y el cierre
src/components/CvMenu.astro botón "Descargar CV" con popover de dos PDF; se usa en el hero y en contacto
src/components/Contact.astro cierre al atardecer; se usa como footer en todas las páginas
src/components/ProjectCase.astro página de caso
src/pages/                  wrappers finos por idioma + 404 bilingüe
src/assets/projects/        capturas originales (PNG); Astro las pasa a webp en el build
src/assets/hero/            ilustraciones generadas con Figma AI (prompts en DESIGN.md)
public/cv/                  solo los dos CV enlazados (Lead y Software Engineer, en inglés): todo public/ se publica
public/fonts/               self-hosted: Jersey 25 (títulos h1/h2), Space Grotesk (subtítulos h3) y Switzer (texto)
public/video/hero.mp4       video del hero, versión web (~1,4 MB)
assets-src/                 fuera de git: original del video de Veo y export de LinkedIn (solo datos)
```

Rutas: `/`, `/en/`, `/proyectos/<slug>/`, `/en/projects/<slug>/`, `/404.html`.

## Reglas e invariantes

- **Texto nuevo → clave en `es.json` y en `en.json`**, nunca hardcodeado en el template. Excepción
  consciente: los textos decorativos `aria-hidden` dentro de la pantalla del mail en `Contact.astro`.
- **Si cambia la ilustración o el video del hero, hay que volver a medir las cuatro esquinas** de la pantalla
  de la laptop (`quad` en `Hero.astro`, en píxeles de la imagen de 1536×864). Las notificaciones toman de
  ahí su inclinación.
- **El video del hero se procesa así** (ffmpeg; el original queda en `assets-src/`, ignorado por git):
  `ffmpeg -i assets-src/hero-veo-original.mp4 -filter_complex "[0:v]split[a][b];[a]trim=start=1,setpts=PTS-STARTPTS[main];[b]trim=0:1,setpts=PTS-STARTPTS[head];[main][head]xfade=transition=fade:duration=1:offset=<duración-2>,format=yuv420p[v]" -map "[v]" -an -c:v libx264 -preset slow -crf 28 -movflags +faststart public/video/hero.mp4`.
  El fundido final cierra el loop. Playwright con su Chromium no reproduce H.264: para probar el video usar
  `chromium.launch({ channel: 'chrome' })`.
- **Un proyecto nuevo** = un item en `work.items` de ambos JSON + sus capturas en `src/assets/projects/`.
  Las páginas de caso salen solas de `getStaticPaths`. Si falta una captura, el build falla (`lib/shots.ts`).
- **Texto blanco sobre ilustración siempre con velo** (`::before` con gradiente). El cielo de la imagen es
  claro: sin velo, el lead no pasa AA.
- **Las páginas que arrancan con ilustración pasan `overlay` a `Base`** (home, 404); las de caso no.
- **Sin movimiento (`prefers-reduced-motion` o sin JS) todo queda visible y estático.** La clase `motion`
  en `<html>` la pone un script inline antes del primer paint; las animaciones cuelgan de `html.motion`.

## Trampas que ya costaron

- **El minificador rompe las animaciones atadas al scroll.** Si `animation: …` y `animation-timeline: …`
  quedan en la misma regla, el build las funde en un solo `animation` con el timeline adentro, y Chrome
  descarta la declaración entera: la animación no corre y no hay error. Pasó con el borde pixelado y con la
  checklist del proceso. El timeline va en una regla aparte, más específica
  (`:global(html.motion) :global(body) .x { animation-timeline: … }`). Para verificar: en el navegador,
  `getComputedStyle(el).animationName` no tiene que ser `none`.
- **Con el hero sticky, su `view()` no avanza** (queda quieto en pantalla). Las animaciones del hero y del
  borde usan `scroll(root)` con rangos en `svh`.
- **Todo lo que va debajo del hero tiene que estar dentro de `.rise`** (fondo opaco, z-index 2): una sección
  afuera dejaría ver el hero fijo a través. La barra fija (z 1) queda entre el hero (z 0) y `.rise`. El cierre
  (`Contact`, footer fuera de `.rise`) también lleva z-index 2: sin eso la barra fija se veía encima del atardecer.
- **Ningún link puede apuntar a un elemento del hero.** Como es sticky, su posición "actual" al final de la
  página es el final de `main` (Trayectoria): "Volver arriba" con `#top` como id del hero llevaba ahí. Ahora
  no hay `id="top"`: un link a `#top` sin destino va al principio del documento (comportamiento del HTML).

- **El título grande del caso se ajusta a su palabra más larga.** Jersey 25 a `--t-display` (192px) hacía
  que "Latinoamericano" desbordara la página desde 1024px. `ProjectCase` pasa `--chars` (letras de la palabra
  más larga) y el CSS usa `min(--t-display, ancho útil / (chars × 0.5))`; lo mismo en "Siguiente proyecto".
  Si cambia la fuente de los títulos, recalcular el 0.5 (Jersey mide ~0.43em por letra).

- **Lo que solo hace falta con movimiento va en la regla de `html.motion`.** Un desplazamiento del borde
  pensado para la versión animada, puesto fuera de esa regla, empujó la notificación del hero encima de los
  botones en el celular con movimiento reducido.

- **Popover del menú en desktop.** El `<nav popover>` se muestra en línea desde 860px pisando el estilo del UA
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

- Hecho: home es/en, 4 casos de estudio por idioma (Bristol y Anthony en línea; Ritmo y Hotel
  Latinoamericano en desarrollo), 404, SEO (canonical, hreflang, OG, JSON-LD, sitemap,
  robots), QA en 1440px y 390px, reduced-motion y teclado. Audit: 0 FAIL. axe: 0 serias.
- Peso de la home: ~925 KB, casi todo imágenes (webp, lazy salvo el hero).
- `shoot.mjs --nav` se cuelga en `/en/`: elige como primer link interno el PDF de un CV, que está dentro del
  popover cerrado. Correr el crawl sin `--nav`.
- El audit avisa que "Los dos CV están en inglés." se repite: son los dos menús de CV (hero y contacto).
- Errores conocidos del QA headless, no del sitio: navegar al PDF del CV no "llega" (es una descarga) y
  "Transition was aborted" al volver atrás durante una view transition (aparece de forma intermitente).
- **Deploy:** Firebase Hosting, proyecto `portfolio-5e185` (`npm run build && firebase deploy --only hosting`).
  `firebase.json` sirve `dist` sin rewrite a index.html: es multipágina y Firebase usa el `404.html` propio.
  `/_astro/**` lleva caché inmutable (nombres con hash). `matiasportela.dev` ya está conectado al hosting
  (viene de la v1), así que cada `firebase deploy` sale directo al dominio; también responde en
  `portfolio-5e185.web.app`. Pushear `main` no despliega: no hay CI.
- Pendiente de confirmar con Matías: ver "Pendientes" en `DESIGN.md`.
- No probado en un teléfono real ni en Safari/Firefox (solo Chromium headless). Firefox no soporta
  `animation-timeline`: las apariciones quedan sin animar y la checklist del proceso aparece ya tildada.
  Sin anchor positioning, el menú de CV se abre centrado en la pantalla.
