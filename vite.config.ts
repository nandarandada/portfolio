import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/*
 * SITE_URL is the public address of the site (e.g. https://example.com, no trailing slash). Social
 * networks need absolute links for the share preview (og:image, og:url), so set it in `.env` or in
 * the host's build settings. Without it the preview tags use site-relative paths and no sitemap is
 * written (a sitemap needs absolute addresses).
 */

const LOCALES = [
  { prefix: '', tag: 'en' },
  { prefix: '/es', tag: 'es-ES' },
  { prefix: '/pt', tag: 'pt-BR' },
  { prefix: '/de', tag: 'de-DE' },
];
const PAGES = ['/', '/work', '/about', '/contact', '/imprint', '/privacy'];

/** Writes robots.txt and, when SITE_URL is known, sitemap.xml with every page in every language. */
function searchFiles(siteUrl: string): Plugin {
  return {
    name: 'frosa-search-files',
    apply: 'build',
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(siteUrl ? ['', `Sitemap: ${siteUrl}/sitemap.xml`] : [])].join('\n');
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `${robots}\n` });
      if (!siteUrl) return;

      // the designed case studies, read from the case registry, so new cases are listed automatically
      const registryId = [...this.getModuleIds()].find((id) => id.endsWith('/src/pages/cases/index.ts'));
      const registry = (registryId && this.getModuleInfo(registryId)?.code) || '';
      const loaders = registry.slice(registry.indexOf('loaders'), registry.indexOf('caseStudies'));
      const slugs = [...loaders.matchAll(/["']?([\w-]+)["']?\s*:\s*\(\)\s*=>/g)].map((m) => m[1]);
      if (!slugs.length) this.warn('No case studies found for the sitemap.');

      const paths = [...PAGES, ...slugs.map((slug) => `/work/${slug}`)];
      const url = (prefix: string, path: string) => `${siteUrl}${prefix}${prefix && path === '/' ? '' : path}`;
      const entries = paths.flatMap((path) =>
        LOCALES.map(({ prefix }) => {
          const alternates = LOCALES.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.tag}" href="${url(l.prefix, path)}"/>`);
          alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${url('', path)}"/>`);
          return ['  <url>', `    <loc>${url(prefix, path)}</loc>`, ...alternates, '  </url>'].join('\n');
        }),
      );
      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
        ...entries,
        '</urlset>',
      ].join('\n');
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `${xml}\n` });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = (env.SITE_URL || '').replace(/\/$/, '');
  return {
    // a list of the built files per source module: scripts/og/pages.mjs reads it to link a case
    // study's own stylesheet and script into its saved page (then deletes it)
    build: { manifest: true },
    plugins: [
      react(),
      {
        name: 'frosa-site-url',
        transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl),
      },
      searchFiles(siteUrl),
    ],
  };
});
