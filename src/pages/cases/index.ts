import type { ComponentType } from 'react';
import { ArcticArenaCase } from './ArcticArenaCase';
import { arcticArenaTheme } from '../../content/cases/arcticArena';
import { PawprintOxygenCase } from './PawprintOxygenCase';
import { pawprintTheme } from '../../content/cases/pawprintOxygen';
import { GreatPetCareCase } from './GreatPetCareCase';
import { greatPetCareTheme } from '../../content/cases/greatPetCare';
import { GreatPetLivingCase } from './GreatPetLivingCase';
import { TheLannersCase } from './TheLannersCase';
import { RanCase } from './RanCase';
import { ranTheme } from '../../content/cases/ran';
import { theLannersTheme } from '../../content/cases/theLanners';
import { greatPetLivingTheme } from '../../content/cases/greatPetLiving';
import { ContentVidaCase } from './ContentVidaCase';
import { ApposeCase } from './ApposeCase';
import { ApposeOrganizationCase } from './ApposeOrganizationCase';
import { contentVidaTheme } from '../../content/cases/contentVida';
import { GuawCase } from './GuawCase';
import { guawTheme } from '../../content/cases/guaw';
import { LetsBookCase } from './LetsBookCase';
import { letsBookTheme } from '../../content/cases/letsBook';

/** Designed case studies, by project slug. Projects without an entry keep the placeholder page. */
export const caseStudies: Record<string, ComponentType> = {
  'arctic-arena': ArcticArenaCase,
  'pawprint-oxygen': PawprintOxygenCase,
  'great-pet-care': GreatPetCareCase,
  'great-pet-living': GreatPetLivingCase,
  'the-lanners': TheLannersCase,
  ran: RanCase,
  'content-vida': ContentVidaCase,
  appose: ApposeCase,
  'appose-organization': ApposeOrganizationCase,
  guaw: GuawCase,
  'lets-book': LetsBookCase,
};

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
