// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // Public URL of the deployed site (GitHub Pages user site, so no `base` needed).
  site: 'https://danielwan-eng.github.io',
  // Fully static output: GitHub Pages can only serve plain files.
  output: 'static',
});
