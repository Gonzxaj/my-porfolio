import { defineConfig, envField } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import icon from "astro-icon";
import react from "@astrojs/react";
import playformCompress from "@playform/compress";

export default defineConfig({
  site: 'https://gonzalo-carranza.pages.dev',
  vite: {
    plugins: [tailwindcss()],
  },
  integrations: [
    icon(),
    react(),
    playformCompress(),
  ],
  output: 'static',
  // Public values also read by the 3D portfolio (src/features/portfolio3d/content/profile.js)
  env: {
    schema: {
      CONTACT_EMAIL: envField.string({ context: 'client', access: 'public', default: '' }),
      CONTACT_LOCATION: envField.string({ context: 'client', access: 'public', default: '' }),
      GITHUB_URL: envField.string({ context: 'client', access: 'public', default: '' }),
      LINKEDIN_URL: envField.string({ context: 'client', access: 'public', default: '' }),
    },
  },
  build: {
    inlineStylesheets: 'always',
  },
  redirects: {
    '/experiencia/[slug]': '/experience/[slug]',
    '/proyectos/[slug]': '/projects/[slug]',
  },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      prefixDefaultLocale: false
    }
  },
});
