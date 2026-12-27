// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://themoosestack.com',
  // The root page only redirects to the visitor's language, so it stays out of the sitemap.
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && new URL(page).pathname !== '/',
      i18n: { defaultLocale: 'en', locales: { en: 'en', nl: 'nl' } },
    }),
  ],
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'nl'],
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  vite: {
    plugins: [tailwindcss()]
  }
});
