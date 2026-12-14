import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://rosengarten.casa',
  trailingSlash: 'always',
  output: 'static',
  // Astro-4-Verhalten beibehalten (seit Astro 7 Default 'jsx' bzw. 'attribute'):
  // verlustfreie Whitespace-Komprimierung und :where()-Scoping, damit Abstände
  // zwischen Inline-Elementen und CSS-Spezifität unverändert bleiben.
  compressHTML: true,
  scopedStyleStrategy: 'where',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // Danke-Seiten sind nur Formular-Redirect-Ziele, kein Inhalt für Suchmaschinen.
      filter: (page) => !page.includes('/kontakt/danke/'),
    }),
  ],
});