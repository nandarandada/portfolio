import { useEffect } from 'react';
import { t } from '../i18n/translate';

/** Sets the browser tab title, in the active language. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${t(title)} — Frosa` : 'Frosa — Fernanda Rosa';
  }, [title]);
}
