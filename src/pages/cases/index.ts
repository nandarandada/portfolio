import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { arcticArenaTheme } from '../../content/cases/arcticArena';
import { pawprintTheme } from '../../content/cases/pawprintOxygen';
import { greatPetCareTheme } from '../../content/cases/greatPetCare';
import { ranTheme } from '../../content/cases/ran';
import { theLannersTheme } from '../../content/cases/theLanners';
import { greatPetLivingTheme } from '../../content/cases/greatPetLiving';
import { contentVidaTheme } from '../../content/cases/contentVida';
import { guawTheme } from '../../content/cases/guaw';
import { letsBookTheme } from '../../content/cases/letsBook';

/*
 * Each case study is its own download, fetched when it is opened (or when a link to it is hovered
 * or focused, see preloadCase), so the first visit doesn't carry all eleven.
 */
const loaders: Record<string, () => Promise<ComponentType>> = {
  'arctic-arena': () => import('./ArcticArenaCase').then((m) => m.ArcticArenaCase),
  'pawprint-oxygen': () => import('./PawprintOxygenCase').then((m) => m.PawprintOxygenCase),
  'great-pet-care': () => import('./GreatPetCareCase').then((m) => m.GreatPetCareCase),
  'great-pet-living': () => import('./GreatPetLivingCase').then((m) => m.GreatPetLivingCase),
  'the-lanners': () => import('./TheLannersCase').then((m) => m.TheLannersCase),
  ran: () => import('./RanCase').then((m) => m.RanCase),
  'content-vida': () => import('./ContentVidaCase').then((m) => m.ContentVidaCase),
  appose: () => import('./ApposeCase').then((m) => m.ApposeCase),
  'appose-organization': () => import('./ApposeOrganizationCase').then((m) => m.ApposeOrganizationCase),
  guaw: () => import('./GuawCase').then((m) => m.GuawCase),
  'lets-book': () => import('./LetsBookCase').then((m) => m.LetsBookCase),
};

/** Designed case studies, by project slug. Projects without an entry keep the placeholder page. */
export const caseStudies: Record<string, LazyExoticComponent<ComponentType>> = Object.fromEntries(
  Object.entries(loaders).map(([slug, load]) => [slug, lazy(() => load().then((Case) => ({ default: Case })))]),
);

/** Starts downloading a case study ahead of the click. */
export function preloadCase(slug: string) {
  void loaders[slug]?.();
}

// case studies already downloaded, by slug: rendered directly, without suspending
const ready: Record<string, ComponentType> = {};

/** A case study that is already downloaded, if any. */
export const readyCase = (slug: string): ComponentType | undefined => ready[slug];

/**
 * Downloads a case study and resolves once it is ready. The browser calls it before taking over
 * a saved case page, so the page is taken over in one pass, with nothing left waiting.
 */
export function loadCase(slug: string): Promise<unknown> {
  const load = loaders[slug];
  if (!load) return Promise.resolve();
  return load().then((Case) => {
    ready[slug] = Case;
  });
}

/** Each case's dark page colour, carried into the footer so the page ends on one surface. */
export const caseFooterColors: Record<string, string> = {
  'arctic-arena': arcticArenaTheme.base,
  'pawprint-oxygen': pawprintTheme.base,
  'great-pet-care': greatPetCareTheme.base,
  'great-pet-living': greatPetLivingTheme.base,
  'the-lanners': theLannersTheme.base,
  ran: ranTheme.base,
  'content-vida': contentVidaTheme.base,
  // the Appose cases use Home's dark, so the footer continues it
  appose: '#1F1F1F',
  'appose-organization': '#1F1F1F',
  guaw: guawTheme.base,
  'lets-book': letsBookTheme.base,
};
