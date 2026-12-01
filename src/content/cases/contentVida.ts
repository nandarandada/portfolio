/**
 * Content Vida: the professional brand of Ayswarrya G., an independent content writer and
 * consultant for B2B technology companies (and my collaborator on Arctic Arena and Rån). A
 * freelance brand identity project: research, four logo concepts, the illustrated portrait, the
 * visual system and the brand guidelines. No website, no UX/UI work.
 *
 * Sources, all three decks as PDFs (no editable originals were found; the Figma file did not
 * respond to the connector):
 * - "Initial Study" (Content Vida (3).pdf, 25 pages): client references and logo style research.
 * - "Logo Concept Suggestions" (Content Vida (2).pdf, 23 pages): the four concepts.
 * - "Brand Guidelines" (Content Vida (1).pdf, 34 pages): the approved, delivered identity.
 * Colours: the guidelines' labels disagree in two places (Pacific Ocean's RGB, Lake Hillier's hex);
 * the values below were sampled from the artwork itself. The year is not in any source: not shown.
 */
import type { CaseMedia, CaseMetaItem, CaseSwatchGroup, CaseTheme, CaseVoiceGroup } from './types';

const dir = '/work/content-vida';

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

/** Content Vida's colours, from the brand guidelines (values checked against the artwork). */
export const contentVidaTheme: CaseTheme = {
  base: '#00073F', // Deep Ocean
  surface: '#032E77', // Mariana Trench
  accent: '#ED7296', // Lake Hillier
  onAccent: '#00073F',
  line: '#ED7296',
  art: '#0E4572', // Pacific Ocean
  artDeep: '#00073F',
};

/** Hubballi, the brand's typeface, for the specimen on this page only. */
export const contentVidaFonts = 'https://fonts.googleapis.com/css2?family=Hubballi&display=swap';

export const project = {
  title: 'Content Vida',
  meta: [
    { label: 'Client', value: 'Ayswarrya G.' },
    { label: 'Project type', value: 'Freelance project' },
    { label: 'Country', value: 'India' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Brand Identity'],
  hero: {
    dots: shot('CV-00', 'Background graphic', 'hero-dots.webp', '', [2526, 1785]),
    portrait: shot('CV-01', 'Content Vida logo', 'logo-portrait.webp', 'The Content Vida logo: an illustrated portrait of Ayswarrya with closed eyes, in deep blue, above the lettermark “C.V” with a pink dot and her name in pink.', [698, 1274]),
    emblem: shot('CV-02', 'Emblem', 'emblem-arc.webp', '', [480, 554]),
  },
  link: { label: 'Ayswarrya on LinkedIn', href: 'https://www.linkedin.com/in/ayswarrya/' },
  linkNote: 'Her LinkedIn banner uses the identity.',
  guidelines: { href: '/work/content-vida/content-vida-brand-guidelines.pdf', note: 'Brand guidelines, PDF, 2.3 MB' },
  headline: 'A face for a one-person business.',
  body: 'Content Vida is the professional brand of Ayswarrya G., an independent content writer and consultant for B2B technology companies. She asked me for a visual identity of her own, and I designed it: the research, four logo concepts, the illustrated portrait, the visual system and the brand guidelines.',
};

export const brief = {
  label: 'The brief',
  heading: 'Expert, without the corporate look.',
  body: [
    'Ayswarrya writes for websites, blogs, ebooks, case studies and white papers, and consults on content, brand strategy and SEO, mostly for B2B technology and SaaS companies.',
    'She wanted to look experienced without seeming arrogant, formal or sales-driven. She disliked generic corporate branding and sober palettes, liked references from the sea, turquoise and aquamarine above all, and suggested three directions: a monogram, an animal such as a capybara or an Arctic fox, or an illustrated portrait.',
  ],
  personalityLabel: 'The personality she asked for',
  personality: ['Modern', 'Simple', 'Colourful', 'Dynamic', 'Calm and approachable', 'Confident and professional', 'Honest and clear'],
  directionsLabel: 'Her three suggested directions',
  directions: ['A letter-based mark or monogram', 'An animal, such as a capybara or an Arctic fox', 'An illustrated personal portrait'],
};

export type StudyGroup = {
  name: string;
  title: string;
  body: string;
  similarities?: string;
  differences?: string;
  colours: string[];
  media: Shot;
  /** How the references were grouped, as drawn in the deck. */
  diagram?: Shot;
};

export const research = {
  label: 'Visual research',
  heading: 'Her references, side by side.',
  body: [
    'The Initial Study gathered references in two parts: the brands she liked and disliked, with her competitors; and the three logo styles she was considering.',
    'Inside each group, references were sorted by what they shared, such as colour, type, or an icon or none, so she could say which qualities felt right before any logo existed.',
  ],
  note: 'Other companies’ logos, collected for the Initial Study. Not my work.',
  referencesLabel: 'Client references',
  references: [
    {
      name: 'Liked',
      title: 'Liked brands',
      body: 'Brands that the client likes.',
      similarities: 'Modern, highlighted names, sans serif font, saturated colours, brand with movement sensation.',
      differences: 'Some visual identities include colours and illustrations, while others use sober images and flat colours.',
      colours: ['#21195F', '#EEEEEE', '#1298D8', '#F01414'],
      media: shot('CV-10', 'Liked brands', 'study-liked.webp', 'Liked brands: Absolut, Unbounce, Schbang, Patagonia, Adobe, CXL and others.', [1344, 1785]),
    },
    {
      name: 'Disliked',
      title: 'Disliked brands',
      body: 'Brands that the client dislikes.',
      similarities: 'Some of these logos are very similar to the appreciated logos. The main difference is the visual identities, which are simple and sober. The fonts are straight, with hard edges and no movement.',
      colours: ['#F2282E', '#0D233D', '#5AB282', '#7B8BA0'],
      media: shot('CV-11', 'Disliked brands', 'study-disliked.webp', 'Disliked brands: Ogilvy, Oracle, Microsoft, McKinsey & Company, Gartner, Deloitte.', [1341, 1785]),
    },
    {
      name: 'Competitors',
      title: 'Competitors’ logos',
      body: 'Freelancers offering their services to tech companies in India, the US (San Francisco), Israel and Singapore.',
      similarities: 'Blue and sober colours are predominant. The visual identities usually include the freelancer’s photo (on the website), and the logo is not highlighted.',
      differences: 'Some of them have icon + name, while others are only the name.',
      colours: ['#D7E2D7', '#1C202B', '#8E989E', '#5468A6'],
      media: shot('CV-12', 'Competitors’ logos', 'study-competitors.webp', 'Competitors’ logos: Copygun, Zenith Copy, iconiContent, Elise Dopson, Benji Hyam, Very Good Copy and others.', [1341, 1785]),
    },
  ] satisfies StudyGroup[],
  stylesLabel: 'Logo styles she was considering',
  styles: [
    {
      name: 'Monograms',
      title: 'Monogram logos',
      body: 'Brands whose name is a monogram: an icon made of the letters, or just the name. Then references from lesser-known companies.',
      similarities: 'Dynamic logos, colourful, saturated colours, modern.',
      differences: 'Some of them use gradients, while others use flat colours.',
      colours: ['#552A7E', '#FF3B0A', '#133536', '#1D2230'],
      media: shot('CV-13', 'Monogram logo inspiration', 'study-monogram.webp', 'Monogram logo inspiration: Magis World, Werona, Creation, Rase, Thrive, Holistix, Mega Crown, North and others.', [1341, 1785]),
      diagram: shot('CV-14', 'Monograms, grouped', 'study-monogram-map.webp', 'Diagram grouping monogram references: saturated colours or sober colours, gradient or no icon, icon + name or letters of the name in the symbol.', [2273, 1248]),
    },
    {
      name: 'Animals',
      title: 'Animal logos',
      body: 'Brands that use an animal as their icon. Then references from lesser-known companies.',
      similarities: 'Dynamic logos, colourful, saturated colours, modern.',
      differences: 'Some of them use gradients and serif fonts, while others use flat colours and a sans serif font.',
      colours: ['#F3EFEB', '#1E242B', '#83D3DF', '#7800FB'],
      media: shot('CV-15', 'Animal logo inspiration', 'study-animal.webp', 'Animal logo inspiration: Ramirez Chiropractic, an elephant, The Nestled Inn, Tails & Ales, Sqilet, Mongoose, Dapper Dodo, Volt and others.', [1341, 1785]),
      diagram: shot('CV-16', 'Animals, grouped', 'study-animal-map.webp', 'Diagram grouping animal references by drawing style: detailed, colourful or flat design.', [1950, 1245]),
    },
    {
      name: 'Portraits',
      title: 'Persona logos',
      body: 'Brands that use a persona as their icon. Then references from lesser-known companies.',
      similarities: 'The majority of them use a hand-drawn style. They are modern, with a feeling of movement.',
      differences: 'Some of them are black and white, while others are colourful.',
      colours: ['#2B1820', '#E6D8D6', '#C44448', '#E98840'],
      media: shot('CV-17', 'Persona logo inspiration', 'study-persona.webp', 'Persona logo inspiration: Florence & Co, hand-drawn faces with glasses, Delicious, Panadicto and others.', [1341, 1785]),
      diagram: shot('CV-18', 'Portraits, grouped', 'study-persona-map.webp', 'Diagram grouping persona references by simple design: black and white, just icon, or detailed and colourful.', [1954, 1140]),
    },
  ] satisfies StudyGroup[],
  best: {
    label: 'Best references',
    text: 'Analysing the references she sent, I picked the best inspirations and asked her a few key decisions:',
    questions: [
      'For the persona icon, colourful or black and white? Drawing style or vector/flat design?',
      'For the animal icon, a flat or a detailed design?',
      'Gradient colours or flat colours? Icons, illustrations or photos?',
    ],
    media: shot('CV-19', 'Best references', 'study-best.webp', 'The best references: Schbang, Absolut, Magis World, Werona, a greyhound illustration, Ramirez Chiropractic, Florence & Co, a portrait in sunglasses.', [1344, 1782]),
  },
};

export const concepts = {
  label: 'Four logo directions',
  heading: 'Four ways to sign Content Vida.',
  body: [
    'The Logo Concept Suggestions presented the four strongest ideas, each with the concept behind it. Ayswarrya chose the third: the illustrated portrait.',
  ],
  overview: shot('CV-20', 'The four concepts', 'concepts-overview.webp', 'The four concepts side by side: a white connected CV monogram and an orange outlined CV monogram on purple; the portrait and the capybara on cream, each above “Content.Vida”.', [2526, 1785], {
    caption: 'All four, as presented together at the end of the deck.',
  }),
  chosenIndex: 2,
  chosenNote: 'Chosen by Ayswarrya. This plum version is concept artwork; the final identity refined it into the brand’s deep blues.',
  options: [
    {
      name: 'Concept 1',
      idea: 'C + V + connection',
      text: 'The two initials joined into one connected monogram.',
      media: shot('CV-21', 'Connected CV monogram', 'concept-1.webp', 'Concept 1: a bold white CV monogram, the letters joined, above “Content.Vida” and “Ayswarrya G” on deep purple.', [2526, 1785]),
    },
    {
      name: 'Concept 2',
      idea: 'C + V + connection',
      text: 'The same initials in outline, with depth, like a dimensional object.',
      media: shot('CV-22', 'Outlined, dimensional CV monogram', 'concept-2.webp', 'Concept 2: an orange outlined, three-dimensional CV monogram above “Content.Vida” and “Ayswarrya G” on deep purple.', [2526, 1785]),
    },
    {
      name: 'Concept 3 · chosen',
      idea: 'Content Vida + personal image',
      text: 'An illustrated portrait of Ayswarrya above the “C.V” lettermark.',
      media: shot('CV-23', 'Illustrated portrait', 'concept-3.webp', 'Concept 3: an illustrated portrait of Ayswarrya with closed eyes in plum, above “Content.Vida” and “Ayswarrya G” on cream.', [2526, 1785]),
    },
    {
      name: 'Concept 4',
      idea: 'Content Vida + capybara',
      text: 'A hand-drawn capybara, an animal she had suggested.',
      media: shot('CV-24', 'Capybara', 'concept-4.webp', 'Concept 4: a hand-drawn capybara in plum line work above “Content.Vida” and “Ayswarrya G” on cream.', [2526, 1785]),
    },
  ],
};

export const identity = {
  label: 'The final identity',
  heading: 'Her portrait, eyes closed.',
  body: [
    'The portrait became the symbol of the business, with “C.V” beneath it and her name in pink. From the concept to the final mark, the plum turned to the deep blues of the palette and the lines were refined.',
  ],
  quote: 'The human image with closed eyes represents Ayswarrya and her careful work. It is like what the client sees in a meeting: someone they can trust and who is available to do the best for their company.',
  quoteLabel: 'From the brand guidelines',
  logo: shot('CV-30', 'The final identity', 'logo-final.webp', 'The final Content Vida logo: the illustrated portrait of Ayswarrya with closed eyes in deep blue, above the lettermark “C.V” with a pink dot, and her name in pink.', [1380, 2532], {
    caption: 'The final identity: the portrait above the C.V lettermark and her name, in Deep Ocean and Lake Hillier pink.',
  }),
  partsLabel: 'Portrait, lettermark, wordmark',
  parts: [
    shot('CV-33', 'Lettermark', 'lettermark.webp', 'The lettermark: “C.V” in deep blue with a pink dot between the letters, and “Ayswarrya” in pink.', [2526, 1785], { caption: 'The C.V lettermark, beside her name.' }),
    shot('CV-34', 'Wordmark', 'wordmark.webp', 'The wordmark: “Content Vida.” in white capitals with a pink full stop, and “Ayswarrya” in pink, on Deep Ocean with dots.', [2526, 1785], { caption: 'The Content Vida wordmark, on Deep Ocean.' }),
  ],
  constructionLabel: 'Construction',
  construction: [
    shot('CV-35', 'Clear space', 'clear-space.webp', 'The logo inside a pink clear-space margin, measured with the letter C at the corners.', [2526, 1785], { caption: 'Clear space, measured with the C of the lettermark.' }),
    shot('CV-36', 'Proportions', 'proportions.webp', 'Construction lines over the logo: the same unit X marks the gaps between the portrait, the lettermark and the name. A = X.', [2526, 1785], { caption: 'One unit, X, sets the gaps between portrait, lettermark and name.' }),
  ],
  onDark: shot('CV-37', 'On a dark background', 'logo-on-dark.webp', 'The logo in white outline on Deep Ocean with dots.', [2526, 1785], { caption: 'A light outline version for dark backgrounds.' }),
};

export const language = {
  label: 'Visual language',
  heading: 'Named after the sea.',
  body: [
    'Three ocean blues, Deep Ocean, Mariana Trench and Pacific Ocean, with Lake Hillier, a pink lake, as the accent and Sea Foam for light backgrounds. Hubballi sets the type. Gradients between the blues and a scatter of dots in two sizes make the backgrounds.',
  ],
  // the wide artwork with the gradient continued below the bust (derived from special-variation-wide.webp), so the logo is never cut at the band's foot
  band: shot('CV-40', 'Special variation', 'special-variation-wide-space.webp', 'A special variation: the portrait in pale blue on a Deep Ocean to Pacific Ocean gradient, with “Content Vida” arched around a pink dot.', [4925, 2503]),
  type: {
    label: 'Typeface',
    name: 'Hubballi',
    family: "'Hubballi', sans-serif",
    sample: 'Content Vida',
    alphabet: 'AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz 1234567890 !@#$%&*()',
  },
  paletteLabel: 'Colour',
  palette: [
    {
      label: 'Brand colours',
      swatches: [
        { name: 'Deep Ocean', hex: '#00073F' },
        { name: 'Mariana Trench', hex: '#032E77' },
        { name: 'Pacific Ocean', hex: '#0E4572' },
        { name: 'Lake Hillier', hex: '#ED7296' },
        { name: 'Sea Foam', hex: '#F5F5F5' },
      ],
    },
  ] satisfies CaseSwatchGroup[],
  paletteNote: 'Values checked against the artwork: the guidelines list Pacific Ocean as rgb 2 14 29 and Lake Hillier as #FFAC60, while the artwork uses #0E4572 and #ED7296.',
  tints: shot('CV-41', 'Colour tints', 'tints.webp', 'Five tints of each brand colour, from Deep Ocean to Lake Hillier.', [2526, 1785], { caption: 'Each colour in five tints.' }),
  gradient: shot('CV-42', 'Gradient', 'gradient.webp', 'The background gradient from Deep Ocean through Mariana Trench to Pacific Ocean, with “Content Vida” arched in pink.', [2526, 1785], { caption: 'The gradient: Deep Ocean, Mariana Trench, Pacific Ocean.' }),
  dots: shot('CV-43', 'Background graphic', 'dots-dark.webp', 'The background graphic: dots of two sizes scattered on Deep Ocean.', [2526, 1785], { caption: 'The background graphic: dots in two sizes.' }),
  emblems: shot('CV-44', 'Emblem set', 'emblems.webp', 'The emblem set: the portrait alone, and “Content Vida” arched around a pink dot.', [2526, 1785], { caption: 'Emblems: the portrait alone, and the name in a circle.' }),
  icons: shot('CV-45', 'Icon set', 'icons.webp', 'Three app-style icons: the portrait on white, “C.V” on white, and “C.V” on the blue gradient.', [2526, 1785], { caption: 'Icons, for small square spaces.' }),
};

export const applications = {
  label: 'Applications',
  heading: 'A card, icons and an emblem.',
  body: ['The guidelines apply the identity to a business card. The name, number, email and address on it are placeholders.'],
  card: shot('CV-50', 'Business card', 'business-card.webp', 'A business card, front and back, on the blue gradient: the portrait logo on white, and the wordmark with contact lines on Deep Ocean.', [1263, 982], { caption: 'Business card, front and back. Its contact details are placeholders.' }),
  emblemOnGradient: shot('CV-51', 'Emblem on the gradient', 'emblem-gradient.webp', '“Content Vida” arched around a pink dot, in the corner of the blue gradient.', [2526, 1785], { caption: 'The circular emblem on the gradient.' }),
};

export const guidelines = {
  label: 'Brand guidelines',
  heading: 'Rules to keep a drawing legible.',
  body: [
    'The portrait’s fine detail stops reading clearly on dark backgrounds, so the guidelines keep it on white and Sea Foam, and give dark backgrounds the C.V lettermark or the white outline version.',
  ],
  usage: shot('CV-60', 'Logo usage', 'usage.webp', 'A grid of nine examples: the filled portrait marked valid on Sea Foam, pale pink, light blue and white, and not valid on mid blue and black; the C.V lettermark valid on Sea Foam and on the gradient; the white outline portrait valid on the gradient.', [1275, 1036], { caption: 'Valid and not valid, as marked in the guidelines: the filled portrait only on light backgrounds; on dark ones, the lettermark or the white outline version.' }),
  sizesLabel: 'Minimum sizes',
  sizes: [
    { mark: 'C.V lettermark', digital: '30 px wide', print: '1.5 cm wide' },
    { mark: 'Portrait', digital: '60 px high', print: '3 cm high' },
  ],
  sizesMedia: shot('CV-62', 'Minimum sizes', 'min-sizes.webp', 'The C.V lettermark at 30 px wide and the portrait at 60 px high.', [962, 295]),
  misuseLabel: 'Never',
  misuse: shot('CV-63', 'Inappropriate usages', 'misuse.webp', 'Three crossed-out logos: with altered spacing, rotated, and with flat fonts instead of the gradient.', [1521, 517]),
  misuseRules: ['Never alter the space between the characters or elements.', 'Never rotate the logo: it is always vertical.', 'Never use the fonts without the gradient effect.'],
  voiceLabel: 'Content Vida voice',
  voiceIntro: 'Professional, clear and thoughtful, so clients understand they can trust the quality of the work.',
  voice: [
    {
      title: 'Functional',
      traits: [
        { name: 'Semi-formal', text: 'Not informal, like a friend, and not formal, like a lawyer: close enough for the client to feel comfortable, while knowing C.V is professional.' },
        { name: 'Neutral', text: 'Saying something by the shortest route possible, with no difficult words. Trusting, inclusive, direct.' },
      ],
    },
    {
      title: 'Emotional',
      traits: [
        { name: 'Trusting', text: 'A communicative brand: the voice is clear and trusting, so the client feels the same.' },
        { name: 'Organised', text: 'The voice is organised and inclusive.' },
        { name: 'Clear', text: 'Always direct about the challenges, issues and solutions, without expert or difficult words, for every kind of client.' },
      ],
    },
  ] satisfies CaseVoiceGroup[],
};

export const reflections = {
  label: 'Reflections',
  heading: 'Research first, then a face.',
  body: [
    'Grouping her references by what they shared gave us a common language before any logo existed. Four distinct concepts made the choice concrete. The chosen portrait then grew into a small, flexible system — lettermark, wordmark, emblems, icons — with practical guidelines for using it well, especially where the drawing stops reading clearly.',
  ],
};

export const credits = {
  label: 'Credits',
  statement: 'A freelance brand identity project for Ayswarrya G. I designed the research, the logo concepts, the illustration, the visual system and the brand guidelines.',
  items: [
    { label: 'Client', value: 'Ayswarrya G., Content Vida' },
    { label: 'Project type', value: 'Freelance' },
    { label: 'My role', value: 'Brand identity design' },
    // the year confirmed for the Work page (2026-11-28)
    { label: 'Year', value: '2022' },
  ] satisfies CaseMetaItem[],
  link: { label: 'Ayswarrya G. on LinkedIn', href: 'https://www.linkedin.com/in/ayswarrya/' },
  next: { label: 'Back to all work', href: '/work' },
};
