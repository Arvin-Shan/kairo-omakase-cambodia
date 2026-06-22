import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://kairo-omakase-cambodia.workspace-493714.chatgpt-team.site',
  integrations: [
    tailwind({
      applyBaseStyles: false
    })
  ]
});
