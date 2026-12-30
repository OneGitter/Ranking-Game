import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Makes the built files point to each other with relative addresses. GitHub Pages needs
  // this, because it serves the game from a sub-folder (/Ranking-Game/).
  base: './',
});
