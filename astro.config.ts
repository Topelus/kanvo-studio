import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { site } from './src/site.config';

// https://docs.astro.build/fr/reference/configuration-reference/
export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  build: { format: 'directory' },
  server: { port: 4334 },
  integrations: [
    sitemap({
      // Exclut les pages qui ne doivent pas être indexées.
      filter: (page) => !/\/(merci|404)\/?$/.test(page),
    }),
  ],
});
