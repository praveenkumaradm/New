import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: 'https://adilabadhub.in',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
  },
  vite: {
    plugins: [tailwindcss()],
    preview: {
      allowedHosts: ['.trycloudflare.com', '.loca.lt'],
    },
  },
});
