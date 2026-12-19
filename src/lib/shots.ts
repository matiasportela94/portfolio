import type { ImageMetadata } from 'astro';

// Capturas de los proyectos (src/assets/projects/<proyecto>/<archivo>.png). Astro las optimiza a webp al build.
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/projects/**/*.png', { eager: true });

export function shot(name: string): ImageMetadata {
  const file = files[`../assets/projects/${name}`];
  if (!file) throw new Error(`Captura no encontrada: ${name}`); // falla el build, no la página
  return file.default;
}
