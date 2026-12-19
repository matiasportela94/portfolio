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

## Concept Card

```
Idea:        La oficina de Matías es una mesa frente al lago; el sitio está adentro de esa laptop.
Metaphor:    Una mañana de trabajo en la cordillera: escena afuera, interfaz adentro.
Signature:   Al scrollear, la cámara atraviesa el bosque y entra en la pantalla de la laptop; el fondo
             de la pantalla es el fondo del resto del sitio (motion.ts > heroCamera).
Emotion:     Aire frío y luz clara; calma, foco, oficio.
Motion verb: "Acercarse": las cosas se acercan y se asientan (ease-out largo), nunca rebotan.
Screenshot:  El hero: nombre enorme sobre el cielo, cerros nevados, lago, y la laptop con el mate.
```

Bookend: el cierre (contacto) es el mismo lago **de noche**, con la laptop todavía abierta y un mail a
medio escribir. La 404 también es de noche ("Este sendero no existe").

## Sistema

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

La escena tiene su propia paleta (cielo, cerros, lago, follaje) en `Scene.astro`, con un set `day` y uno
`night` sobre las mismas variables.

### Tipografía

- **Switzer** (Fontshare, 400/500/600, self-hosted): todo el texto. Display con tracking −0.055em y
  leading 0.88.
- **Kalam** (Google, 400): solo las anotaciones a mano sobre la escena ("mi oficina", "te respondo desde
  acá"). Es el elemento inesperado: notas de campo sobre el paisaje.
- **Monospace del sistema**: solo la terminal de la laptop. No se descarga fuente mono.

### Forma y movimiento

- Radio: 14px para ventanas y tarjetas, 999px para chips y botones. Nada más.
- Ease: `cubic-bezier(.16,1,.3,1)` en CSS; en el scrub del hero `power2.in` para que la entrada acelere.
- Lo que se puede hacer en CSS, se hace en CSS: intro del nombre, apariciones (`animation-timeline: view()`),
  vapor del mate, niebla, reflejos del lago, transición entre páginas (`@view-transition`).
- JS (GSAP + ScrollTrigger + Lenis): solo el zoom del hero, la deriva con el mouse, la barra que se corre
  al bajar y el reloj.

### Composición

```
HERO (sticky, 260svh)     [nombre gigante arriba-izq]       [sol]
                          [lead + 2 CTAs]   mi oficina →  [LAPTOP]  [mate]
                          ~~~~~~~~ lago ~~~~~~~~ / mesa de lenga ////////

HOY (ventana de app)      [riel][saludo + reloj real · disponible]
                                [h2]
                                [4 stats en grilla con líneas]
                                [feed de experiencia | checklist "cómo trabajo"]

PROYECTOS                 [h2 + intro]
                          [captura en browser grande | texto]   (alterna lado)

TRAYECTORIA               [h2]  sendero que sube: mar → código → cordillera (3 escenas, escalonadas)

FORMACIÓN                 [estudios | certificaciones + idiomas] listas con líneas finas

CONTACTO (noche)          [Hablemos. gigante]  te respondo desde acá ↓ [LAPTOP con mail]
```

### Test de lo genérico

- Una paleta default "verde bosque + crema" con serif era lo esperable: se cambió a nieve fría + tinta de
  bosque + un rojo de notro, con grotesca.
- Una "sección de servicios" con tres tarjetas iguales: se volvió un checklist dentro de la ventana de app.
- Timeline de experiencia clásica: se volvió un feed de actividad, como en la UI de cofounder.

## Pendientes

- Confirmar el origen en Mar del Plata (la tarjeta "Mar" de la trayectoria lo deduce de UNMdP y del Holy
  Trinity College).
- Confirmar que "2 productos en línea que diseñé y desarrollé" es exacto (Bristol y Chef Control).
- Links a LinkedIn y GitHub: no estaban en la v1, no se inventaron.
