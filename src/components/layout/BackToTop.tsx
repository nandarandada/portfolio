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
  // the portal needs <body>: none in the saved HTML, so it appears once the page is running
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // the button lives on <body>, outside the case's colour scope: read the palette from the page.
  // Case studies download on demand, so the theme may arrive after the route changes: read it
  // again when the case appears and whenever the button is shown.
  useEffect(() => {
    const read = () => {
      const theme = document.querySelector<HTMLElement>('[data-case-theme]');
      if (!theme) return false;
      const css = getComputedStyle(theme);
      const accent = css.getPropertyValue('--case-accent').trim();
      const onAccent = css.getPropertyValue('--case-on-accent').trim();
      setColours(accent ? ({ '--btt-bg': accent, '--btt-fg': onAccent || undefined } as CSSProperties) : {});
      return true;
    };
    setColours({});
    const id = requestAnimationFrame(() => {
      if (read()) return;
      // not there yet: wait for the case to render
      observer.observe(document.body, { childList: true, subtree: true });
    });
    const observer = new MutationObserver(() => {
      if (read()) observer.disconnect();
    });
    return () => {
      cancelAnimationFrame(id);
      observer.disconnect();
    };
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
  if (!mounted) return null;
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
