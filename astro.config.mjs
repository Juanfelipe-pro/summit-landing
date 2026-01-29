import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://summitbrokers.co',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  }
});
