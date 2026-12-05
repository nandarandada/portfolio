import { useEffect } from 'react';
import { activeLocale, basenameFor, LOCALE_TAGS, LOCALES, t, type Locale } from '../i18n/translate';
import { findProject } from '../content/projects';
import { footer } from '../content/site';

/** Finds the tag with this selector in <head>, creating it once if it isn't there. */
function headTag<T extends HTMLElement>(selector: string, create: () => T): T {
  return document.head.querySelector<T>(selector) ?? document.head.appendChild(create());
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  headTag(`meta[${attr}="${key}"]`, () => {
    const meta = document.createElement('meta');
    meta.setAttribute(attr, key);
    return meta;
  }).setAttribute('content', content);
}

function setLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  headTag(selector, () => {
    const link = document.createElement('link');
    link.rel = rel;
    if (hreflang) link.hreflang = hreflang;
    return link;
  }).href = href;
}

/** The page's path without its language prefix, e.g. /de/work/ran → /work/ran. */
function pathWithoutLocale(locale: Locale): string {
  const base = basenameFor(locale);
  const path = window.location.pathname;
  const rest = base && path.startsWith(base) ? path.slice(base.length) : path;
  return rest === '' ? '/' : rest;
}

/** One or two sentences for search results: a case's summary, otherwise the studio's line. */
function describe(path: string): string {
  const slug = /^\/work\/([\w-]+)/.exec(path)?.[1];
  const summary = slug ? findProject(slug)?.summary : undefined;
  if (summary) return summary;
  // the first sentence of the footer text (already in the active language)
  return footer.description.split(/(?<=\.)\s/)[0];
}

/**
 * Sets the browser tab title, in the active language, and the tags search engines and share
 * previews read: the description, the canonical address, and the same page in the other
 * languages (hreflang), so the /es, /pt and /de versions are found as translations.
 * Addresses use the current origin, so they are right wherever the site is hosted.
 */
export function usePageTitle(title?: string) {
  useEffect(() => {
    const fullTitle = title ? `${t(title)} — Frosa` : 'Frosa — Fernanda Rosa';
    document.title = fullTitle;

    const locale = activeLocale();
    const path = pathWithoutLocale(locale);
    const origin = window.location.origin;
    const urlFor = (l: Locale) => `${origin}${basenameFor(l)}${path === '/' && basenameFor(l) ? '' : path}`;
    const description = describe(path);

    setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', urlFor(locale));
    setMeta('property', 'og:locale', LOCALE_TAGS[locale].replace('-', '_'));
    setLink('canonical', urlFor(locale));
    for (const l of LOCALES) setLink('alternate', urlFor(l), LOCALE_TAGS[l]);
    setLink('alternate', urlFor('en'), 'x-default');
  }, [title]);
}
