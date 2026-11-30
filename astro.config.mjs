import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://robche.com',
  integrations: [sitemap({
    i18n: { defaultLocale: 'en', locales: { en: 'en', de: 'de' } }
  })],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de'],
    routing: { prefixDefaultLocale: false }
  },
  vite: {
    // MapLibre ships an ESM bundle; serve it directly to avoid stale optimized dependency URLs.
    optimizeDeps: { exclude: ['maplibre-gl'] }
  },
  build: {
    assets: '_assets'
  }
});
