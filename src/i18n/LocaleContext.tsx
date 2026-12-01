import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import { applyLocale, basenameFor, LOCALE_TAGS, loadDictionary, localeFromPath, type Locale } from './translate';

type LocaleState = { locale: Locale; switchTo: (next: Locale) => void };
const LocaleContext = createContext<LocaleState>({ locale: 'en', switchTo: () => undefined });

export const useLocale = () => useContext(LocaleContext);

/** Sets the content and the document to a language before anything renders in it. */
export async function prepareLocale(locale: Locale) {
  applyLocale(locale, await loadDictionary(locale));
  document.documentElement.lang = LOCALE_TAGS[locale];
}

/**
 * Holds the active language. Switching swaps the content, moves the address to the same page
 * under the new language prefix (/es/work…) and remounts the app under that router base.
 */
export function LocaleProvider({ initial, children }: { initial: Locale; children: (locale: Locale) => ReactNode }) {
  const [locale, setLocale] = useState<Locale>(initial);
  const switchTo = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      void prepareLocale(next).then(() => {
        const { pathname, search, hash } = window.location;
        const rest = pathname.slice(basenameFor(localeFromPath(pathname)).length) || '/';
        const target = `${basenameFor(next)}${rest === '/' && next !== 'en' ? '' : rest}${search}${hash}` || '/';
        window.history.pushState(null, '', target);
        setLocale(next);
      });
    },
    [locale],
  );
  return <LocaleContext.Provider value={{ locale, switchTo }}>{children(locale)}</LocaleContext.Provider>;
}
