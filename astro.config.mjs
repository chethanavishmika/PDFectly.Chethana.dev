// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static landing page for https://pdfectly.chethana.dev
// Deploy the dist/ folder to any static host (Vercel / Cloudflare Pages / Netlify).
export default defineConfig({
  site: 'https://pdfectly.chethana.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
