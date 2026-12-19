# DESIGN.md — Portfolio v2

## Brief

- **Quién:** Matías Portela, ingeniero de software full stack y tech lead (Interaxa), freelance desde 2020.
- **Dónde:** Río Negro, Patagonia argentina. El lugar es parte del mensaje: ahí vive y crece como persona y
  como desarrollador.
- **Para quién:** recruiters y clientes que buscan trabajo remoto (ES y EN).
- **Qué tiene que lograr el sitio:** que lo contraten o le escriban. Que se vean dos productos en línea
  (Bristol, Chef Control) y la trayectoria.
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
             son hechos reales (Bristol en línea, Chef Control con IA, tech lead en Interaxa).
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

Las secciones de contenido (Hoy, Proyectos, Formación) son las mismas de `main`.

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

- Confirmar el origen en Mar del Plata (la tarjeta "Mar" de la trayectoria lo deduce de UNMdP y del Holy
  Trinity College).
- Confirmar que "2 productos en línea que diseñé y desarrollé" es exacto (Bristol y Chef Control).
- Links a LinkedIn y GitHub: no estaban en la v1, no se inventaron.
