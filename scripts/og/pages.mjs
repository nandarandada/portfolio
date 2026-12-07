/**
 * Runs after `vite build`: writes one HTML file per page and language into dist/, each a copy of
 * the built index.html with that page's own title, description, share image, canonical address and
 * language alternates. The app itself is unchanged (it starts the same way from any of them); the
 * files exist for readers that don't run JavaScript: LinkedIn, WhatsApp, Slack and other link
 * previews, and search engines' first pass.
 *
 * Files are named /work/ran.html, /de/work/ran.html, /de.html…, which Cloudflare serves for
 * /work/ran, /de/work/ran and /de. Usage: node scripts/og/pages.mjs (part of `npm run build`).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createServer, loadEnv } from 'vite';

const DIST = 'dist';
const env = loadEnv('production', '.', '');
const SITE = (env.SITE_URL || '').replace(/\/$/, '');

const LOCALES = { en: { prefix: '', tag: 'en' }, es: { prefix: '/es', tag: 'es-ES' }, pt: { prefix: '/pt', tag: 'pt-BR' }, de: { prefix: '/de', tag: 'de-DE' } };
const dicts = { en: {} };
for (const l of ['es', 'pt', 'de']) dicts[l] = JSON.parse(readFileSync(`src/i18n/dict/${l}.json`, 'utf8'));
const plain = (s) => s.replace(/­/g, '').replace(/\*/g, '');
const tr = (locale, s) => plain(dicts[locale][s] ?? s);

// the content, loaded through Vite so the TypeScript modules read exactly as the app reads them
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const load = (path) => vite.ssrLoadModule(path);
const { projects } = await load('/src/content/projects.ts');
const { footer } = await load('/src/content/site.ts');
const { workPage } = await load('/src/content/work.ts');
const { contactPage } = await load('/src/content/contact.ts');
const { imprint, privacy } = await load('/src/content/legal.ts');
await vite.close();

const cases = projects.filter((p) => !p.placeholder);
const siteDescription = (locale) => tr(locale, footer.description).split(/(?<=\.)\s/)[0];

/** What each page shows in a preview, in one language. Mirrors usePageTitle and LegalPage. */
function pageMeta(path, locale) {
  const legal = (text) => (locale === 'de' ? text.de : text.en).title;
  const named = (title) => `${tr(locale, title)} — Frosa`;
  const slug = /^\/work\/([\w-]+)$/.exec(path)?.[1];
  if (slug) {
    const p = cases.find((c) => c.slug === slug);
    return {
      title: named(p.title),
      description: p.summary ? tr(locale, p.summary) : siteDescription(locale),
      image: `/og/${slug}.jpg`,
      imageAlt: p.cover.alt ? tr(locale, p.cover.alt) : undefined,
    };
  }
  const titles = { '/': undefined, '/work': workPage.title, '/about': 'About', '/contact': contactPage.title, '/imprint': legal(imprint), '/privacy': legal(privacy) };
  const t = titles[path];
  return { title: t ? named(t) : 'Frosa — Fernanda Rosa', description: siteDescription(locale) };
}

const url = (locale, path) => `${SITE}${LOCALES[locale].prefix}${LOCALES[locale].prefix && path === '/' ? '' : path}`;
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const setMeta = (html, key, value, by = 'property') => {
  const re = new RegExp(`(<meta ${by}="${key}" content=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${attr(value)}$2`) : html.replace('</head>', `    <meta ${by}="${key}" content="${attr(value)}" />\n  </head>`);
};

const template = readFileSync(join(DIST, 'index.html'), 'utf8');
const paths = ['/', '/work', '/about', '/contact', '/imprint', '/privacy', ...cases.map((c) => `/work/${c.slug}`)];
let written = 0;
for (const path of paths) {
  for (const locale of Object.keys(LOCALES)) {
    const m = pageMeta(path, locale);
    let html = template.replace('<html lang="en">', `<html lang="${LOCALES[locale].tag}">`);
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${attr(m.title)}</title>`);
    html = setMeta(html, 'description', m.description, 'name');
    html = setMeta(html, 'og:title', m.title);
    html = setMeta(html, 'og:description', m.description);
    html = setMeta(html, 'og:url', url(locale, path));
    html = setMeta(html, 'og:locale', LOCALES[locale].tag.replace('-', '_'));
    if (m.image) {
      html = setMeta(html, 'og:image', `${SITE}${m.image}`);
      if (m.imageAlt) html = setMeta(html, 'og:image:alt', m.imageAlt);
    }
    const links = [`<link rel="canonical" href="${url(locale, path)}" />`]
      .concat(Object.entries(LOCALES).map(([l, { tag }]) => `<link rel="alternate" hreflang="${tag}" href="${url(l, path)}" />`))
      .concat(`<link rel="alternate" hreflang="x-default" href="${url('en', path)}" />`);
    html = html.replace('</head>', `    ${links.join('\n    ')}\n  </head>`);

    const prefix = LOCALES[locale].prefix;
    const file = path === '/' ? (prefix ? `${prefix}.html` : '/index.html') : `${prefix}${path}.html`;
    const out = join(DIST, file);
    if (!existsSync(dirname(out))) mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    written++;
  }
}
console.log(`pages: wrote ${written} HTML files${SITE ? '' : ' (no SITE_URL: addresses are relative)'}`);
