import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base ('./') works seamlessly for both GitHub Pages user sites
// (https://<username>.github.io/) and project sites (https://<username>.github.io/<repo>/).
export default defineConfig({
  plugins: [react()],
  base: './',
});
