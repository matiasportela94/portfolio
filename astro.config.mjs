// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ponytail: `site` apunta al hosting de la v1 (portfolio-5e185). Cambiarlo si la v2 va a otro dominio:
// canonical, OG y sitemap dependen de este valor.
export default defineConfig({
  site: 'https://portfolio-5e185.web.app',
  trailingSlash: 'always',
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
