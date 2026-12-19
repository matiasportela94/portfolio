// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Dominio propio (el que figura en los CV). Canonical, OG y sitemap dependen de este valor.
export default defineConfig({
  site: 'https://matiasportela.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
