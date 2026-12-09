/**
 * Runs after `vite build`: writes one HTML file per page and language into dist/, each a copy of
 * the built index.html with that page's own title, description, share image, canonical address and
 * language alternates, and the page itself already rendered inside it (src/entry-server.tsx).
 * The files exist for readers that don't run JavaScript: AI assistants, LinkedIn, WhatsApp, Slack
 * and other link previews, and search engines. In the browser the app takes the page over as it is
 * (src/main.tsx), so visitors see the same site.
 *
 * Files are named /work/ran.html, /de/work/ran.html, /de.html…, which Cloudflare serves for
 * /work/ran, /de/work/ran and /de. Usage: node scripts/og/pages.mjs (part of `npm run build`).
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { build, createServer, loadEnv } from 'vite';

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

// React's production build for the renderer, as in the browser (no development-only warnings)
process.env.NODE_ENV = 'production';

// the page renderer, built for Node (outside dist/, so it is never published)
const SSR_OUT = 'node_modules/.frosa-ssr';
await build({ logLevel: 'warn', build: { ssr: 'src/entry-server.tsx', outDir: SSR_OUT, copyPublicDir: false, emptyOutDir: true, manifest: false, chunkSizeWarningLimit: 100000 } });
const { render } = await import(pathToFileURL(join(SSR_OUT, 'entry-server.js')).href);

// a case study is its own download with its own stylesheet: its saved page links both, so it shows
// styled at once and the browser can take it over without waiting
const MANIFEST = join(DIST, '.vite', 'manifest.json');
const manifest = JSON.parse(readFileSync(MANIFEST, 'utf8'));
rmSync(join(DIST, '.vite'), { recursive: true, force: true });
const registry = readFileSync('src/pages/cases/index.ts', 'utf8');
const caseFiles = Object.fromEntries([...registry.matchAll(/['"]?([\w-]+)['"]?:\s*\(\)\s*=>\s*import\('\.\/(\w+)'\)/g)].map((m) => [m[1], `src/pages/cases/${m[2]}.tsx`]));
const entryCss = new Set(Object.values(manifest).filter((c) => c.isEntry).flatMap((c) => c.css || []));
function caseAssets(slug) {
  const key = caseFiles[slug];
  if (!key || !manifest[key]) return '';
  const css = new Set();
  const js = new Set();
  const walk = (k, seen = new Set()) => {
    if (seen.has(k) || !manifest[k] || manifest[k].isEntry) return;
    seen.add(k);
    js.add(manifest[k].file);
    (manifest[k].css || []).forEach((c) => entryCss.has(c) || css.add(c));
    (manifest[k].imports || []).forEach((i) => walk(i, seen));
  };
  walk(key);
  return [...[...css].map((c) => `<link rel="stylesheet" href="/${c}" />`), ...[...js].map((f) => `<link rel="modulepreload" href="/${f}" />`)].join('\n    ');
}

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
    const address = `${prefix}${prefix && path === '/' ? '' : path}` || '/';
    const slug = /^\/work\/([\w-]+)$/.exec(path)?.[1];
    if (slug) html = html.replace('</head>', `    ${caseAssets(slug)}\n  </head>`);
    try {
      const body = await render(address, locale, locale === 'en' ? {} : dicts[locale]);
      html = html.replace('<div id="root"></div>', `<div id="root" data-path="${address}">${body}</div>`);
    } catch (error) {
      // the page still works (the app draws it in the browser), it just isn't saved with its content
      console.warn(`pages: could not render ${address}: ${error.message}`);
    }
    const file = path === '/' ? (prefix ? `${prefix}.html` : '/index.html') : `${prefix}${path}.html`;
    const out = join(DIST, file);
    if (!existsSync(dirname(out))) mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    written++;
  }
}
// the page for addresses that don't exist, one per language: Cloudflare serves the nearest
// 404.html with a real 404 status (wrangler.jsonc), so /de/irgendwas gets the German one
for (const locale of Object.keys(LOCALES)) {
  const prefix = LOCALES[locale].prefix;
  const title = `${tr(locale, 'Page not found')} — Frosa`;
  let html = template.replace('<html lang="en">', `<html lang="${LOCALES[locale].tag}">`);
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${attr(title)}</title>`);
  html = setMeta(html, 'og:title', title);
  html = setMeta(html, 'robots', 'noindex', 'name');
  try {
    // any address the routes don't know draws the same page; the browser takes it over as it is
    const body = await render(`${prefix}/404`, locale, locale === 'en' ? {} : dicts[locale]);
    html = html.replace('<div id="root"></div>', `<div id="root" data-path="404">${body}</div>`);
  } catch (error) {
    console.warn(`pages: could not render the ${locale} 404 page: ${error.message}`);
  }
  const out = join(DIST, prefix, '404.html');
  if (!existsSync(dirname(out))) mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  written++;
}

rmSync(SSR_OUT, { recursive: true, force: true });
console.log(`pages: wrote ${written} HTML files${SITE ? '' : ' (no SITE_URL: addresses are relative)'}`);
