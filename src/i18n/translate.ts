import { contentModules } from './contentModules';
import { walkContent } from './walk';

export const LOCALES = ['en', 'es', 'pt', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** BCP 47 tags for <html lang> and hreflang. */
export const LOCALE_TAGS: Record<Locale, string> = { en: 'en', es: 'es-ES', pt: 'pt-BR', de: 'de-DE' };
/** How each language names itself in the switcher. */
export const LOCALE_NAMES: Record<Locale, string> = { en: 'English', es: 'Español', pt: 'Português', de: 'Deutsch' };

export type Dictionary = Record<string, string>;

/** The language prefix of a path: '/es/work' → 'es'; English has none. */
export function localeFromPath(pathname: string): Locale {
  const first = pathname.split('/')[1];
  return (LOCALES as readonly string[]).includes(first) && first !== DEFAULT_LOCALE ? (first as Locale) : DEFAULT_LOCALE;
}

/** The router base for a language: '' for English, '/es' for Spanish… */
export const basenameFor = (locale: Locale) => (locale === DEFAULT_LOCALE ? '' : `/${locale}`);

const loaders = import.meta.glob<Dictionary>('./dict/*.json', { import: 'default' });

/** Loads a language's dictionary (English needs none). */
export async function loadDictionary(locale: Locale): Promise<Dictionary> {
  if (locale === DEFAULT_LOCALE) return {};
  const load = loaders[`./dict/${locale}.json`];
  return load ? await load() : {};
}

// every translatable string in the content, recorded once with its English original
type Slot = { holder: Record<string | number, unknown>; key: string | number; original: string };
let slots: Slot[] | null = null;
let current: Dictionary = {};
let currentLocale: Locale = DEFAULT_LOCALE;

/**
 * Puts the content in a language: every human-text string in the content modules is swapped
 * for its translation (or back to English). Components read the same objects, so the next
 * render shows the new language. Strings with no translation stay in English.
 */
export function applyLocale(locale: Locale, dict: Dictionary) {
  if (!slots) {
    slots = [];
    walkContent(contentModules, (holder, key, original) => slots!.push({ holder, key, original }));
  }
  for (const { holder, key, original } of slots) {
    const next = dict[original] ?? original;
    if (holder[key] !== next) {
      try {
        holder[key] = next;
      } catch {
        /* a top-level exported string (read-only module binding): use t() where it is shown */
      }
    }
  }
  current = dict;
  currentLocale = locale;
}

/** Interface text written in components: t('Open larger') → the active language. */
export function t(text: string): string {
  return current[text] ?? text;
}

/** Interface text with values: tf('{count} nights', { count: 3 }) — the whole sentence is translated. */
export function tf(template: string, values: Record<string, string | number>): string {
  return t(template).replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}

export const activeLocale = () => currentLocale;
