import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/CROWNSHARD-/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        'lumen-drift': 'lumen-drift.html',
        'contact-note': 'contact-note.html'
      }
    }
  }
});
