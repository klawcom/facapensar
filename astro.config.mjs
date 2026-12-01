import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://klawcom.github.io',
  base: '/facapensar',
  integrations: [sitemap()],
});
