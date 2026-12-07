// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import netlify from '@astrojs/netlify';
import react from '@astrojs/react';

import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()],

  // Only src/pages/api runs on the server. Images are still optimized at build time.
  adapter: cloudflare({ imageService: 'compile' }),

  env: {
    schema: {
      CALENDLY_TOKEN: envField.string({ context: 'server', access: 'secret' })
    }
  }
});