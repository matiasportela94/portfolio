# DESIGN.md — Portfolio v2

## Brief

- **Quién:** Matías Portela, ingeniero de software full stack y tech lead (Interaxa), freelance desde 2017. Datos tomados de sus CV (`public/cv/`).
- **Dónde:** Río Negro, Patagonia argentina. El lugar es parte del mensaje: ahí vive y crece como persona y
  como desarrollador.
- **Para quién:** recruiters y clientes que buscan trabajo remoto (ES y EN).
- **Qué tiene que lograr el sitio:** que lo contraten o le escriban. Que se vean sus dos productos (Bristol,
  en línea, y Anthony, por salir), cómo trabaja y la trayectoria.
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

- **Tipografía:** Gambetta (Fontshare, serif) solo para el nombre en la barra, como el logo de la
  referencia. Switzer para todo lo demás; títulos sobre ilustración en 500, no 600.
- **Botones:** rectángulo de 10px (como la referencia). Claro `#f6f7f6` para la acción principal, vidrio
  oscuro para la secundaria. En la barra, vidrio azul `rgb(52 120 215 / .58)` sobre la ilustración.
- **Notificaciones:** `.notice` en `global.css`, vidrio claro con blur y el ícono de la montaña.
- **Legibilidad:** texto blanco sobre cielo claro necesita velo: gradiente radial azul detrás del texto
  del hero y gradiente violeta a la izquierda en el cierre.
- **Movimiento:** solo CSS (entrada del título, notificaciones escalonadas, pulso del punto verde,
  apariciones por scroll). Sin GSAP ni Lenis en esta rama.
- **Teléfono:** la imagen se corre (`object-position` 72%) para dejar la laptop a la vista; queda una sola
  notificación, sobre el deck, arriba de la píldora.

Secciones de la home: Hoy (ventana de app con reloj, un párrafo y cuatro números), Proyectos, Cómo trabajo,
Trayectoria, Contacto.

### Del hero a "Hoy": borde pixelado que sube

Pedido de Matías sobre una referencia de cofounder.co (la ilustración se deshace en cuadrados del color del
fondo). Al cargar se ve solo la ilustración. El primer giro de la rueda no muestra el corte: la ilustración
queda fija (`position: sticky`) durante `--lag` (22svh) y en ese tramo el contenido del hero (textos, botones,
notificaciones, píldora; no la imagen) se vuelve transparente y se desenfoca. Recién después la sección Hoy
sube con su techo pixelado pegado y el corte pasa por encima del hero: arranca bajada `--band + --overlap` y
llega a su lugar justo cuando el hero termina de salir (`view-timeline: --hero`, rango `exit`). El borde
tiene 8 patrones de cuadrados que se turnan a lo largo de ese recorrido (uno por octavo), así con cada giro
de la rueda los cuadrados cambian y parecen moverse. Por eso el corte va un poco más rápido que el
scroll, pero la distancia entre el corte y la ventana no cambia (la primera versión movía solo la cortina y
esa distancia crecía mientras se bajaba). La sección se monta sobre el pie del hero (`margin-top:
-var(--overlap)`). Sin movimiento o sin soporte de scroll-driven animations, el borde queda fijo al pie del
hero, se ve un solo patrón, el contenido del hero no se difumina y la píldora sube para no quedar tapada
(`--edge-offset`). Los patrones salen de semillas fijas en el frontmatter de `Home.astro`.

### Cómo trabajo (`#process`)

Línea de tiempo pedida por Matías sobre una referencia tipo "agent workflow": una línea azul que une
etiquetas en píldora, y debajo de cada una algo distinto. Cuatro pasos, no más de cinco:

1. **Entender el negocio**: burbuja blanca con una frase de cliente y botón de enviar.
2. **Diseñar la solución**: checklist en píldoras que se van tildando a medida que la lista sube por la
   pantalla (todas miran la línea de tiempo de la lista, `view-timeline: --checks`, para que el escalonado
   se note; sin movimiento quedan todas tildadas).
3. **Construir e iterar**: lista en mono con ícono de ciclo.
4. **Deploy productivo**: terminal oscura.

En escritorio la línea arranca arriba en el primer paso y baja en curva a la fila de los demás (dos
pseudo-elementos con borde y radio, detrás de las píldoras con `z-index: -1` + `isolation`). En el
teléfono es vertical, a la izquierda.

### Anthony (antes Chef Control)

El producto se renombró a Anthony. Las capturas salen de la landing que va a producción
(`chefcito/docs/design-examples/awwwards/landing-vfinal-anthony-axonometric`), tomadas con Playwright
sirviendo la carpeta `awwwards/` entera: la landing carga CSS y JS de `../landing-vfinal-shared/`, y
servida sola se ve sin estilos. En línea en https://www.anthonychef.com/ . Si un producto no tiene URL
pública, `liveUrl` va vacío: la tarjeta dice "Próximamente" y no hay botón "Abrir sitio".

Pedido de Matías: además de la landing nueva, el caso muestra pantallas del panel viejo de Chef Control
(`anthony/app-*.png`, con "(versión anterior)" en el epígrafe) para tener más material. Se reemplazan
cuando haya capturas del panel nuevo.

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
- `public/cv/LinkedCV.pdf` (export de LinkedIn) está en el repo pero el sitio no lo enlaza; igual se publica
  con el deploy si queda en `public/`.
