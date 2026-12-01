import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { usePageTitle } from './usePageTitle';
import { ChapterTabs, ChapterPanel } from '../components/compositions/ChapterTabs';
import * as aboutContent from '../content/about';
import { aboutTabs, nextChapter, previousChapter, type AboutTabId } from '../content/about';
import { AboutHero } from '../sections/about/AboutHero';
import { AboutIntroduction } from '../sections/about/AboutIntroduction';
import { FaqSection } from '../sections/about/me/FaqSection';
import { PracticeEvolution } from '../sections/about/PracticeEvolution';
import { CareerTimelineSection } from '../sections/about/me/CareerTimelineSection';
import { ExperienceWorldMapSection } from '../sections/about/ExperienceWorldMapSection';
import { ProcessSection } from '../sections/about/work/ProcessSection';
import { CollaborationSection } from '../sections/about/work/CollaborationSection';
import { CraftSection } from '../sections/about/work/CraftSection';
import { ProcessFilm } from '../sections/about/work/ProcessFilm';
import { ChapterNext } from '../sections/about/ChapterNext';

const ID = 'about';

/** Every image path in the About content (both chapters), found by walking the content objects. */
const IMAGE = /\.(webp|jpe?g|png|avif|gif)$/i;
const aboutImages = (() => {
  const found = new Set<string>();
  const seen = new Set<unknown>();
  const walk = (value: unknown) => {
    if (typeof value === 'string') {
      if (value.startsWith('/') && IMAGE.test(value)) found.add(value);
      return;
    }
    if (!value || typeof value !== 'object' || seen.has(value)) return;
    seen.add(value);
    Object.values(value as Record<string, unknown>).forEach(walk);
  };
  walk(aboutContent);
  return [...found];
})();

/**
 * Fetch the About photos in the background as soon as the page has drawn, one after another,
 * so they are already cached (and decoded) when the visitor scrolls to them.
 */
function usePreloadImages(srcs: string[]) {
  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      for (const src of srcs) {
        if (cancelled) return;
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        try {
          await img.decode();
        } catch {
          /* a missing file only skips itself */
        }
      }
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const id = idle ? idle(() => void run()) : window.setTimeout(() => void run(), 300);
    return () => {
      cancelled = true;
      if (!idle) window.clearTimeout(id);
    };
  }, [srcs]);
}
const isTab = (value: string | null): value is AboutTabId => aboutTabs.tabs.some((tab) => tab.id === value);

/**
 * About, in two chapters behind tabs. The selected chapter is in the URL (?tab=work), so
 * each chapter can be linked to directly; "About me" is the default.
 */
export function AboutPage() {
  const [params, setParams] = useSearchParams();
  const requested = params.get('tab');
  const selected: AboutTabId = isTab(requested) ? requested : 'me';
  usePageTitle(selected === 'work' ? 'About my work' : 'About');
  usePreloadImages(aboutImages);

  const select = (id: string, focusPanel = false) => {
    if (!isTab(id)) return;
    setParams(id === 'me' ? {} : { tab: id }, { replace: true, preventScrollReset: true });
    if (focusPanel) {
      requestAnimationFrame(() => {
        const tabs = document.getElementById(`${ID}-tab-${id}`);
        tabs?.scrollIntoView({ block: 'start' });
        tabs?.focus({ preventScroll: true });
      });
    }
  };

  // Arriving with ?tab=work: bring the chapters into view.
  useEffect(() => {
    // after the app's scroll-to-top on navigation
    if (requested !== 'work') return;
    const t = window.setTimeout(() => document.getElementById(`${ID}-tab-work`)?.scrollIntoView({ block: 'start' }), 50);
    return () => window.clearTimeout(t);
    // only on first render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <AboutHero />
      <ChapterTabs label={aboutTabs.label} tabs={aboutTabs.tabs} selected={selected} onSelect={select} idPrefix={ID} />

      <ChapterPanel id="me" idPrefix={ID} selected={selected === 'me'}>
        <AboutIntroduction />
        <PracticeEvolution />
        <ExperienceWorldMapSection />
        <CareerTimelineSection />
        <FaqSection />
        <ChapterNext
          eyebrow={nextChapter.eyebrow}
          headline={nextChapter.headline}
          body={nextChapter.body}
          label={nextChapter.action}
          onClick={() => select('work', true)}
        />
      </ChapterPanel>

      <ChapterPanel id="work" idPrefix={ID} selected={selected === 'work'}>
        <ProcessSection />
        <ProcessFilm />
        <CraftSection />
        <CollaborationSection />
        <ChapterNext
          id="chapter-previous"
          eyebrow={previousChapter.eyebrow}
          headline={previousChapter.headline}
          body={previousChapter.body}
          label={previousChapter.action}
          onClick={() => select('me', true)}
        />
      </ChapterPanel>

    </>
  );
}
