// @ts-check
import { defineConfig } from 'astro/config';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Keystatic's editor (localhost:4321/keystatic) needs server routes to read and
// write files, but GitHub Pages can only serve static files. So the editor and
// React (which only the editor uses) are loaded ONLY when running `astro dev`.
// `astro build` therefore produces a fully static site with no Keystatic routes.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
  // Public URL of the deployed site (GitHub Pages user site, so no `base` needed).
  site: 'https://danielwan-eng.github.io',
  // Fully static output: GitHub Pages can only serve plain files.
  output: 'static',
  integrations: [
    // Markdoc renders the project write-ups (.mdoc files) in every mode.
    markdoc(),
    ...(isDev ? [react(), keystatic()] : []),
  ],
});
