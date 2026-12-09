import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import { App } from './App';
import { prepareLocale } from './i18n/LocaleContext';
import { localeFromPath } from './i18n/translate';
import { loadCase } from './pages/cases';

// the language comes from the address (/es, /pt, /de; English has no prefix): its text is in
// place before the first render, so a page never flashes in the wrong language
const { pathname } = window.location;
const locale = localeFromPath(pathname);
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialLocale={locale} />
  </StrictMode>
);

// Each page is saved by the build with its content already in it (scripts/og/pages.mjs), marked
// with its own address ("404" on the page served for unknown addresses). When that matches, the
// app takes the page over as it is (hydrates), with a case study downloaded first so nothing
// waits on it; anything else is drawn fresh.
const saved = root.dataset.path;
const here = pathname.replace(/\/$/, '') || '/';
const slug = /\/work\/([\w-]+)$/.exec(here)?.[1];
void Promise.all([prepareLocale(locale), slug ? loadCase(slug).catch(() => undefined) : undefined]).then(() => {
  if (saved && (saved === here || saved === '404')) {
    hydrateRoot(root, app);
  } else {
    root.replaceChildren();
    createRoot(root).render(app);
  }
});
