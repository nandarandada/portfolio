/**
 * Projects: the single source of truth for Home → Selected Work, the Work collection and
 * the /work/[slug] routes.
 *
 * Two independent dimensions describe a project:
 * - `workType`: how the work is presented (a case study, a focused improvement, a live product).
 * - `disciplines`: what the work involved (any combination, e.g. strategy + UX + brand).
 *
 * Arctic Arena, Pawprint Oxygen, Great Pet Care Account, Great Pet Living, The Lanners, Rån, Content Vida, Appose, Appose organisational navigation, Guaw and Letsbook are real projects. Every other entry below is a PLACEHOLDER
 * (`placeholder: true`), mirroring the Figma cards ("Project name" / "User Experience"),
 * kept only to evaluate layout and responsiveness. Placeholders are labelled as such on the
 * Work page and must be replaced, not edited into real-looking work.
 */
import type { MediaAsset } from '../components/primitives/Media';
import type { GridPlacement, ProjectCardData } from '../components/compositions/ProjectGrid';

export type WorkType = 'case-study' | 'product-case' | 'product-improvement' | 'live-product';

export const workTypeLabels: Record<WorkType, string> = {
  'case-study': 'Case Study',
  'product-case': 'Product Case Study',
  'product-improvement': 'Product Improvement',
  'live-product': 'Live Product',
};

/** Work page filter: what kind of project it is. A project can be both. */
export type WorkCategory = 'brand' | 'ux';

export const workCategoryLabels: Record<WorkCategory, string> = {
  brand: 'Brand',
  ux: 'UX/UI',
};

/**
 * The animated thumbnail in the Work collection: brand projects show their logo in motion,
 * UX projects show their pages scrolling (only while on screen; still with reduced motion).
 */
/** A graphic piece floating around a page thumbnail: position and width in % of the thumbnail. */
export type ThumbElement = {
  src: string;
  /** left edge, top edge and width, in % of the thumbnail */
  x: number;
  y: number;
  w: number;
  /** `float`: bobs gently. `drift`: slides and turns slowly. `draw`: sweeps in like a brush stroke. */
  motion: 'float' | 'drift' | 'draw';
  /** above the page (default) or behind it */
  behind?: boolean;
  /** rounded card with a shadow (UI pieces) or bare (stickers, strokes) */
  card?: boolean;
  delay?: number;
  tilt?: number;
};

export type WorkThumb =
  | { kind: 'arctic-art'; background: string; alt: string }
  | { kind: 'logo'; src: string; alt: string; background: string }
  | {
      kind: 'logos';
      frames: {
        src: string;
        alt: string;
        /** a piece laid over this logo in a wide slot (the FROSA film), settling in as on the case
            page header: position and width in % of the logo image */
        overlay?: { src: string; x: number; y: number; w: number };
      }[];
      background: string;
      fit: 'contain' | 'cover';
      /** the logo images' width / height, so an overlay can sit on them */
      ratio?: string;
    }
  | {
      kind: 'page';
      src: string;
      alt: string;
      width: number;
      height: number;
      device: 'desktop' | 'mobile';
      background: string;
      chrome?: boolean;
      /** The project's own graphic pieces, drifting around the page (decorative). */
      elements?: ThumbElement[];
    }
  /** A self-animating SVG scene that fills the slot (its motion lives in the SVG). */
  | { kind: 'scene'; src: string; alt: string; background: string; /** the part of the artwork's width to frame (px of `width`) */ frame?: { x: number; w: number; width: number } }
  /** App screens in a window, one after another, each easing towards its key area (`focus`). */
  | { kind: 'screens'; frames: { src: string; alt: string; focus: string }[]; background: string; elements?: ThumbElement[] }
  | { kind: 'pan'; src: string; alt: string; background: string };

export type Project = {
  slug: string;
  title: string;
  /** One concise sentence, only when verified. */
  summary?: string;
  /** Areas of work, in display order. The first one is shown on Home cards. */
  disciplines: string[];
  workType: WorkType;
  /** Still image or video. Its aspect ratio is a fallback: layouts crop to their own slot. */
  cover: MediaAsset;
  /** Short interaction video shown in the Work collection instead of the cover. */
  preview?: MediaAsset;
  /** Before / after pair shown side by side in the Work collection instead of the cover. */
  comparison?: { before: MediaAsset; after: MediaAsset };
  /** Verified public demo. Shown as a secondary link; the card itself still opens /work/[slug]. */
  liveUrl?: string;
  /** Shown in Home → Selected Work, in `featuredOrder` (chosen by Fernanda, 2026-11-28). */
  featured?: boolean;
  featuredOrder?: number;
  /** Curated position in the Work collection (ascending). */
  order: number;
  /** Development stand-in, not real work. */
  placeholder?: boolean;
  /** Years as shown on the card ('2022', '2019–2021'); the last year orders the collection. */
  period?: string;
  /** Filter categories on the Work page. */
  categories?: WorkCategory[];
  /** Animated thumbnail for the Work collection. */
  thumb?: WorkThumb;
};

const types: WorkType[] = ['product-case', 'product-improvement', 'live-product'];

const placeholder = (n: number, extra: Partial<Project> = {}): Project => ({
  slug: `placeholder-${String(n).padStart(2, '0')}`,
  title: 'Project name',
  disciplines: ['User Experience'],
  workType: types[(n - 1) % types.length],
  cover: { type: 'image', aspectRatio: '16 / 10', placeholder: 'Project image' },
  featured: false,
  order: n,
  placeholder: true,
  ...extra,
});

export const projects: Project[] = [
  {
    slug: 'arctic-arena',
    title: 'Arctic Arena',
    summary: 'Brand identity and website for a new gaming event in Svalbard, Norway.',
    disciplines: ['Brand Identity', 'UX/UI Design'],
    workType: 'case-study',
    cover: {
      type: 'image',
      src: '/work/arctic-arena/key-art.webp',
      alt: 'The Arctic Arena emblem in warm yellow under an arc of pink and gold dots, above dark mountains and a starry purple sky.',
      aspectRatio: '2000 / 1140',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: true,
    featuredOrder: 4,
    order: 0,
    period: '2021',
    categories: ['brand', 'ux'],
    thumb: { kind: 'arctic-art', background: '#13032A', alt: 'The Arctic Arena key art in motion: the yellow emblem rising under an arc of pink and gold dots, stars twinkling over dark mountains.' },
  },
  {
    slug: 'pawprint-oxygen',
    title: 'Pawprint Oxygen',
    summary: 'A clearer shopping experience for pet owners and veterinarians, designed at Oowlish.',
    disciplines: ['Product Design', 'UX/UI', 'E-commerce'],
    workType: 'product-case',
    cover: {
      type: 'image',
      src: '/work/pawprint-oxygen/hero-desktop.jpg',
      alt: 'The Pawprint Oxygen home page: “Oxygen for pets, shipped right to your door” over a photo of a dog wearing an oxygen mask.',
      aspectRatio: '846 / 760',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 1,
    period: '2021–2022',
    categories: ['ux'],
    thumb: { kind: 'page', src: '/work/pawprint-oxygen/home-page-clean.jpg', alt: 'The Pawprint Oxygen home page, scrolling from the hero to the footer.', width: 1800, height: 5740, device: 'desktop', background: '#183852' , elements: [{ src: '/work/pawprint-oxygen/select-a.webp', x: 64, y: 44, w: 32, motion: 'float', card: true, delay: 0.5 }] },
  },
  {
    slug: 'great-pet-care',
    title: 'Great Pet Care Account',
    summary: 'A growing set of pet-care tools made simple again, on the web and in the app, designed at Oowlish.',
    disciplines: ['Product Design', 'UX/UI', 'Mobile'],
    workType: 'product-case',
    cover: {
      type: 'image',
      src: '/work/great-pet-care/dashboard.webp',
      alt: 'The Great Pet Care app dashboard: “Welcome, Nick!”, four pets, two actions and a saved vet.',
      aspectRatio: '720 / 1558',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: true,
    featuredOrder: 3,
    order: 2,
    period: '2022',
    categories: ['ux'],
    thumb: { kind: 'page', src: '/work/great-pet-care/test-dashboard-after.webp', alt: 'The Great Pet Care app dashboard, scrolling on a phone.', width: 720, height: 3618, device: 'mobile', background: '#004D3D' , elements: [{ src: '/work/great-pet-care/app-icon.webp', x: 14, y: 22, w: 13, motion: 'drift', card: true }, { src: '/work/great-pet-care/reminders.webp', x: 73, y: 30, w: 14, motion: 'float', card: true, tilt: 4, delay: 1 }] },
  },
  {
    slug: 'great-pet-living',
    title: 'Great Pet Living',
    summary: 'A playful identity for Great Pet Care’s entertainment site, through UI design at Oowlish.',
    disciplines: ['UI Design', 'Visual Identity', 'Editorial'],
    workType: 'case-study',
    cover: {
      type: 'image',
      src: '/work/great-pet-living/hero-desktop.webp',
      alt: 'The Great Pet Living home page: cards on offset blue and yellow blocks, a pink pug as the main story and a Trending list on cream.',
      aspectRatio: '2400 / 1610',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 3,
    period: '2022',
    categories: ['ux'],
    thumb: { kind: 'page', src: '/work/great-pet-living/home-desktop-r2.webp', alt: 'The Great Pet Living home page, scrolling.', width: 1600, height: 9028, device: 'desktop', background: '#004A3E', chrome: false , elements: [{ src: '/work/great-pet-living/category-entertainment.webp', x: 1, y: 30, w: 17, motion: 'float', tilt: -6, card: true }, { src: '/work/great-pet-living/category-pet-travel.webp', x: 82, y: 12, w: 16, motion: 'float', tilt: 5, delay: 1.4, card: true }] },
  },
  {
    slug: 'the-lanners',
    title: 'The Lanners',
    summary: 'The first website of a European knitting brand: a landing page, then an e-commerce proposal, at Oowlish.',
    disciplines: ['Product Design', 'UX/UI Design', 'Information Architecture'],
    workType: 'case-study',
    cover: {
      type: 'image',
      src: '/work/the-lanners/hero-desktop.webp',
      alt: 'The Lanners landing page: the arched logo over a large photo of yellow and white yarn, with the welcome line.',
      aspectRatio: '2400 / 1550',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 4,
    period: '2021',
    categories: ['ux'],
    thumb: { kind: 'page', src: '/work/the-lanners/v2-desktop.webp', alt: 'The Lanners website, scrolling from the landing page into the shop.', width: 1600, height: 6154, device: 'desktop', background: '#1F1F1F' , elements: [{ src: '/work/the-lanners/stroke-green.svg', x: -4, y: -8, w: 17.5, motion: 'draw' }, { src: '/work/the-lanners/stroke-yellow.svg', x: 86, y: -3, w: 13, motion: 'draw', delay: 0.5 }, { src: '/work/the-lanners/stroke-pink.svg', x: -3, y: 68, w: 15.6, motion: 'draw', delay: 1 }, { src: '/work/the-lanners/stroke-blue.svg', x: 92, y: 62, w: 10.6, motion: 'draw', delay: 1.5 }] },
  },
  {
    slug: 'ran',
    title: 'Rån',
    summary: 'A hand-drawn identity and a website for a company of Arctic seaweed, sea salts, food and research.',
    disciplines: ['Brand Identity', 'UX/UI Design', 'Website Design'],
    workType: 'case-study',
    cover: {
      type: 'image',
      src: '/work/ran/logo-kelp.webp',
      alt: 'The Rån Seaweed logo — a sea goddess hugging a whale above a hand-drawn wordmark — over an underwater kelp forest.',
      aspectRatio: '1600 / 660',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 5,
    period: '2021–2022',
    categories: ['brand', 'ux'],
    thumb: { kind: 'scene', frame: { x: 270, w: 600, width: 1137 }, src: '/work/ran/thumb-sea-salts-open.svg', alt: 'The Rån Sea Salts logo: a sea goddess floating above the hand-drawn wordmark, among swaying seaweed and rising bubbles.', background: '#388A98' },
  },
  {
    slug: 'content-vida',
    title: 'Content Vida',
    summary: 'A portrait-based identity for the personal brand of an independent B2B content writer.',
    disciplines: ['Brand Identity'],
    workType: 'case-study',
    cover: {
      type: 'image',
      src: '/work/content-vida/special-variation.webp',
      alt: 'The Content Vida portrait in pale blue on a deep blue gradient, with “Content Vida” arched around a pink dot.',
      aspectRatio: '2526 / 1785',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 6,
    period: '2022',
    categories: ['brand'],
    thumb: { kind: 'logos', frames: [{ src: '/work/content-vida/logo-on-dark.webp', alt: 'The Content Vida portrait logo on deep blue', overlay: { src: '/work/content-vida/emblem-arc.webp', x: 60.3, y: 16.5, w: 11.8 } }, { src: '/work/content-vida/wordmark.webp', alt: 'The Content Vida wordmark on deep blue' }], background: '#00073F', fit: 'cover', ratio: '2526 / 1785' },
  },
  {
    slug: 'appose',
    title: 'Appose',
    summary: 'An in-house brand evolution: a familiar symbol, a new purple, and a visual language for the product and its communication.',
    disciplines: ['Brand Identity', 'Visual System', 'UI Colour'],
    workType: 'case-study',
    cover: {
      type: 'image',
      src: '/work/appose/brand-hero.webp',
      alt: 'The Appose logo, a purple circular symbol beside the wordmark, above “Unlock full workforce potential” on near-black.',
      aspectRatio: '2140 / 1238',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 7,
    period: '2024',
    categories: ['brand'],
    thumb: { kind: 'logo', src: '/work/appose/logo-animated.svg', alt: 'The Appose logo in motion: the purple rings of the symbol turning into place beside the wordmark.', background: '#0A0A0A' },
  },
  {
    slug: 'appose-organization',
    title: 'Appose · Organisational navigation',
    summary: 'A flexible, layered way to build and explore organisational structures in a workforce platform.',
    disciplines: ['Product UX', 'UI Design', 'Research'],
    workType: 'product-case',
    cover: {
      type: 'image',
      src: '/work/appose-organization/final-overview.webp',
      alt: 'The Appose organisation page: units, job roles and a selected role in three columns.',
      aspectRatio: '2882 / 1954',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: true,
    featuredOrder: 1,
    order: 8,
    period: '2025',
    categories: ['ux'],
    thumb: {
      kind: 'screens',
      background: '#2A2767',
      frames: [
        { src: '/work/appose-organization/final-overview.webp', alt: 'The Appose organisation page: units, job roles and a selected role in three columns.', focus: '55% 30%' },
        { src: '/work/appose-organization/final-search-roles.webp', alt: 'Searching the organisation: every role shown with its path through the units.', focus: '40% 25%' },
      ],
      elements: [{ src: '/work/appose-organization/thumb-best-matches.webp', x: 68, y: 50, w: 26, motion: 'float', card: true, delay: 0.8 }],
    },

  },
  {
    slug: 'guaw',
    title: 'Guaw',
    summary: 'Clearer purchase decisions for an online pet store, designed as a freelancer through Oowlish.',
    disciplines: ['E-commerce UX', 'UX/UI Design', 'Visual Design'],
    workType: 'product-case',
    cover: {
      type: 'image',
      src: '/work/guaw/hero-desktop-r2.webp',
      alt: 'A Guaw product page on desktop: the yellow header, a bag of puppy food, two size cards with their price per kilo and the yellow add-to-cart button.',
      aspectRatio: '1600 / 986',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: false,
    order: 9,
    period: '2022',
    categories: ['ux'],
    thumb: { kind: 'page', src: '/work/guaw/home-mobile-new-r3.webp', alt: 'The Guaw home page, scrolling on a phone.', width: 800, height: 11650, device: 'mobile', background: '#181818' , elements: [{ src: '/work/guaw/format-option-1-r3.webp', x: 8, y: 26, w: 22, motion: 'float', tilt: -4, card: true }, { src: '/work/guaw/rpt-op1-on.webp', x: 71, y: 40, w: 20, motion: 'float', tilt: 4, card: true, delay: 1.2 }] },
  },
  {
    slug: 'lets-book',
    title: 'Letsbook',
    summary: 'The continuous evolution of a B2B2C hotel booking engine at Pmweb: research, competitive analysis, A/B tests and complex booking rules.',
    disciplines: ['Product Strategy', 'Research', 'A/B Testing', 'Interaction Design'],
    workType: 'product-case',
    cover: {
      type: 'image',
      src: '/work/lets-book/hero-desktop.webp',
      alt: 'A Letsbook room-selection page for a resort in Porto de Galinhas: the teal search bar, the hotel’s photos and the first room card.',
      aspectRatio: '1600 / 1000',
    },
    // Not featured: Home → Selected Work is decided after the full portfolio is reviewed.
    featured: true,
    featuredOrder: 2,
    // a primary product case: listed beside Appose's organisational navigation
    order: 8.5,
    period: '2019–2021',
    categories: ['ux'],
    thumb: { kind: 'page', src: '/work/lets-book/final-desktop-open-2x.webp', alt: 'The Letsbook room page, scrolling through the rooms and rates.', width: 2800, height: 7339, device: 'desktop', background: '#121A1D' , elements: [{ src: '/work/lets-book/modal-adults.webp', x: 66, y: 46, w: 30, motion: 'float', card: true, delay: 0.6 }] },
  },
  placeholder(1),
  placeholder(2, { preview: { type: 'video', aspectRatio: '16 / 10', placeholder: 'Interaction video' } }),
  placeholder(3),
  placeholder(4),
  placeholder(5, {
    comparison: {
      before: { type: 'image', aspectRatio: '4 / 5', placeholder: 'Project image' },
      after: { type: 'image', aspectRatio: '4 / 5', placeholder: 'Project image' },
    },
  }),
  placeholder(6),
  placeholder(7),
  placeholder(8),
  placeholder(9),
  placeholder(10),
  placeholder(11),
  placeholder(12),
];

const lastYear = (p: Project) => Number((p.period ?? '0').split(/[–-]/).pop());
const firstYear = (p: Project) => Number((p.period ?? '0').split(/[–-]/)[0]);

/**
 * The Work collection: real projects only (placeholders are hidden), newest first — by the
 * last year of the period, then the later start, then the curated order.
 */
export const workCollection = () =>
  projects
    .filter((p) => !p.placeholder)
    .sort((a, b) => lastYear(b) - lastYear(a) || firstYear(b) - firstYear(a) || a.order - b.order);

export const findProject = (slug: string) => projects.find((project) => project.slug === slug);

/* ── Home → Selected Work ─────────────────────────────────────────────── */

/**
 * The four card positions on Home (desktop cells), in featured order: Appose org and Letsbook
 * side by side, then Great Pet Care large on the left and Arctic Arena on the right, both lower
 * than the captions above them so no card ever covers another (2026-11-30).
 */
export const projectGridPlacements: GridPlacement[] = [
  { col: 3, span: 12, row: 0, rows: 8 },
  { col: 16, span: 9, row: 0, rows: 8 },
  // from 1280px the second pair moves up two rows (`lift`), closer to the first pair's captions;
  // narrower, the captions run longer and need the full four rows
  { col: 3, span: 12, row: 15, rows: 13, lift: 2 },
  { col: 16, span: 9, row: 19, rows: 7, lift: 2 },
];

/** Home → Selected Work: the featured projects, in their chosen order. */
export const featuredProjects = () =>
  projects.filter((p) => p.featured).sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));

/** Turns projects into Home grid cards, assigning the Figma placements in order. */
export const toProjectCards = (list: Project[]): ProjectCardData[] =>
  list.map((project, i) => ({
    href: `/work/${project.slug}`,
    title: project.title,
    category: project.disciplines[0] ?? '',
    description: project.summary,
    media: project.cover,
    thumb: project.thumb,
    placement: projectGridPlacements[i % projectGridPlacements.length],
  }));
