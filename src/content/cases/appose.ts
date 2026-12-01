/**
 * Appose (2024): an in-house brand evolution at Appose, an AI-powered platform for workforce
 * skills and organisational development, where I work. Not a client project, not a rebrand: the
 * existing symbol was kept and refined, a new colour chosen, and the identity carried into the
 * product's colours, the website's visual elements (with Asem H.) and marketing material.
 *
 * Sources:
 * - The original logo: rendered from appose.com as archived by the Wayback Machine (October 2023).
 * - "Options colors.pdf" and "Color decition.png": the colour exploration (five colours, each
 *   with pros, cons, meaning, competitors and the same product screen in that colour).
 * - "Process purple.pdf" / "Process.png": shade testing, logo refinement, assets and UI proposals.
 * - "Brand Sample.pdf": the approved brand guidelines, the authority for final values.
 * - appose.com (captured November 2026) and four LinkedIn posts supplied by me.
 * Product screens are proposals from the exploration; organisation names, user names and logos
 * in them are blurred. Nothing here claims a proposal shipped, or any measured result.
 */
import type { CaseMedia, CaseMetaItem, CaseSwatchGroup, CaseTheme } from './types';

const dir = '/work/appose';

export type Shot = CaseMedia & { width: number; height: number };

const shot = (id: string, title: string, file: string, alt: string, size: [number, number], extra: Partial<Shot> = {}): Shot => ({
  id,
  title,
  type: 'image',
  src: `${dir}/${file}`,
  alt,
  aspectRatio: `${size[0]} / ${size[1]}`,
  width: size[0],
  height: size[1],
  ...extra,
});

/** Appose's approved colours, from the brand guidelines. */
export const apposeTheme: CaseTheme = {
  base: '#0A0A0A', // deep dark
  surface: '#2A2767', // deep purple
  accent: '#625DF5', // indigo purple
  onAccent: '#FFFFFF',
  line: '#625DF5',
  art: '#2A2767',
  artDeep: '#0A0A0A',
};

export const project = {
  title: 'Appose',
  subtitle: 'Evolving the identity behind an AI-powered people platform',
  meta: [
    { label: 'Company', value: 'Appose, in-house' },
    { label: 'Year', value: '2024' },
    { label: 'Status', value: 'Approved, in use' },
    { label: 'Country', value: 'Germany' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Brand Identity', 'Visual System', 'UI Colour'],
  hero: shot('AP-00', 'The evolved identity', 'brand-hero.webp', 'The Appose logo, a purple circular symbol beside the wordmark, above the line “Unlock full workforce potential” on near-black, with faint purple rings.', [2140, 1238]),
  link: { label: 'appose.com', href: 'https://www.appose.com/' },
  headline: 'A familiar symbol, a wider language.',
  body: 'An in-house brand evolution that began with a familiar symbol and grew into a more cohesive visual language for the product and its communication. Appose is an AI-powered platform for workforce skills, competencies and organisational development, and the company I work for.',
};

export const symbol = {
  label: 'The starting point',
  heading: 'A familiar symbol, a new direction.',
  body: [
    'The original logo set a turquoise circular symbol inside the wordmark, in place of the “o”. The aim was not a new brand: keep what people recognised, and make it feel current.',
  ],
  before: shot('AP-01', 'The original logo', 'logo-original.webp', 'The original Appose logo: the lowercase wordmark in black with a turquoise circular symbol, made of broken rings, in place of the “o”.', [2305, 686], { caption: 'Before: the symbol inside the word, in turquoise.' }),
  after: shot('AP-02', 'The evolved logo', 'logo-final.webp', 'The evolved Appose logo: the same circular symbol, now in indigo purple, set before a black wordmark.', [2201, 623], { caption: 'After: the symbol before the word, in indigo purple.' }),
  changesLabel: 'What changed',
  changes: [
    'The circular symbol stays, refined, and moves in front of the wordmark.',
    'The same typeface, with squared corners to sit better beside Inter.',
    'Alignment between symbol and letters corrected.',
    'A new brand colour: indigo purple.',
  ],
};

export type ColourOption = { name: string; pros: string[]; cons: string[]; media: Shot };

export const colour = {
  label: 'Finding the right colour',
  heading: 'Technology, and the people.',
  body: [
    'I compared five directions: blue, green, yellow, orange and purple. Each was judged on personality, on direct and indirect competitors, and on the same product screen recoloured, so the choice was made in context.',
    'Purple won as a middle ground: blue for the technical, data-driven side of the platform, pink and red for its human purpose. That was the project’s rationale, not a law of colour.',
  ],
  quote: 'I like the purple option, it is a mix of blue (tech) and pink (people).',
  quoteLabel: 'From the colour exploration',
  conceptLabel: 'The colour concept, from the brand guidelines',
  conceptCaption: 'People + Technology meet in purple; the symbol links People, Company and Industry.',
  concept: shot('AP-10', 'People + Technology', 'concept-people-technology.webp', 'Two overlapping circles, red for People and blue for Technology, meeting in purple; below, People, Company and Industry linked by the circular symbol.', [519, 773], { caption: 'The colour concept, from the brand guidelines.' }),
  switchLabel: 'The same screen in each colour',
  switchNote: 'Exploration samples: none of these screens is the final colour. Purple was chosen as a direction; the shade itself came from the next step.',
  options: [
    {
      name: 'Blue',
      pros: ['Many easy tones; calm on the eyes.'],
      cons: ['Hard to stand out: most tech companies use it.'],
      media: shot('AP-11', 'Blue', 'colour-blue.webp', 'A product screen with blue actions and tags, from the colour exploration.', [1621, 1204]),
    },
    {
      name: 'Green',
      pros: ['Less common; many tones that combine well.'],
      cons: ['Every support colour has to match the chosen green.'],
      media: shot('AP-12', 'Green', 'colour-green.webp', 'The same product screen with green actions and tags.', [1760, 1207]),
    },
    {
      name: 'Yellow',
      pros: ['Unique among tech companies; highly visible.'],
      cons: ['Low contrast with white on buttons.'],
      media: shot('AP-13', 'Yellow', 'colour-yellow.webp', 'The same product screen with yellow actions.', [1832, 1208]),
    },
    {
      name: 'Orange',
      pros: ['Unique among tech companies; highly visible.'],
      cons: ['Low contrast with white on buttons.'],
      media: shot('AP-14', 'Orange', 'colour-orange.webp', 'The same product screen with orange actions.', [1759, 1208]),
    },
    {
      name: 'Purple',
      pros: ['Not common in tech; many good tones.'],
      cons: ['No meaning directly tied to the product.'],
      media: shot('AP-15', 'Purple', 'colour-purple.webp', 'The same product screen with purple-pink actions, from the exploration. Not the final shade.', [1735, 1207]),
    },
  ] satisfies ColourOption[],
  note: 'Competitor logos and screens in the original boards are left out; the samples show Appose’s own screen, with names and logos blurred.',
};

export const shades = {
  label: 'Testing shades of purple',
  heading: 'One purple, against black and white.',
  body: ['I tested shades of purple on black and on white, looking for the most professional one that held its contrast on both. The choice was #625DF5.'],
  media: shot('AP-20', 'Shades of purple', 'shades.webp', 'Thirty shades of purple and violet, as small blocks, repeated on a black panel and on white.', [2400, 1058]),
  chosen: { name: 'Indigo purple', hex: '#625DF5' },
  /** the shades tested, in the board's order (read from shades.webp), shown on black and on white */
  tested: [
    '#7A5AF9', '#635AFF', '#5765F2', '#4959F0', '#4C5EF9', '#484DE4', '#4448B9', '#4F3FF6', '#4D4FA9',
    '#3F3FCC', '#5E60F8', '#4F61FD', '#3C68FF', '#512BDC', '#2D106A', '#6D5BCE', '#4A128E', '#33127A',
    '#33127A', '#382081', '#4D367D', '#3D2FC8', '#4510BC', '#625DF5', '#5F4EEE', '#7737FA', '#5A15C5',
    '#4D15C5', '#7E65F4',
  ],
};

export const logo = {
  label: 'Refining the logo',
  heading: 'The same mark, made sharper.',
  body: [
    'I started from the logo on the design system’s cover and added the colour. The font is the same: I squared its corners and fixed alignment problems between the letters and the symbol, so the logo sits better beside Inter, the product’s typeface.',
  ],
  constructionLabel: 'The symbol’s construction: three rings, three dashes, rounded ends, all on one centre.',
  iterations: shot('AP-30', 'Logo refinements', 'logo-iterations.webp', 'The logo in white on black, in seven steps: the wordmark gets heavier and closer to the symbol, then the symbol sits in a white and a purple rounded square.', [1147, 2287], { caption: 'Steps of the refinement, from the process file.' }),
  board: shot('AP-31', 'Identity board', 'brand-board.webp', 'A board of the identity: the logo on near-black, on white and on purple; the symbol alone; a laptop; and the rings enlarged into a pattern.', [1908, 1090], { caption: 'The refined logo across the identity.' }),
};

export const ui = {
  label: 'Colour in the interface',
  heading: 'A brand colour is not every button.',
  body: [
    'The product already relied on black and neutrals. The question was how the new purple should behave there: as recognition, not as the colour of every interactive element.',
  ],
  decisions: [
    {
      title: 'Supporting colours',
      text: 'A small set of colours in harmony with the purple, mainly for charts and data, so the purple stays the brand’s own.',
      media: shot('AP-40', 'Supporting colours', 'ui-support-colours.webp', 'Colour bars: near-black, indigo purple, white and deep purple, then yellow, blue, cyan, green, red and magenta.', [2219, 632]),
    },
    {
      title: 'Less colour, clearer signals',
      text: 'Some components used colour without need, with contrast problems. Removing it makes the colour that remains mean something.',
      media: shot('AP-41', 'Before and after', 'ui-before-after.webp', 'A progress indicator before, as a pale pink pill with pink text that fails contrast checks, and after, as a thin bar with dark text.', [1166, 666]),
    },
    {
      title: 'A softer black',
      text: 'Every pure black #000000 became #0A0A0A, beside pure white kept for contrast with the purple.',
      media: shot('AP-42', 'Near-black', 'ui-near-black.webp', 'The word “Positions” set in #0A0A0A, with its hex code.', [770, 184]),
    },
    {
      title: 'Light panels for long text',
      text: 'Blocks with long paragraphs move from dark to light backgrounds, which are easier to read at length.',
      media: shot('AP-43', 'Reading panel', 'ui-reading-panel.webp', 'A role description in a light grey panel, with synonyms at the side and faint purple rings in the corner.', [2139, 913]),
    },
  ],
  screensLabel: 'Proposed screens',
  screensNote: 'Screens from the exploration, with the colour proposals applied. Not all of them shipped as shown. Organisation and user names are blurred.',
  screens: [
    shot('AP-44', 'Positions', 'ui-positions.webp', 'The Positions page: two summary cards with charts and a table of positions with coloured match bars, on a near-black sidebar.', [1206, 987]),
    shot('AP-45', 'Skills overview', 'ui-skills.webp', 'The skills overview: top and bottom five skills with progress rings and a skill completion gauge.', [1206, 902]),
    shot('AP-46', 'Role templates', 'ui-role-templates.webp', 'Role templates: a purple bar chart of benchmark match, then a table with priorities.', [1206, 802]),
    shot('AP-47', 'Role detail', 'ui-role-detail.webp', 'A role page: the description on a light panel, synonyms, then skills with proficiency bars.', [1206, 1085]),
  ],
};

export const system = {
  label: 'Building the visual system',
  heading: 'Guidelines for the whole brand.',
  body: [
    'The approved guidelines set the logo’s variations, clear space and minimum sizes, the colours with their contrast ratings, the graphic elements built from the symbol’s rings, the favicon, and how the logo may and may not be used.',
  ],
  palette: [
    {
      label: 'Brand colours',
      swatches: [
        { name: 'Indigo purple', hex: '#625DF5' },
        { name: 'Deep purple', hex: '#2A2767' },
        { name: 'Deep dark', hex: '#0A0A0A' },
        { name: 'White', hex: '#FFFFFF' },
        { name: 'Yellow sun', hex: '#F4AF5D' },
      ],
    },
  ] satisfies CaseSwatchGroup[],
  variations: shot('AP-50', 'Logo variations', 'logo-variations.webp', 'Four versions of the logo: purple and white on near-black, purple and black on white.', [1885, 721], { caption: 'Logo variations, positive and negative.' }),
  scales: shot('AP-51', 'Colour scales', 'brand-colours.webp', 'The five brand colours, then scales of grey, purple and amber from 25 to 950, each with its contrast rating.', [2000, 1286], { caption: 'Each colour as a scale, with contrast ratings.' }),
  graphics: shot('AP-52', 'Graphic elements', 'graphics.webp', 'Photos of people inside purple rings with small skill badges, and product cards floating on the rings.', [1739, 1131], { caption: 'Graphics: people and product cards inside the symbol’s rings.' }),
  favicon: shot('AP-53', 'Favicon', 'favicon.webp', 'Six versions of the symbol as an icon: outlined, purple, on purple, on deep purple, and on white.', [1898, 355], { caption: 'The symbol as a favicon and app icon.' }),
  usage: shot('AP-54', 'Logo usage', 'logo-usage.webp', 'The logo on fourteen backgrounds, each marked valid or not valid, from near-black and purple to red, green and busy photos.', [1583, 403], { caption: 'Valid and not valid backgrounds.' }),
};

export const inUse = {
  label: 'The identity in use',
  heading: 'From the logo to everything around it.',
  websiteLabel: 'Website',
  websiteText: 'The evolved identity shaped the Appose website. I worked with Asem H. on its visual elements; the site itself is the work of the team.',
  collaborator: { name: 'Asem H.', href: 'https://www.linkedin.com/in/asem-h-25228a1bb/' },
  website: { ...shot('AP-60', 'Website, home page', 'site-home.webp', 'The appose.com home page from top to bottom: “Workforce Transformation, Turning change into success” with photos and skill cards; customer logos; the role-change chart; a purple band of services; skill data and skill-gap sections; use cases; a black band, “How is Appose different?”; questions; AI Monday Heidelberg-Mannheim; and the footer.', [1600, 9818]), smallSrc: '/work/appose/site-home-small.webp' },
  websiteNote: 'appose.com, captured in November 2026. Scroll inside to see the whole page. There are no screenshots of the earlier site to compare.',
  marketingLabel: 'Marketing',
  marketingText: 'I also design Appose’s social media posts and presentation visuals. A few posts from LinkedIn:',
  posts: [
    shot('AP-70', 'Start free', 'post-start-free.webp', 'LinkedIn post: “Start free. See results fast.” with a product screen and a portrait, on deep blue with purple rings.', [1600, 2000]),
    shot('AP-71', 'Keep up', 'post-winners.webp', 'LinkedIn post: “The winners help their people keep up.” with two smiling people in circles and skill percentages.', [1600, 2000]),
    shot('AP-72', 'The missing piece', 'post-missing-piece.webp', 'LinkedIn post: “The missing piece isn’t more work”, with a glowing puzzle piece.', [1600, 2000]),
    shot('AP-73', 'Taking off', 'post-2025.webp', 'LinkedIn post: “Taking off in 2025 with our customers”, with a rocket in a purple circle.', [1600, 2000]),
  ],
};

export const reflections = {
  label: 'Reflections',
  heading: 'Keep what works, then extend it.',
  body: [
    'Keeping the symbol let Appose change without starting over. Testing the colour on real product screens, not only on the logo, turned a brand decision into a system decision. The interface proposals were the most useful part: they separated the brand’s colour from the colours the product needs to work.',
  ],
};

export const credits = {
  label: 'Credits',
  statement: 'In-house work at Appose, where I work. I redesigned the logo, researched and chose the colour, wrote the brand guidelines, explored the product’s colour system, created visual assets for the website with Asem H., and design the social media and presentation visuals. The original logo, the platform and the website are the work of the Appose team.',
  items: [
    { label: 'Company', value: 'Appose' },
    { label: 'Year', value: '2024' },
    { label: 'My role', value: 'Brand identity, visual system, UI colour' },
    { label: 'Website visuals with', value: 'Asem H.' },
  ] satisfies CaseMetaItem[],
  link: { label: 'Asem H. on LinkedIn', href: 'https://www.linkedin.com/in/asem-h-25228a1bb/' },
  next: { label: 'Back to all work', href: '/work' },
};
