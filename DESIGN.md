# DESIGN.md — Portfolio v2

## Brief

- **Quién:** Matías Portela, ingeniero de software full stack y tech lead (Interaxa), freelance desde 2017. Datos tomados de sus CV (`public/cv/`).
- **Dónde:** no es parte del mensaje (decisión de Matías, 2026-12-20). El texto no habla de dónde vive sino de que
  trabaja en remoto, en dos idiomas, con equipos de cualquier país. Las ilustraciones (lago, montañas, mate)
  quedan como identidad visual; en los textos no se nombran la Patagonia ni Río Negro, y los alt describen la
  imagen sin nombrar el lugar. La sección Sobre mí no tiene reloj ni saludo (Matías los sacó el 2026-12-20: no
  decían nada de él). Su texto es el "about" de LinkedIn (en inglés tal cual, en español traducido) sin la
  frase de los números, que van a los recuadros. Los tres salen del CV Lead y van en tres niveles: número, qué
  mejoró y dónde o cómo ("Resultados en proyectos reales" arriba). Se descartó un tooltip: en el celular no
  hay hover y el dato quedaba escondido. −85% tiempo de atención (handling time) con integraciones en Genesys
  Cloud; −50% tiempo de desarrollo en la plataforma de segmentación (monolito modular); −90% respuesta de la
  autorización con caché, de ~700 a ~80 ms (88,6%, redondeado como en el "about" de LinkedIn). "9+ años" se
  sacó: es experiencia, no un resultado. En desktop van en una columna a la derecha que arranca a la altura del
  título (el párrafo queda en 60ch para leerse bien; estirarlo daba líneas de ~130 caracteres). Ojo: en
  Chromium headless a 1440px el título pasa a 3 líneas (4 en inglés) por la columna; en el navegador de
  Matías entra en 2 y así lo aprobó. Pendiente: entender esa diferencia (¿zoom o escala de pantalla?).
- **Para quién:** recruiters y clientes que buscan trabajo remoto (ES y EN).
- **Qué tiene que lograr el sitio:** que lo contraten o le escriban. Que se vean sus productos (Bristol
  y Anthony en línea; Ritmo y Hotel Latinoamericano en desarrollo), cómo trabaja y la trayectoria.
- **No es un CV.** Decisión de Matías: el sitio cuenta qué hace y cómo trabaja; el detalle (empleos,
  estudios, certificaciones, idiomas) vive en los PDF. Por eso no hay sección de formación ni lista de
  experiencia, y "Descargar CV" ofrece los dos PDF (Project Lead y Software Engineer, ambos en inglés).
- **Inspiración:** cofounder.co (escena ilustrada a pantalla completa + UI de producto en ventanas planas,
  badges "Live", feed de actividad), llevado al bosque y la cordillera.

## Rama `hero-pintado` (esta versión)

`main` tiene la primera versión: escena SVG generada por código y zoom con GSAP a la pantalla de la laptop.
A Matías le resultó "rara"; esta rama sigue mucho más de cerca la referencia de cofounder.co.

```
Idea:        Una mañana de trabajo en un deck frente al lago patagónico, contada como una app.
Referencia:  hero de cofounder.co: ilustración pintada a sangre, texto blanco arriba a la izquierda,
             botones de vidrio azul, notificaciones de vidrio a la derecha, píldora abajo al centro.
Firma:       La laptop de la ilustración tiene código en pantalla (VS Code oscuro); las notificaciones
             son hechos reales (Bristol en línea, Anthony por salir, project lead en Interaxa).
Cierre:      el mismo deck al atardecer, con la laptop todavía abierta ("Hablemos.").
             En desktop el texto arranca a ~un cuarto de la altura (`26svh`) y "Hablemos." va a ~100px:
             arriba de todo y a 144px dejaba la mitad de abajo vacía y pesaba demasiado; centrado quedaba
             demasiado abajo. Matías eligió el punto medio (2026-12-20). En el celular queda arriba: la laptop ocupa la mitad de abajo.
```

### Ilustraciones (`src/assets/hero/`)

Generadas con Figma AI (`generate_image`, modelo gpt-image-2.5-flare) en el archivo de Figma
"Portfolio v2 - hero pintado" del equipo de Matías. Estilo común en todos los prompts: *"Hand-painted anime
background art, lush and highly detailed painterly illustration…, no people, no text, no logos"*.

| Archivo | Uso | Clave del prompt |
|---|---|---|
| `patagonia-day.png` | hero | deck de lenga, lago turquesa, cordillera, arroyo con lupinos, laptop con VS Code oscuro, mate y termo; tercio superior izquierdo libre para el título |
| `patagonia-dusk.png` | contacto y 404 | el mismo deck al atardecer con alpenglow, laptop con código, mate, termo y farol |
| `path-sea.png` | trayectoria 1 | costa de Mar del Plata, cuaderno de arquitectura sobre un muro |
| `path-city.png` | trayectoria 2 | escritorio con código frente a una ciudad al anochecer |
| `path-mountain.png` | trayectoria 3 | cabaña junto al lago con laptop y mate en el porche |

Para cambiar una: regenerarla con el mismo estilo de prompt y respetar dónde queda la laptop (el texto
y las notificaciones del hero están ubicados en función de eso). La primera versión del hero tenía un
paisaje en la pantalla; se regeneró a pedido de Matías para que muestre código.

### Sistema

- **Tipografía (decidida con Matías el 2026-12-20, en tres pasos):** tres fuentes, una por rol.
  - **Jersey 25** (Google Fonts, pixel) en los títulos h1/h2, el nombre grande de "Siguiente proyecto" y el
    "404". Rima con el borde pixelado. Primero fue solo la marca (reemplazó a Gambetta) y después pasó a todos
    los títulos. Solo tiene peso 400 (`font-synthesis: none`, sin negrita falsa) y es chica para su tamaño
    nominal: los títulos van ~30% más grandes que con una fuente normal. Interletrado 0.01em, nunca negativo.
  - **Space Grotesk** (Google Fonts, variable) en los subtítulos h3 (nombres de proyecto, pasos de
    Trayectoria, pasos de Cómo trabajo). Se eligió frente a Inter (casi igual a Switzer, no sumaba) e IBM Plex
    Sans (fría para las ilustraciones): su origen mono rima con la pixel. También va en las etiquetas chicas en
    mayúsculas de Cómo trabajo, que antes usaban la monoespaciada del sistema (Consolas/SF Mono: una cuarta
    fuente distinta en cada sistema operativo). No se usa ninguna fuente del sistema.
  - **Switzer** para el texto corrido.
- **Botones:** rectángulo de 10px (como la referencia). Claro `#f6f7f6` para la acción principal, vidrio
  oscuro para la secundaria. En la barra, vidrio azul `rgb(52 120 215 / .58)` sobre la ilustración.
- **Notificaciones:** `.notice` en `global.css`, vidrio claro con blur y el ícono de la montaña.
- **Legibilidad:** texto blanco sobre cielo claro necesita velo: gradiente radial azul detrás del texto
  del hero y gradiente violeta a la izquierda en el cierre.
- **Movimiento:** solo CSS (entrada del título, notificaciones escalonadas, pulso del punto verde,
  apariciones por scroll). Sin GSAP ni Lenis en esta rama.
- **Teléfono:** la imagen se corre (`object-position` 72%) para dejar la laptop a la vista; queda una sola
  notificación, sobre el deck, arriba de la píldora.

Secciones de la home: Sobre mí (`#now`: ventana de app con el texto "about" de LinkedIn y tres resultados), Trayectoria, Cómo trabajo,
Proyectos, Contacto. Trayectoria se subió debajo de Sobre mí el 2026-12-20 (quién soy → cómo llegué → cómo
trabajo → qué construí); al final quedaba como apéndice. Se probó sumar a los dos primeros pasos el
Bachillerato Internacional, el intercambio y el detalle de Globant/Accenture: Matías prefirió los textos
originales (más cortos). El tercero ("2023 a hoy") sí quedó con el rol en Interaxa y "sigo capacitándome en nuevas tecnologías".

Barra: pocos botones a propósito (pedido de Matías, 2026-12-20): **Sobre mí** (lleva a `#now`), **Cómo trabajo**,
el cambio de idioma y **Escribime**, que va al cierre de la home (`/#contact`) en vez de abrir el mail.
Proyectos ya está en el hero ("Ver proyectos" y la píldora) y Trayectoria se llega bajando. **Sin nombre en la
barra**: quien llega ya sabe de quién es el sitio, y el nombre está en la bajada del hero ("Soy Matías
Portela…"). Desde las páginas de caso se vuelve con "Todos los proyectos" y los botones de la barra.

### Del hero a "Sobre mí": hero fijo y secciones que suben

Pedidos de Matías sobre una referencia de cofounder.co. Todo lo que se ve al entrar (ilustración, textos,
botones, notificaciones, píldora y barra de arriba) queda fijo: el hero es `position: sticky` y la barra
`position: fixed` (solo en la home). Las secciones de abajo, envueltas en `.rise`, suben por encima con el
scroll normal, con un techo pixelado de cuadrados del color del fondo. Nada del hero se mueve.

- Con cada giro de la rueda, el contenido del hero y la barra (no la imagen) quedan un poco más
  transparentes y borrosos. Es leve a propósito: llega a 55 % de opacidad y 2px de desenfoque a lo largo de
  una pantalla de scroll (`scroll(root)`).
- El primer giro solo difumina; el corte entra en el segundo. `.rise` arranca `--lag + --band` debajo del
  pie del hero.
- El borde tiene 8 patrones de cuadrados que se turnan cada 12svh de scroll, así los cuadrados parecen
  moverse. Salen de semillas fijas en el frontmatter de `Home.astro`.
- La junta entre la última sección y el cierre ("Hablemos") lleva el mismo borde, dado vuelta: el fondo
  claro se deshace en cuadrados sobre el atardecer (pedido de Matías). Sus patrones se turnan mientras el
  cierre entra en pantalla (`view-timeline: --contact`). Como el cierre es el footer de todas las páginas,
  también aparece en las de proyecto.
- Sin movimiento o sin scroll-driven animations (Firefox), el hero igual queda fijo, pero sin difuminado,
  con un solo patrón, el borde montado sobre el pie del hero (`--overlap`) y la píldora subida para no
  quedar tapada (`--edge-offset`).

### Hero animado (video de Veo)

Pedido de Matías: que la ilustración se mueva (cascada, arroyo, hojas del árbol de la derecha, bosque
lejano) y que en la laptop se esté escribiendo código. Lo generó Matías con Veo 3.1 (de imagen a video)
desde el chat de Weave, con la imagen del hero como primer cuadro. El encuadre coincide con la imagen.

- **La pantalla de la laptop es la del video.** El código cambia solo, ilegible como el resto de la pintura.
  Hubo una versión con código de Anthony legible tipeado por encima (homografía sobre la pantalla); Matías
  eligió el del video, más integrado.
- **El original** (720p, 10 s, 8,2 MB, con audio) está en `assets-src/hero-veo-original.mp4`, fuera de git.
  En `public/video/hero.mp4` va la versión web: sin audio, H.264 CRF 28, `faststart`, ~1,4 MB. El loop se
  cierra con un fundido de 1 s del final hacia el segundo 1 (el original no termina igual que empieza).
  Comando en `CLAUDE.md`.
- **Carga:** la imagen sigue siendo el LCP y lo que se ve primero. El script pone el `src` del video y lo
  muestra con un fundido cuando empieza a reproducirse. No carga con movimiento reducido, sin JS ni con
  ahorro de datos. Se pausa cuando las secciones terminan de tapar el hero.
- Es 720p: en pantallas grandes se ve un poco más suave que la imagen. Si se regenera, pedir 1080p.

Prompt usado (Veo 3.1 Image to Video, 8 s, 16:9, sin audio):

> Locked-off static camera, a living painting. Hand-painted anime background art, keep the exact
> composition, colors and every object in place. Only subtle natural ambient motion: the waterfall on the
> left flows continuously with white foam, the clear stream water ripples and sparkles over the stones, the
> leaves of the big tree on the right edge rustle gently in a light breeze, the distant pine forest sways
> very slightly, clouds drift very slowly, sunlight dapples softly on the wooden deck. The laptop, mate,
> thermos, tray and deck stay completely still. Seamless calm loop.

Negativo: camera movement, zoom, pan, dolly, people, hands, text, new objects, morphing, flicker, laptop
moving, style change.

### Notificaciones del hero

Se apilan como en un teléfono y salen de la laptop (pedidos de Matías). Primero aparece "Project lead en
Interaxa" justo arriba de la pantalla; después "Anthony" debajo, empujándola hacia arriba; al final
"Bristol" debajo de las dos, empujando a ambas. Cada una sube desde la pantalla con fundido y un desenfoque
que se va. La pila está anclada abajo a la derecha: la ranura de cada tarjeta se abre (`grid-template-rows`
de 0fr a 1fr) y eso empuja a las de arriba. La ranura cerrada mide 0 porque la tarjeta va dentro de un
`.slot__in` sin relleno ni margen.

Son chicas (18rem) y están en el plano de la pantalla, prolongado hacia arriba: la pila se apoya sobre el
borde superior y no sobre la pantalla misma, porque ahí el borde de abajo, más inclinado, les daba otro
ángulo (primer intento, que Matías vio torcido). La homografía (`matrix3d`) sale de las cuatro esquinas de
la pantalla medidas a mano sobre la imagen de 1536×864. La esquina de abajo a la derecha, alineada con el borde derecho de la tapa (pedido de Matías), se ubica sobre la
imagen con la misma cuenta que `object-fit: cover` (`--ax`, `--ay`), así acompaña a la laptop en cualquier
ancho. Una primera versión entraba desde el borde derecho con rebote, estilo macOS, y se sentía agresiva. En
el celular no se muestran (pedido de Matías): solo en pantallas de más de 860px.

### Cómo trabajo (`#process`)

Va antes de Proyectos (pedido de Matías): primero cómo trabajo, después lo que salió de eso.

Línea de tiempo pedida por Matías sobre una referencia tipo "agent workflow": una línea azul que une
etiquetas en píldora, y debajo de cada una algo distinto. Cuatro pasos, no más de cinco:

1. **Entender el negocio**: una tarjeta "Notas · primera charla" con lo que sale de escuchar: problema,
   pregunta clave y cómo sabremos que funcionó (se conecta con "Objetivo y cómo se mide" del paso 2).
   Historia: una burbuja suelta con botón de enviar (se leía como cita); después dos globos de chat
   cliente/yo, que Matías descartó el 2026-12-20: pesaban más que el texto del paso, terminaban en una
   pregunta y parecían un chat cualquiera.
2. **Diseñar la solución**: checklist en píldoras que se van tildando a medida que la lista sube por la
   pantalla (todas miran la línea de tiempo de la lista, `view-timeline: --checks`, para que el escalonado
   se note; sin movimiento quedan todas tildadas).
3. **Construir e iterar**: lista en mono con ícono de ciclo.
4. **Deploy productivo**: Anthony en un teléfono (la landing nueva, en producción). Reemplaza a una
   terminal con `git push`: mejor mostrar el resultado real que el comando.

En escritorio la línea arranca arriba en el primer paso y baja en curva a la fila de los demás (dos
pseudo-elementos con borde y radio, detrás de las píldoras con `z-index: -1` + `isolation`). En el
teléfono es vertical, a la izquierda.

### Anthony (antes Chef Control)

El producto se renombró a Anthony. Las capturas salen de la landing que va a producción
(`chefcito/docs/design-examples/awwwards/landing-vfinal-anthony-axonometric`), tomadas con Playwright
sirviendo la carpeta `awwwards/` entera: la landing carga CSS y JS de `../landing-vfinal-shared/`, y
servida sola se ve sin estilos. En línea en https://www.anthonychef.com/ . Si un producto no tiene URL
pública, `liveUrl` va vacío: la tarjeta dice "En desarrollo" y no hay botón "Abrir sitio".

Pedido de Matías: además de la landing nueva, el caso muestra pantallas del panel viejo de Chef Control
(`anthony/app-*.png`, con "(versión anterior)" en el epígrafe) para tener más material. Se reemplazan
cuando haya capturas del panel nuevo.

### Ritmo y Hotel Latinoamericano (en desarrollo)

Se sumaron el 2026-12-20, después de Bristol y Anthony (primero lo que está en línea).

- **Ritmo:** la app real es `ritmo-desarrollo` (Expo), pero sin cuenta arranca vacía. Las capturas salen del
  prototipo (`ritmo-prototype`, `node server.mjs`, puerto 4173), que tiene los perfiles de ejemplo Alex y
  Sofía y es el diseño aprobado. El texto del caso lo aclara. Para regenerarlas: entrar como Alex
  (`[data-welcome=alex]`), recorrer `[data-screen=…]` y ocultar `#toast`.
- **Hotel Latinoamericano:** `hoteleria` (Angular + Spring Boot + PostgreSQL en Docker), solo local. El panel
  vacío no lucía: Matías aprobó cargar en la base de desarrollo local 7 habitaciones, tarifas por temporada,
  7 reservas con nombres ficticios y un bloqueo, por la API del panel. El texto aclara que las reservas son de
  ejemplo. Al capturar se oculta el aviso "Instalación de desarrollo". Matías aprobó mostrar la marca del hotel.

### Paleta (tokens en `src/styles/global.css`)

| Rol | Hex | De dónde sale |
|---|---|---|
| ground | `#f3f5f2` | nieve con sombra; también el fondo de la pantalla de la laptop |
| surface | `#ffffff` | ventanas y tarjetas |
| ink | `#14211c` | verde casi negro del bosque de cipreses |
| muted | `#53635c` | liquen sobre la piedra (AA sobre ground: 5.8:1) |
| line | `rgb(20 33 28 / .12)` | líneas finas |
| accent | `#c23a22` | flor de notro (ciruelillo). Uso escaso: `$` del prompt, primer punto del feed, focus, hover |
| night | `#0b1412` | el lago de noche |

## Pendientes

- Capturas del panel nuevo de Anthony, para reemplazar las de la versión anterior.
- GitHub: no figura en los CV, no se inventó. LinkedIn sí (contacto y JSON-LD).
- En `public/cv/` solo van los dos CV que el sitio enlaza: todo lo que esté en `public/` se publica con el
  deploy. El export de LinkedIn (solo fuente de datos) vive en `assets-src/`, ignorado por git.
