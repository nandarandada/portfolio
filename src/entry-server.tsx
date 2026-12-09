/**
 * Build-time only: renders one page in one language to HTML, so each saved page already carries
 * its text and images for readers that don't run JavaScript (AI assistants, search engines, link
 * previews). Visitors' browsers then take the page over (hydrate) and it works as before.
 * Used by scripts/og/pages.mjs; never shipped to the browser.
 */
import { renderToPipeableStream } from 'react-dom/server';
import { StaticApp } from './App';
import { applyLocale, type Dictionary, type Locale } from './i18n/translate';
import { loadCase } from './pages/cases';

export async function render(location: string, locale: Locale, dict: Dictionary): Promise<string> {
  applyLocale(locale, dict);
  // a case study is loaded first and drawn directly, exactly as the browser draws it when it
  // takes the saved page over (src/main.tsx)
  const slug = /\/work\/([\w-]+)$/.exec(location)?.[1];
  if (slug) await loadCase(slug);
  return new Promise((resolve, reject) => {
    let html = '';
    // a minimal writable for React's Node stream (no Node types are needed in the app's build)
    const sink = {
      write: (chunk: Uint8Array | string) => {
        html += typeof chunk === 'string' ? chunk : new TextDecoder().decode(chunk);
        return true;
      },
      end: () => resolve(html),
      on: () => sink,
      once: () => sink,
      emit: () => true,
      removeListener: () => sink,
    };
    // wait for everything, lazy case studies included, before writing: the page must be complete
    const stream = renderToPipeableStream(<StaticApp locale={locale} location={location} />, {
      onAllReady: () => stream.pipe(sink as never),
      onShellError: reject,
      onError: (error) => reject(error),
    });
  });
}
