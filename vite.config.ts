import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * SITE_URL is the public address of the site (e.g. https://example.com, no trailing slash). Social
 * networks need absolute links for the share preview (og:image, og:url), so set it in `.env` or in
 * the host's build settings. Without it the preview tags use site-relative paths.
 */
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = (env.SITE_URL || '').replace(/\/$/, '');
  return {
    plugins: [
      react(),
      {
        name: 'frosa-site-url',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
      },
    ],
  };
});
