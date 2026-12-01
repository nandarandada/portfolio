import { useEffect, useId, useRef, useState } from 'react';
import { useLocale } from '../../i18n/LocaleContext';
import { LOCALE_NAMES, LOCALES, t, type Locale } from '../../i18n/translate';
import styles from './LanguageMenu.module.css';

/**
 * The language switcher beside the menu links: a small dropdown (EN · ES · PT · DE). Each
 * option keeps the visitor on the same page in the other language. Keyboard: Enter/Space or
 * the arrow keys open it, the arrows move, Escape closes and returns to the button.
 */
export function LanguageMenu() {
  const { locale, switchTo } = useLocale();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const items = useRef<Array<HTMLButtonElement | null>>([]);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    items.current[LOCALES.indexOf(locale)]?.focus();
    return () => document.removeEventListener('pointerdown', onDown);
  }, [open, locale]);

  const close = () => {
    setOpen(false);
    button.current?.focus();
  };
  const choose = (next: Locale) => {
    setOpen(false);
    switchTo(next);
  };
  const onListKey = (e: React.KeyboardEvent) => {
    const i = items.current.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const n = LOCALES.length;
      items.current[(i + (e.key === 'ArrowDown' ? 1 : -1) + n) % n]?.focus();
    } else if (e.key === 'Tab') setOpen(false);
  };

  return (
    <div ref={root} className={styles.menu}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${t('Language')}: ${LOCALE_NAMES[locale]}`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
          }
        }}
      >
        {locale.toUpperCase()}
        <svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true" className={styles.chevron}>
          <path d="M1 1l4 4 4-4" />
        </svg>
      </button>
      {open && (
        <ul id={listId} className={styles.list} onKeyDown={onListKey}>
          {LOCALES.map((l, i) => (
            <li key={l}>
              <button
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                lang={l}
                className={styles.item}
                aria-current={l === locale ? 'true' : undefined}
                onClick={() => choose(l)}
              >
                <span className={styles.code}>{l.toUpperCase()}</span>
                {LOCALE_NAMES[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
