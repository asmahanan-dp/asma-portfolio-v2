import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import fs from 'node:fs';

// Hero footage is opt-in: use it only after the owner's source has been encoded.
const heroFilmAvailable =
  fs.existsSync('public/media/cinematic/hero-desktop.mp4') &&
  fs.existsSync('public/media/cinematic/hero-poster.webp');

export default defineConfig({
  integrations: [react()],
  vite: {
    define: {
      __HERO_FILM_AVAILABLE__: JSON.stringify(heroFilmAvailable),
    },
  },
});
