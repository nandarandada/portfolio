import { useEffect, useState, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { createPortal } from 'react-dom';
import styles from './BackToTop.module.css';
import { t } from '../../i18n/translate';

/**
 * A small round button in the bottom-right corner of long pages (the project pages): it appears
 * once the reader is a screen and a half down and takes them back to the top. Smooth unless
 * reduced motion is preferred. On a case page it takes the project's colours (accent fill, the
 * case's on-accent arrow); elsewhere it stays Frosa red.
 */
export function BackToTop() {
  const [shown, setShown] = useState(false);
  const [colours, setColours] = useState<CSSProperties>({});
  const { pathname } = useLocation();

  // the button lives on <body>, outside the case's colour scope: read the palette from the page
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const theme = document.querySelector<HTMLElement>('[data-case-theme]');
      if (!theme) return setColours({});
      const css = getComputedStyle(theme);
      const accent = css.getPropertyValue('--case-accent').trim();
      const onAccent = css.getPropertyValue('--case-on-accent').trim();
      setColours(accent ? ({ '--btt-bg': accent, '--btt-fg': onAccent || undefined } as CSSProperties) : {});
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 1.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const toTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };
  // rendered on <body>: the page wrapper is transformed (page transitions), which would pin a
  // fixed element to the page instead of the screen
  return createPortal(
    <button
      type="button"
      className={styles.button}
      style={colours}
      data-shown={shown ? 'true' : undefined}
      onClick={toTop}
      aria-label={t("Back to top")}
      tabIndex={shown ? 0 : -1}
      aria-hidden={shown ? undefined : true}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
      </svg>
    </button>,
    document.body,
  );
}
