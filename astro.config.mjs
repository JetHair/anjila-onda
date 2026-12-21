import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://jethair.github.io',
  base: '/anjila-onda',
  output: 'static',
  build: {
    format: 'directory',
  },
});
