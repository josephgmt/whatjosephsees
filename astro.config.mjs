import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://josephgmt.github.io',
  // Lexend est téléchargée à la fabrication et servie par le site lui-même,
  // sans que les visiteurs passent par Google.
  fonts: [{
    provider: fontProviders.google(),
    name: 'Lexend',
    cssVariable: '--font-lexend',
    weights: [300, 400, 500],
    styles: ['normal'],
    subsets: ['latin', 'latin-ext'],
    fallbacks: ['sans-serif'],
  }],
});
