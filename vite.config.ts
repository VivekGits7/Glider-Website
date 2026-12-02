import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// Page entries
const page = (p: string) => path.resolve(import.meta.dirname, p);

// Vite config
export default defineConfig({
  appType: 'mpa',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': page('./src') },
  },
  build: {
    rolldownOptions: {
      input: { main: page('index.html'), privacy: page('privacy/index.html'), terms: page('terms/index.html'), notFound: page('404.html') },
    },
  },
  server: { port: 3000 },
});
