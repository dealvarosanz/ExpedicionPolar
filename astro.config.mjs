import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://expedicionpolar.com',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
