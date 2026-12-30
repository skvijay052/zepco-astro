import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  redirects: {
    '/our-story': '/who-we-are',
  },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
