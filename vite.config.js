import { defineConfig } from 'vite';
import { studyPages } from './scripts/pages/plugin.js';

// The public address, used for canonical links, sharing previews and the sitemap.
// Change it here if the site moves to its own domain.
const SITE = 'https://sosejjdawgg.github.io/Timelines/';

// Relative base so the build works on GitHub Pages under /Timelines/.
export default defineConfig({
  base: './',
  plugins: [studyPages({ site: SITE })],
  // the main app, and the experimental version at /next/ (src/next/)
  build: { target: 'es2022', rollupOptions: { input: ['index.html', 'next/index.html'] } },
});
