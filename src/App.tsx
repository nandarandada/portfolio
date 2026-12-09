import { useEffect } from 'react';
import { BrowserRouter, matchPath, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { StaticRouter } from 'react-router-dom/server';
import { SiteHeader } from './components/layout/SiteHeader';
import { SiteFooter } from './components/layout/SiteFooter';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { WorkPage } from './pages/WorkPage';
import { NotFoundPage, ProjectPage } from './pages/routes';
import { caseFooterColors, caseStudies, preloadCase } from './pages/cases';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { useNoWidows } from './motion/useNoWidows';
import { LocaleProvider } from './i18n/LocaleContext';
import { basenameFor, type Locale } from './i18n/translate';
import styles from './App.module.css';
import { t } from './i18n/translate';

const getMain = () => document.getElementById('main');

/**
 * Page transitions: the main region is keyed by path, so each route mounts fresh and
 * plays a short fade-and-rise. It never blocks navigation or delays the next page.
 */
function Shell() {
  const { pathname, hash } = useLocation();
  // Case studies end on a dark footer in the case's own colour (Figma 326:703); every other
  // page keeps the red one.
  const slug = matchPath('/work/:slug', pathname)?.params.slug;
  const onCase = slug !== undefined && slug in caseStudies;
  const footerColor = onCase ? caseFooterColors[slug] : undefined;

  // A case study downloads on its own: start it as soon as a link to it is hovered or focused,
  // so it is usually ready by the time of the click.
  useEffect(() => {
    const warm = (e: Event) => {
      const link = (e.target as Element | null)?.closest?.('a[href]');
      const href = link?.getAttribute('href');
      const match = href && /\/work\/([\w-]+)/.exec(href);
      if (match) preloadCase(match[1]);
    };
    document.addEventListener('pointerover', warm, { passive: true });
    document.addEventListener('focusin', warm);
    return () => {
      document.removeEventListener('pointerover', warm);
      document.removeEventListener('focusin', warm);
    };
  }, []);

  // A new page opens at the top. Coming back to a page (Back, Forward, or a reload after leaving
  // it) returns to where the visitor was: the position is kept per path for the session, and
  // restored once the page is tall enough to reach it.
  const navigation = useNavigationType();
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    let frame = 0;
    const save = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        try {
          sessionStorage.setItem(`scroll:${pathname}`, String(Math.round(window.scrollY)));
        } catch {
          /* storage unavailable: nothing to restore later */
        }
      });
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', save);
    };
  }, [pathname]);

  useEffect(() => {
    if (hash) return;
    let saved = 0;
    if (navigation === 'POP') {
      try {
        saved = Number(sessionStorage.getItem(`scroll:${pathname}`)) || 0;
      } catch {
        saved = 0;
      }
    }
    if (!saved) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      return;
    }
    // images and sections load in after mount: retry until the page can scroll that far
    let tries = 0;
    let timer = 0;
    const attempt = () => {
      const reachable = document.documentElement.scrollHeight - window.innerHeight >= saved - 4;
      window.scrollTo({ top: saved, left: 0, behavior: 'instant' });
      if (!reachable && tries++ < 40) timer = window.setTimeout(attempt, 100);
    };
    attempt();
    const stop = () => window.clearTimeout(timer);
    window.addEventListener('wheel', stop, { once: true, passive: true });
    window.addEventListener('touchstart', stop, { once: true, passive: true });
    return () => {
      stop();
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
    };
  }, [pathname, hash, navigation]);

  // no single word alone on the last line of any paragraph, list item or caption
  useNoWidows(getMain, pathname);

  return (
    <>
      <a className="skip-link" href="#main">
        {t("Skip to content")}
      </a>
      <SiteHeader />
      <main id="main" key={pathname} className={styles.page}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<ProjectPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/imprint" element={<LegalPage kind="imprint" />} />
          <Route path="/privacy" element={<LegalPage kind="privacy" />} />
          {import.meta.env.DEV && <Route path="/design-system" element={<DesignSystemPage />} />}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter tone={onCase ? 'dark' : 'red'} color={footerColor} />
    </>
  );
}

export function App({ initialLocale }: { initialLocale: Locale }) {
  // each language is the same site under its own prefix; the router base carries it, so every
  // internal link and navigation stays in the chosen language. Switching remounts the router.
  return (
    <LocaleProvider initial={initialLocale}>
      {(locale) => (
        <BrowserRouter key={locale} basename={basenameFor(locale) || undefined}>
          <Shell />
        </BrowserRouter>
      )}
    </LocaleProvider>
  );
}

/** The same app at a fixed address, for the build to save each page as full HTML (entry-server). */
export function StaticApp({ locale, location }: { locale: Locale; location: string }) {
  return (
    <LocaleProvider initial={locale}>
      {() => (
        <StaticRouter location={location} basename={basenameFor(locale) || undefined}>
          <Shell />
        </StaticRouter>
      )}
    </LocaleProvider>
  );
}
