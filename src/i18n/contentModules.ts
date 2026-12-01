/**
 * Every content module whose text is translated. The i18n layer walks these exports and swaps
 * their strings for the active language (see translate.ts). Add new content files here.
 */
import * as about from '../content/about';
import * as collaborations from '../content/collaborations';
import * as contact from '../content/contact';
import * as home from '../content/home';
import * as projects from '../content/projects';
import * as site from '../content/site';
import * as work from '../content/work';
import * as appose from '../content/cases/appose';
import * as apposeOrganization from '../content/cases/apposeOrganization';
import * as arcticArena from '../content/cases/arcticArena';
import * as arcticArenaScreens from '../content/cases/arcticArenaScreens';
import * as contentVida from '../content/cases/contentVida';
import * as greatPetCare from '../content/cases/greatPetCare';
import * as greatPetLiving from '../content/cases/greatPetLiving';
import * as guaw from '../content/cases/guaw';
import * as letsBook from '../content/cases/letsBook';
import * as pawprintOxygen from '../content/cases/pawprintOxygen';
import * as ran from '../content/cases/ran';
import * as theLanners from '../content/cases/theLanners';

export const contentModules: Record<string, Record<string, unknown>> = {
  about,
  collaborations,
  contact,
  home,
  projects,
  site,
  work,
  appose,
  apposeOrganization,
  arcticArena,
  arcticArenaScreens,
  contentVida,
  greatPetCare,
  greatPetLiving,
  guaw,
  letsBook,
  pawprintOxygen,
  ran,
  theLanners,
};
