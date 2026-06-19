import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://kairo-omakase.example.com',
  integrations: [
    tailwind({
      applyBaseStyles: false
    })
  ]
});
