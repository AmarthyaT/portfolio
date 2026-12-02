import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://amarthya.netlify.app',
  trailingSlash: 'never', // match this to how your URLs actually resolve
});
