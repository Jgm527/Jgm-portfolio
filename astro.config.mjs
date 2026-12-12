// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The production domain is not decided yet (see the deploy phase).
// When deploying, set SITE_URL (for example SITE_URL=https://example.com npm run build)
// and the sitemap plus canonical URLs switch on automatically.
const siteUrl = process.env.SITE_URL;

export default defineConfig({
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: siteUrl ? [sitemap()] : [],
});
