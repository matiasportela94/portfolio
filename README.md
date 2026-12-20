# Matías Portela | Portfolio v2

Mi portfolio: trabajo en remoto, en español y en inglés, con equipos de cualquier país. Arranca con una
ilustración pintada: un deck frente al lago, con montañas de fondo y mi laptop con código abierta junto al mate.
Abajo: lo que estoy haciendo hoy, los productos que construí (dos en línea y dos en desarrollo), cómo llegué hasta acá y cómo
contactarme. Cierra con el mismo lugar al atardecer.

Español en `/` e inglés en `/en/`.

## Stack

Astro (sitio estático) y CSS propio, casi sin JavaScript. Las ilustraciones se generaron con Figma AI
(prompts en `DESIGN.md`). La v1 en Angular está en la rama `v1-angular`.

## Uso

```bash
npm install
npm run dev
npm run build   # salida en dist/
```

Decisiones de diseño en `DESIGN.md`; guía técnica en `CLAUDE.md`. La v1 (Angular) está en la rama `v1-angular`.

## Deploy

```bash
npm run build && firebase deploy --only hosting
```
