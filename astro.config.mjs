// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  integrations: [],
  site: 'https://hydroponia.wildany.xyz',
  prefetch: {
    mode: 'intent'
  }
});