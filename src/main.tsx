import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import { App } from './App';
import { prepareLocale } from './i18n/LocaleContext';
import { localeFromPath } from './i18n/translate';

// the language comes from the address (/es, /pt, /de; English has no prefix): its text is in
// place before the first render, so a page never flashes in the wrong language
const locale = localeFromPath(window.location.pathname);
void prepareLocale(locale).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App initialLocale={locale} />
    </StrictMode>,
  );
});
