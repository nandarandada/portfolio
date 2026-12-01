/**
 * Letsbook: continuous evolution of a B2B2C hotel booking engine at Pmweb (2019–2021).
 *
 * Sources, all original project documentation (see docs/lets-book-development-note.md):
 * - letsbook 1.pdf: cart with itemised taxes (Web/App V1, V2), booking flows, guest-allocation modals.
 * - letsbook 2.pdf: payment flexibility, room comparison, "Testes A/B – comportamentos" (rooms test
 *   A/B/C, hypotheses, rate-compatibility scenarios), final desktop and mobile designs.
 * - melhorias.pdf / melhorias com base em benchs.pdf: the six benchmark-based improvements,
 *   "Hotel mais resumido". benchs.pdf: the six-engine competitive analysis. pesquisa.pdf: secondary
 *   research, traveller profiles, questionnaire. processo definido para o que entra no produto.pdf:
 *   the product-development proposal.
 * - Figma "Novo Let's – Planejamento – Processos": page "Let's | Projeto de reposicionamento" (the
 *   five phases, transcribed). Other Figma pages could not be read (Starter-plan MCP limit).
 *
 * Confirmed by Fernanda (2026-11-25): period 2019–2021 (dates inside the designs are sample data);
 * primary designer responsible for the product, UX manager Matheus Rothen; she structured the
 * repositioning project and proposed the methodology; Customer Success took part in user testing,
 * brought hotel feedback and requests and supported research; the questionnaire was administered;
 * the A/B tests ran and she analysed the results with Matheus; the improvements shown were
 * implemented. Rooms test: the board marks C as the winner, but Fernanda confirmed (2026-11-26) that
 * B won the test, with more clicks, and B went live. No numbers survive.
 * No numbers exist: no survey results, test metrics, conversion or revenue are claimed.
 */
import type { CaseMedia, CaseMetaItem, CaseTheme } from './types';
import type { CaseDoc } from './greatPetCare';

const dir = '/work/lets-book';

export const letsBookTheme: CaseTheme = {
  base: '#121A1D',
  surface: '#1A2528',
  accent: '#3BB5CB', // the engine's teal, lifted for contrast on the dark page
  onAccent: '#0B1214',
  line: '#1E4650',
  art: '#1A2528',
  artDeep: '#0B1214',
};

const img = (id: string, title: string, file: string, aspectRatio: string, alt: string, caption?: string): CaseMedia => ({
  id,
  title,
  type: 'image',
  src: `${dir}/${file}`,
  aspectRatio,
  alt,
  caption,
});

const board = (id: string, title: string, file: string, size: [number, number], full: [number, number], alt: string, caption: string): CaseDoc => ({
  id,
  title,
  src: `${dir}/${file}.webp`,
  alt,
  width: size[0],
  height: size[1],
  caption,
  full: { src: `${dir}/${file}-full.webp`, width: full[0], height: full[1] },
});

/** One page of an original document, in Portuguese, shown at the size it stays legible when zoomed. */
const page = (id: string, label: string, file: string, size: [number, number], alt: string) => ({
  label,
  doc: {
    id,
    title: label,
    src: `${dir}/${file}.webp`,
    alt,
    width: size[0],
    height: size[1],
    caption: '',
    full: { src: `${dir}/${file}.webp`, width: size[0], height: size[1] },
  } satisfies CaseDoc,
});

export type OriginalDoc = { title: string; summary: string; note?: string; pages: ReturnType<typeof page>[] };

/* ── Hero ────────────────────────────────────────────────────────────── */

export const project = {
  title: 'Letsbook',
  headline: 'Evolving a direct booking engine',
  body: 'A booking engine that lets hotels sell rooms on their own websites. As the primary designer responsible for it at Pmweb, I researched travellers and competitors, structured how improvements were chosen, and tested key decisions with A/B experiments.',
  meta: [
    { label: 'Company', value: 'Pmweb' },
    { label: 'Period', value: '2019–2021' },
    { label: 'Role', value: 'UX/UI Designer' },
    { label: 'Platforms', value: 'Desktop and mobile' },
    { label: 'Country', value: 'Brazil' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Product Strategy', 'Research', 'A/B Testing', 'Interaction Design'],
  heroDesktop: img(
    'LB-01',
    'Room selection, final desktop design',
    'hero-desktop.webp',
    '1600 / 1000',
    'A Letsbook room-selection page for Enotel Convention & Spa in Porto de Galinhas: the teal header with the search, the hotel’s photos and summary, and the first room card under the suggestions heading.',
  ),
  heroMobile: img(
    'LB-02',
    'Room selection, final mobile design',
    'hero-mobile-r2.webp',
    '720 / 932',
    'The same step on a phone: under “Nossas sugestões para você”, the Luxo | Individual room card with its photo slider, capacity and description.',
  ),
};

/* ── 01 Continuous product evolution ─────────────────────────────────── */

export const evolution = {
  label: 'Continuous product evolution',
  heading: 'One engine, many hotels, two kinds of user.',
  body: [
    'Letsbook runs inside each hotel’s own website. The hotel is Pmweb’s customer; its guests are the people who book. Every change had to work for both, and for hotels that set up their rooms, rates and policies in their own way.',
    'The product was never finished. Hotel customers asked for features, competing engines raised the bar, and travel habits shifted with the pandemic. From 2019 to 2021 I was the primary designer responsible for it, with Matheus Rothen, my UX manager, and a multidisciplinary product team.',
  ],
  perspectives: [
    { title: 'Hotels', text: 'The business customers. Their feedback and requests reached the team through Customer Success and the commercial team.' },
    { title: 'Travellers', text: 'The people who book. What they weigh when choosing a stay, and what the booking asks of them.' },
    { title: 'Market', text: 'Omnibees, the main competitor, and the other engines hotels could choose instead.' },
  ],
  before: img(
    'LB-03',
    'Room selection as it was',
    'ab-a.webp',
    '1400 / 2197',
    'The earlier room-selection page: the hotel summary, then a table with columns for room type, conditions, average price per night and number of rooms, and an empty grey cart.',
  ),
  beforeCaption: 'Room selection as it was: one table for rooms, conditions and prices (variant A of the 2020 test board). The hotels in these designs are Letsbook clients, as drawn in the design files.',
};

/* ── 02 Structuring product development ──────────────────────────────── */

export const structure = {
  label: 'Structuring product development',
  heading: 'Deciding what enters the product.',
  body: [
    'Ideas reached the product from many directions: Customer Success, the commercial team, hotel customers and the market. My proposal named the problem plainly: many of these ideas got lost, or became priorities without a defined method.',
    'I proposed a structure that weighs three views before anything reaches the backlog, the client’s, the company’s and the user’s, fed by what Customer Success and the commercial team hear. Benchmark studies, a value proposition and separate studies with travellers and with hotels compare what people say they want with what they actually use or buy. Lean Startup was its backbone: until it is tested, everything is a hypothesis.',
  ],
  process: board(
    'LB-04',
    'The proposal for deciding what enters the product',
    'process-en',
    [1400, 1102],
    [4000, 6162],
    'The proposal’s first phase: the client’s view (Product Manager), the company’s view (Product Owner) and the user’s view (UX Strategy), with inputs from Customer Success and the commercial team, joining into benchmark studies, a value proposition and studies with travellers and with hotels, beside five Lean Startup research methods.',
    'My proposal, reproduced in English from the original board: the pre-backlog planning, the execution roles, the Lean Startup skeleton and the first steps at Pmweb. It is shown as a proposal: company-wide adoption is not claimed.',
  ),
  processOriginal: {
    title: 'Processo definido para o que entra no produto',
    summary: 'The original proposal in Portuguese, in four pages, with its diagrams.',
    note: 'A colleague’s first name is masked in two places.',
    pages: [
      page('LB-04-1', 'Phase 1 · Pre-backlog planning', 'orig-process-phase1', [3234, 3190], 'The original first phase: the client’s, the company’s and the user’s views, the inputs from Customer Success and the commercial team, the four studies and the Lean Startup methods, in Portuguese.'),
      page('LB-04-2', 'Phase 2 · Execution', 'orig-process-phase2', [3675, 900], 'The original second phase: Project Manager, UX Designer, Dev and Quality Assurance, each with its responsibilities, in Portuguese.'),
      page('LB-04-3', 'Skeleton methodology', 'orig-process-skeleton', [1775, 1975], 'The original Lean Startup skeleton: three principles, the MVP and where UX and UX Strategy come in, in Portuguese.'),
      page('LB-04-4', 'First steps at Pmweb', 'orig-process-steps', [2600, 925], 'The original first steps at Pmweb, five boxes with their descriptions, in Portuguese.'),
    ],
  } satisfies OriginalDoc,
  question: {
    text: 'How can we better choose what goes into the product?',
    source: 'The question at the centre of my proposal, translated from Portuguese.',
    status: 'I proposed the method and structured the repositioning project with it. Its formal adoption across the company is not documented, so it is not claimed.',
  },
  inputs: [
    { label: 'The client’s view', role: 'Product Manager', text: 'Business, technology and UX together: the strategy and the roadmap.' },
    { label: 'The company’s view', role: 'Product Owner', text: 'The solution and the backlog: how stories are defined and accepted.' },
    { label: 'The user’s view', role: 'UX Strategy', text: 'Business strategy, value innovation and validated user research.' },
    { label: 'Inputs from customers', role: 'Customer Success, Commercial', text: 'In direct contact with hotels and with the market.' },
  ],
  repositioning: {
    heading: 'The repositioning project',
    text: 'I structured the repositioning project in five phases. The research and benchmark boards that follow carry the labels of phases 1, 3 and 4.',
    phases: [
      { n: 'Phase 1', en: 'Hypotheses about traveller profiles; a survey sent to validate them.' },
      { n: 'Phase 2', en: 'Refining the profiles; reviewing Letsbook as it was.' },
      { n: 'Phase 3', en: 'Research focused on the profiles, compared with the product.' },
      { n: 'Phase 4', en: 'A benchmark of tourism and business engines; conversion optimisation.' },
      { n: 'Phase 5', en: 'Reviewing the backlog; planning the next actions.' },
    ],
    source: 'From the Figma page of the repositioning project, translated from Portuguese.',
  },
  customerSuccess: {
    heading: 'Customer Success, the line to hotels',
    text: 'Customer Success was our direct connection with hotel customers. They took part in user testing, brought feedback from existing hotels and requests from new ones, helped us understand what customers needed, and supported the research. Through them, the hotels’ side and the travellers’ side met in the same decisions.',
  },
};

/* ── 03 Understanding booking decisions ──────────────────────────────── */

export const decisions = {
  label: 'Understanding booking decisions',
  heading: 'What travellers weigh before they book.',
  body: [
    'I began with secondary research: what third-party studies said about how people choose a leisure stay. The board groups ten decision factors and four studies, from 2012 to 2020. The last describes the pandemic: guests hesitant to book far ahead, flexible cancellation and cleanliness becoming expectations.',
    'These are dated, third-party findings, kept with their sources. None of them is a Letsbook measurement.',
  ],
  factors: [
    { en: 'Price' },
    { en: 'Promotions and loyalty' },
    { en: 'Location' },
    { en: 'Rooms' },
    { en: 'Facilities' },
    { en: 'Innovative extras' },
    { en: 'Brand positioning' },
    { en: 'Others’ opinions' },
    { en: 'Flexible policies' },
    { en: 'Cleanliness' },
  ],
  studies: [
    { year: '2012', source: 'CABI, Leisure Tourism', text: 'Location still the primary factor in choosing a hotel; price and past experience next.' },
    { year: '2012', source: 'Academic paper (Hippocampus)', text: 'Respondents chose for location (31.5%), a recommendation (28.8%), price (25.3%), a promotion (22%) and facilities (15.9%).' },
    { year: '2018', source: 'Hospedin blog', text: 'Booking.com: 59% of Brazilian travellers pick “instagrammable” stays. Toluna: location and view were the most memorable part of a stay for 33%.' },
    { year: '2020', source: 'SiteMinder', text: 'Guests hesitant to book far ahead, cancellation fees relaxed across the industry, cleaning and safety reassured, a craving for new experiences.' },
  ],
  profilesIntro:
    'Eight traveller profiles, taken from a published guide to guest types written for holiday rentals. They are secondary profiles, not validated personas: their value is in the questions I added to each, about what the engine could show or offer.',
  profiles: [
    {
      en: 'Families with small children',
      need: 'Parents research carefully, including what makes daily life easier in another city.',
      notes: ['List baby amenities among the hotel’s highlights.', 'Let room photos carry notes such as pool protection.', 'Feature hotels whose audience is families.'],
    },
    {
      en: 'Business travellers',
      need: 'Increasingly interested in rental-style stays.',
      notes: [],
    },
    {
      en: 'Backpackers',
      need: 'Looking for good value.',
      notes: [],
    },
    {
      en: 'Large groups',
      need: 'Space decides: a private, comfortable and economical place.',
      notes: ['Make each room’s capacity clear and prominent.', 'Should bed arrangement be selectable?', 'Show parking in the hotel’s details; let guests request a space?'],
    },
    {
      en: 'Couples',
      need: 'Often celebrating something, an anniversary or a honeymoon.',
      notes: ['Make the hotel’s special touches clear; suggest extras and experiences.'],
    },
    {
      en: 'Travellers with pets',
      need: 'Many will not travel without them, and many places refuse animals.',
      notes: ['A space in the hotel’s details for its pet rules.', 'A check to say a pet is coming, and how many?', 'Suggest extras or experiences for pets.'],
    },
    {
      en: 'Luxury guests',
      need: 'The most comfort possible while away from home.',
      notes: ['Show distances, advantages and privileged views.', 'Large photos, easy to browse.', 'Make extras and experiences clear.'],
    },
    {
      en: 'Seniors',
      need: 'Like everyone else: well looked after, and pleasantly surprised.',
      notes: ['Show the special care available.', 'Promotional prices by age?'],
    },
  ],
  questionnaire: {
    heading: 'The questionnaire',
    text: 'Phase 3 asked travellers how the pandemic had changed the way they travel, each question asked twice: before the pandemic, and now. The last one offered the same ten factors as the research. The questionnaire was administered; its responses are no longer available, so no results are shown.',
    questions: [
      { en: 'What was your most common type of trip before the pandemic? And now?' },
      { en: 'Who did you usually travel with? And now?' },
      { en: 'Where did you usually stay? And now?' },
      { en: 'What mattered most when choosing where to stay? (choose up to 3)' },
    ],
  },
  board: board(
    'LB-05',
    'The research board',
    'research-en',
    [1600, 1055],
    [4400, 7674],
    'The research board: “Phase 1 | Secondary data”, with ten decision factors on the left and four studies, each with its factors ranked in boxes.',
    'The research board, reproduced in English from the original: secondary data, the eight profiles with the guide’s advice and my notes, and the full survey script.',
  ),
  original: {
    title: 'Pesquisa',
    summary: 'The original research board in Portuguese, in three pages, with the studies’ sources.',
    pages: [
      page('LB-05-1', 'Phase 1 · Secondary data', 'orig-research-secondary', [6140, 2480], 'The original secondary data: ten decision factors and four studies, each with its source link and its factors ranked in boxes, in Portuguese.'),
      page('LB-05-2', 'Phase 1 · Purchase profiles', 'orig-research-profiles', [3806, 1540], 'The original purchase profiles: a generic profile and eight traveller profiles, with the guide’s advice and my notes, in Portuguese.'),
      page('LB-05-3', 'Phase 3 · Survey script', 'orig-research-survey', [656, 3808], 'The original survey script, question by question, in Portuguese.'),
    ],
  } satisfies OriginalDoc,
};

/* ── 04 Competitive landscape ─────────────────────────────────────────── */

export const competition = {
  label: 'Competitive landscape',
  heading: 'Six engines, read as products.',
  body: [
    'I analysed six booking engines page by page, from the home page to the cart. For each I noted opportunities, parity and disadvantages, wrote a short reading of its UX and positioning, summed up its strategy in a few words, and listed the questions it raised for Letsbook.',
    'Omnibees mattered most. In my words on the board, it was the engine with the strategies closest to Letsbook, and so the main and most sensitive competitor.',
  ],
  omnibees: {
    quote:
      'Despite having many rates, it chose to show the minimum needed on the page, avoiding repeated information or very detailed descriptions. I believe Letsbook still had fewer clicks and a faster booking, but the larger amount of information increases the user’s decision time, making the choice more tiring.',
    quoteSource: 'From my analysis of Omnibees, translated',
    question: 'Do the rates really need this much detail and text?',
    highlighted: [
      'With no results, a call to action to see the same dates at another hotel',
      'A shorter hotel section, less scrolling',
      'Icons for the hotel’s main advantages and facilities',
      'A photo slider, without opening the photos',
      'A TripAdvisor rating',
    ],
  },
  engines: [
    {
      name: 'Omnibees',
      words: 'Dynamic, lively, attractive, direct, leisure-oriented, economic advantages',
      noted: 'Rates summarised with keywords; amenity icons; a shorter hotel section; a photo slider; breadcrumbs; a best-price guarantee.',
      question: 'Do the rates really need this much detail and text?',
    },
    {
      name: 'SynXis',
      words: 'Fixed, formal, analytical, clean, trustworthy',
      noted: 'Rates hidden at first; room comparison; one visible, summarised booking policy; filters by price, rooms and rates.',
      question: 'Could the rates move to a second view? Should extras be offered at the moment of purchase?',
    },
    {
      name: 'Hsystem',
      words: '— (left blank on the board)',
      noted: 'Rates without long descriptions, details on hover; room video; highlighted payment options; a best-price tag; a detailed summary.',
      question: 'Should the hotel’s information sit at the top or the end of the page? Should summaries be more detailed?',
    },
    {
      name: 'GuestCentric',
      words: 'Concentrated, sophisticated, grouped',
      noted: 'Calendar, rooms and extras on one screen; rates in a second view; highlight tags such as “Best offer”.',
      question: 'Is it important to ask for the number of rooms first?',
    },
    {
      name: 'NetAffinity',
      words: 'Diverse, complete, summarised, clean, organised, succinct',
      noted: 'Separate entry paths for rooms, spa, restaurant and gift vouchers; a confusing rate table without a total for the stay.',
      question: 'Should different products have their own, personalised flows?',
    },
    {
      name: 'La Torre',
      words: 'Relaxed, personal, available, simple, direct and committed',
      noted: 'Its own engine for a single hotel: pets, sharing, favourite rooms, a cart for several purchases.',
      question: 'Do we really need every rate in the first view?',
    },
  ],
  board: board(
    'LB-07',
    'The competitive analysis board',
    'benchmark-en',
    [1800, 1040],
    [4500, 4208],
    'Six columns, Omnibees, SynXis, Hsystem, GuestCentric, NetAffinity and La Torre, each with a reading of its UX and positioning, its strategy in a few words, numbered findings and the questions it raised.',
    'The full competitive analysis, reproduced in English from the original board: each engine’s reading, its opportunities, parity and disadvantages by page, and its questions. Items boxed on the original are marked; the annotated screens are in the original document.',
  ),
  original: {
    title: 'Benchmarks',
    summary: 'The original analysis in Portuguese, one page per engine: the annotated screens, the reading of each engine, its opportunities, parity and disadvantages, and its questions.',
    pages: [
      page('LB-07-1', 'Omnibees', 'orig-bench-omnibees', [2380, 4560], 'The original Omnibees column: annotated screens of its booking flow on desktop and mobile, then the UX and positioning text, its strategy in words, and its opportunities, parity and disadvantages, in Portuguese.'),
      page('LB-07-2', 'SynXis', 'orig-bench-synxis', [1530, 5220], 'The original SynXis column: annotated screens, the reading of its UX and positioning, and its findings, in Portuguese.'),
      page('LB-07-3', 'Hsystem', 'orig-bench-hsystem', [1850, 7550], 'The original Hsystem column: a long annotated room page and cart, the reading of its UX and positioning, and its findings, in Portuguese.'),
      page('LB-07-4', 'GuestCentric', 'orig-bench-guestcentric', [2220, 4050], 'The original GuestCentric column: annotated screens, the reading of its UX and positioning, and its findings, in Portuguese.'),
      page('LB-07-5', 'NetAffinity', 'orig-bench-netaffinity', [1700, 4220], 'The original NetAffinity column: annotated screens, the reading of its UX and positioning, and its findings, in Portuguese.'),
      page('LB-07-6', 'La Torre', 'orig-bench-latorre', [1950, 4200], 'The original La Torre column: annotated screens, the reading of its UX and positioning, and its findings, in Portuguese.'),
    ],
  } satisfies OriginalDoc,
};

/* ── 05 From research to design ──────────────────────────────────────── */

export const opportunities = {
  label: 'From research to design',
  heading: 'From questions to changes in the product.',
  body: [
    'The benchmark ended in a board of its own: improvements based on the benchmarks. Six observations became changes to the room page, each drawn against the page as it was. All six were implemented.',
    'Some answered the travellers’ side too. Large photos that are easy to browse were among my notes for luxury guests; a shorter hotel section was on the Omnibees list.',
  ],
  improvements: [
    {
      title: 'Icons for the hotel’s main facilities',
      from: 'Omnibees',
      media: img('LB-08', 'Facility icons, before and after', 'imp-icons.webp', '1800 / 489', 'Two versions of the Enotel Acqua Club summary: a long list of facilities, then the same with a row of facility icons.'),
    },
    {
      title: 'Browse photos without opening them',
      from: 'Omnibees',
      media: img('LB-09', 'Photo slider, before and after', 'imp-slider.webp', '1800 / 403', 'The room table before and after: a small thumbnail becomes a larger photo with arrows to browse.'),
    },
    {
      title: 'Breadcrumbs for the booking steps',
      from: 'Omnibees, Hsystem',
      media: img('LB-10', 'Breadcrumbs, before and after', 'imp-breadcrumbs.webp', '1800 / 446', 'The room table before and after: a step bar is added above it, Hotéis, Quartos, Extras, Confirmação.'),
    },
    {
      title: 'A best-price tag',
      from: 'Hsystem',
      media: img('LB-11', 'Best-price tag, before and after', 'imp-tag.webp', '1800 / 403', 'The room table before and after: a green “Melhor oferta” tag under the price.'),
    },
    {
      title: 'Room videos',
      from: 'Hsystem',
      media: img('LB-12', 'Room video', 'imp-video.webp', '1800 / 475', 'A play button on the room photo, and the video opened in a lightbox over the page.'),
    },
    {
      title: 'Payment options in view',
      from: 'Hsystem',
      media: img('LB-13', 'Payment options, before and after', 'imp-payment.webp', '1800 / 475', 'The room table before and after: a highlighted line above it about paying in up to five instalments.'),
    },
  ],
  hotel: {
    title: 'A shorter hotel section',
    text: 'The hotel’s description and facilities shrink to a summary with a “read more” link, so the rooms start higher on the page.',
    before: img('LB-14', 'Hotel section, before', 'hotel-before.webp', '1400 / 3217', 'The room page with the hotel’s full description and a long list of facilities above the rooms.'),
    after: img('LB-15', 'Hotel section, after', 'hotel-after.webp', '1400 / 3488', 'The room page with a shorter hotel summary and icons, the rooms starting higher.'),
  },
};

/* ── 06 Testing room and rate selection ──────────────────────────────── */

export const experiment = {
  label: 'Testing room and rate selection',
  heading: 'How much should a room say at once?',
  body: [
    'One room could carry a dozen rates: normal, with or without cancellation, pay now, pay at the hotel, part now and part later, offers exclusive to a card or a device. The benchmark kept asking how much a rate needs to say; this test put a related question to travellers. I formulated the hypothesis and proposed the experiment; Matheus and I analysed the results together.',
  ],
  hypothesis: {
    en: 'Users will interact more with the photos, interact less with the rates, and spend less time choosing a room.',
  },
  variants: [
    {
      key: 'A',
      title: 'The page as it was',
      text: 'One table for rooms, conditions and prices.',
      layout: 'One table',
      rates: 'Every rate, as table rows',
      monitored: 'Time on the page',
      media: img('LB-16', 'Variant A', 'ab-a.webp', '1400 / 2197', 'Variant A: the earlier room table.'),
    },
    {
      key: 'B',
      title: 'Room cards, every rate open',
      text: 'Each room as a card with its photos, and all of its rates listed beneath it.',
      layout: 'A card per room',
      rates: 'Every rate, open',
      monitored: 'Description opens, rate opens, time on the page',
      media: img('LB-17', 'Variant B', 'ab-b.webp', '1400 / 4790', 'Variant B: room cards with every rate listed under each room, each rate with its conditions, price and a Nº de quartos selector.'),
    },
    {
      key: 'C',
      title: 'One suggested rate per room',
      text: 'The cheapest regular rate shown, marked as suggested; the others behind a “see others” link.',
      layout: 'A card per room',
      rates: 'One suggested rate; others behind a link',
      monitored: 'Description opens, time on the page',
      media: img('LB-18', 'Variant C', 'ab-c.webp', '1400 / 3249', 'Variant C: room cards each showing one suggested rate, with a link “Ver outras” and tabs for rates and room details.'),
    },
  ],
  outcome: {
    board: 'The test board marks C as the winning option, and the final desktop designs follow it. The result itself is not on the board; I confirm it from the project.',
    result: 'B won the test, with more clicks.',
    implemented: 'B went live, with every rate of a room expanded.',
    data: 'The test’s numbers are no longer available, so none are given.',
  },
};

/* ── 07 Simplifying booking rules ─────────────────────────────────────── */

export const rules = {
  label: 'Simplifying booking rules',
  heading: 'Rules guests should never have to learn.',
  body: [
    'Behind every booking sat rules defined by the wider product team. Rooms in one reservation must share payment and refund conditions. Every room needs an adult. The rooms chosen must hold everyone in the search. My part was to make the interface carry those rules, so a guest meets them as clear choices instead of errors at the end.',
    'Try them below, in a retrospective prototype I built in 2026 with code and AI tools from the original rules and screens.',
  ],
  table: [
    { rule: 'Rooms in one booking share payment and refund conditions', design: 'The first rate chosen sets the conditions; rates that differ are disabled, with the reason in a tooltip.' },
    { rule: 'At least one adult in every room', design: 'Choosing more rooms than adults asks whether to add adults, showing the change.' },
    { rule: 'The rooms must hold everyone searched for', design: 'A running count of the people placed; continuing short offers two ways out: change the search, or choose more rooms.' },
    { rule: 'Guests are placed in rooms in the next step', design: 'The total is shown as an estimate for the party until then.' },
  ],
  evidence: [
    img('LB-19', 'The suggested rate, pinned', 'rule-card.webp', '1200 / 450', 'A room card: Luxo | Individual, the suggested Tarifa Normal pinned with a mark showing two rates selected, the Nº de quartos selector and the Tarifas tab.'),
    img('LB-20', 'At least one adult per room', 'modal-adults.webp', '900 / 607', 'A modal saying every room needs at least one adult and asking whether to raise the number of adults from 2 to 3, with buttons to increase or not.'),
    img('LB-21', 'Not everyone fits', 'modal-capacity.webp', '900 / 562', 'A modal saying the search was for 6 people but the rooms chosen only fit 4, with two options: change the search, or choose more rooms.'),
    img('LB-22', 'Placing everyone', 'cart-progress.webp', '1200 / 774', 'Two cart states: 3 of 7 people placed, with a partial bar, then everyone placed.'),
  ],
  evidenceCaption: 'From the design files, as the interface shipped, in Portuguese: the pinned suggested rate, the two validation modals and the running count.',
  mobile: img('LB-23', 'The same rules on mobile', 'mobile-modals.webp', '1100 / 829', 'The two validation modals on a phone, over the search results.'),
  compare: {
    title: 'Comparing rooms',
    text: 'A comparison of up to four rooms, with rules of its own: items in a fixed order, items no room has are hidden, those most rooms lack go to the bottom, and nothing that varies by rate is compared.',
    media: img('LB-24', 'Room comparison', 'compare-modal-r2.webp', '1600 / 1067', 'A room-comparison modal with four rooms side by side, the recommended one highlighted, and rows for size, capacity, children, beds, air conditioning, accessibility, balcony and bathtub.'),
  },
};

export const prototypeIntro = {
  label: 'Interactive',
  heading: 'Explore the booking logic',
  text: 'Change the number of adults and children, choose rooms and rates, then continue. The first rate you pick sets the payment and refund conditions for the whole booking, every room needs an adult, and the rooms must hold everyone in the search. The interface stays in Portuguese, as it shipped; a panel underneath explains each rule in English as it fires.',
  tryList: ['Pick a rate, then one with other conditions', 'Choose more rooms than adults', 'Continue before everyone has a room'],
};

/* ── 07b The booking-logic prototype: documented rules and values only ── */

export type BookingPayment = 'both' | 'now' | 'hotel';
export type BookingRate = {
  id: string;
  name: string;
  payment: BookingPayment;
  refundable: boolean;
  breakfast: boolean;
  price: number;
  was?: number;
  suggested?: boolean;
};
export type BookingRoom = { id: string; name: string; capacity: string; adults: number; children: number; available: number; photo: string; photoAlt: string };

/**
 * The rates and prices drawn for “Luxo | Individual” in variant B (2020 board), with their own
 * conditions; the board applies the same behaviour to every room (“Mesma coisa para os outros
 * quartos”), so each room reuses the list. Capacities are the rooms' own; “Restam 3 quartos!” sets
 * availability. Hotel, nights and party are sample values, as in the designs.
 */
export const booking = {
  hotel: 'Enotel Convention & Spa',
  place: 'Porto de Galinhas / PE',
  nights: 3,
  search: { adults: 4, children: 2 },
  rates: [
    { id: 'normal', name: 'Tarifa Normal', payment: 'both', refundable: false, breakfast: true, price: 100, was: 110, suggested: true },
    { id: 'sem-cancelamento', name: 'Tarifa Sem Cancelamento', payment: 'both', refundable: false, breakfast: true, price: 150 },
    { id: 'cancelamento', name: 'Tarifa Cancelamento', payment: 'both', refundable: true, breakfast: false, price: 150 },
    { id: 'pague-agora', name: 'Tarifa Pague Agora', payment: 'now', refundable: true, breakfast: true, price: 200 },
    { id: 'pague-no-hotel', name: 'Tarifa Pague no Hotel', payment: 'hotel', refundable: true, breakfast: true, price: 180 },
  ] satisfies BookingRate[],
  rooms: [
    { id: 'luxo-individual', name: 'Luxo | Individual', capacity: 'Até 3 adultos e 1 criança.', adults: 3, children: 1, available: 3, photo: `${dir}/room-luxo-individual.webp`, photoAlt: 'Two single beds by a green wall.' },
    { id: 'master', name: 'Master', capacity: 'Até 5 adultos. Não permitido crianças.', adults: 5, children: 0, available: 3, photo: `${dir}/room-master.webp`, photoAlt: 'Towels folded as two swans on a bed.' },
  ] satisfies BookingRoom[],
  messages: {
    incompatible: 'Desculpe, mas não é possível selecionar quartos com condições de pagamento e reembolso diferentes.',
    adults: 'É necessário pelo menos um adulto em cada quarto selecionado.',
    adultsAsk: 'Deseja aumentar o número de adultos em sua reserva?',
    estimate: 'Este valor é uma estimativa. No próximo passo, você poderá distribuir os hóspedes da melhor forma.',
    empty: 'Adicione itens ao lado',
  },
  note: 'Retrospective prototype, built in 2026 with code and AI tools from the original rules and screens. It is not the production engine: rates and prices are the sample values drawn for one room, reused for every room as the board specifies.',
};

/* ── 08 Pricing transparency ──────────────────────────────────────────── */

export const pricing = {
  label: 'Pricing transparency',
  heading: 'One summary, from the first room to payment.',
  body: [
    'The cart had to explain nightly prices, nights, taxes, savings and what to pay now or at the hotel, on desktop and in the app. Version 2 names the hotel, its address and the dates instead of a generic “Cart”, multiplies each room’s price by its nights, and keeps the same cart to the end of the purchase on the web, as it already was on mobile.',
  ],
  web: {
    before: img('LB-25', 'Cart, web V1', 'cart-web-v1-r2.webp', '1200 / 1069', 'Two versions of the first web cart: rooms with their guests and prices, the total, the savings and the count of people placed.'),
    withValue: img('LB-26', 'Cart, web V2, taxes with their value', 'cart-v2-value.webp', '560 / 1140', 'The second web cart for Hotel Wood: two rooms, each R$ 500,00 × 3 noites, a line for taxes with its value, and the total.'),
    withNote: img('LB-27', 'Cart, web V2, total with a note', 'cart-v2-note.webp', '560 / 1229', 'The same cart without the tax line: the total with an asterisk and a note that taxes are included.'),
  },
  taxes: {
    hypothesis: { en: 'Which way of showing taxes converts better? We believe users prefer the values itemised from the start.' },
    note: 'Both treatments were designed for the test. Which one went live is not recorded in the materials, so neither is marked.',
  },
  conditions: [
    { title: 'Flexible', en: 'Part before, part after', example: '50% paid at the hotel, plus 50% now in up to 6 instalments' },
    { title: 'Flexible, optional', en: 'Optionally split', example: 'At the hotel, or 50% now' },
    { title: 'Optional', en: 'Before or after', example: 'At the hotel, or now in up to 6 instalments' },
  ],
  app: {
    before: img('LB-29', 'Cart, app V1', 'cart-app-v1.webp', '1200 / 960', 'The first app cart, dark, with two rooms, taxes and a total.'),
    after: img('LB-30', 'Cart, app V2', 'cart-app-v2-r2.webp', '1300 / 852', 'The redesigned app cart, closer to the web: the hotel and dates in the header, rooms with their nights, and the two tax treatments.'),
    note: 'The app version was brought closer to the web, including colours some clients had asked about.',
  },
  flow: img('LB-31', 'Mobile booking flow', 'mobile-flow.webp', '2000 / 693', 'Five phone screens: the cart as an estimate for 6 people, search results warning that 6 people need more than one room, a room chosen with 4 of 6 people placed, and the guest form for each room.'),
  failed: img('LB-32', 'Payment failed', 'payment-failed.webp', '600 / 1140', 'A booking summary with a red payment-failed tag, a booking code, and the note that the booking will wait for a valid payment until a stated time before it is cancelled.'),
  failedText: 'When a payment fails, the booking is held with its code, and the summary says until when it will wait for a valid payment.',
};

/* ── 09 Implementation & outcomes ────────────────────────────────────── */

export const outcomes = {
  label: 'Implementation & outcomes',
  heading: 'What I did, with whom, and what shipped.',
  levels: [
    {
      title: 'Product strategy',
      items: ['Proposed a structure for deciding what enters the product', 'Structured the repositioning project in five phases', 'Kept hotel requests, traveller needs and competition in the same frame'],
    },
    {
      title: 'Discovery and experimentation',
      items: ['Secondary research and eight traveller profiles', 'The questionnaire, administered', 'The six-engine competitive analysis', 'Hypotheses and A/B test proposals; results analysed with Matheus'],
    },
    {
      title: 'Design and delivery',
      items: ['Room cards replacing the table', 'Rate compatibility, guest allocation and validation', 'Cart V2 on desktop and mobile', 'Error prevention and recovery paths'],
    },
  ],
  collaboration: [
    { who: 'Matheus Rothen', href: 'https://www.linkedin.com/in/matheus-rothen-708519175/', role: 'UX manager', text: 'Design guidance, reviews, discussions of my recommendations, and the analysis of the experiments with me.' },
    { who: 'Customer Success', role: 'The line to hotels', text: 'User testing, hotel feedback and requests, and support for the research.' },
    { who: 'The product team', role: 'Multidisciplinary', text: 'Defined the business rules and built the selected solutions.' },
  ],
  shipped: {
    heading: 'Implemented',
    items: [
      'The six benchmark-based improvements',
      'A shorter hotel section',
      'Room cards replacing the table, with every rate expanded',
      'Rate compatibility',
      'Guest allocation and validation modals',
      'Cart V2 on desktop and mobile',
    ],
  },
  note: 'The experiments ran and the selected solutions were implemented. The historical results are not available, so no conversion, revenue or test figures are claimed.',
};

export const credits = {
  label: 'Credits',
  statement:
    'Letsbook is a Pmweb product. I was the primary designer responsible for it, working with Matheus Rothen, my UX manager, Customer Success and a multidisciplinary product team.',
  items: [
    { label: 'Company', value: 'Pmweb' },
    { label: 'My role', value: 'UX/UI Designer' },
    { label: 'UX manager', value: 'Matheus Rothen' },
    { label: 'Period', value: '2019–2021' },
  ] satisfies CaseMetaItem[],
  link: { label: 'Letsbook website', href: 'https://www.pmweb.com.br/en/letsbook/', note: 'The product today, at Pmweb' },
  manager: { label: 'Matheus Rothen on LinkedIn', href: 'https://www.linkedin.com/in/matheus-rothen-708519175/' },
  next: { label: 'Back to all work', href: '/work' },
};
