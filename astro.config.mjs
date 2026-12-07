// @ts-check
import { defineConfig, envField } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import netlify from '@astrojs/netlify';
import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [react()],

  // Only src/pages/api runs on the server. Images are still optimized at build time.
  adapter: netlify({ imageCDN: false, devFeatures: false }),

  env: {
    schema: {
      CALENDLY_TOKEN: envField.string({ context: 'server', access: 'secret' })
    }
  }
});
