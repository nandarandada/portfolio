/**
 * The Lanners (2021): a European knitting-products company that sold through external
 * marketplaces and wanted its own website. UX/UI design within the Oowlish team, for its client
 * The Lanners (Spain). Two stages: V1, a landing page approved by the client and only partly
 * implemented; V2, an e-commerce proposal that was never launched.
 *
 * Sources: the Figma file "Lanners Website" (pages "Home - Simple" = V1, "Home - Complete" =
 * V2), exported frame by frame; the original 2021 portfolio page (~/Downloads/lanners.pdf), from
 * which the research, sitemap, wireframes, brand guide, style guide and responsive components are
 * rendered; and the local Figma copy (~/Documents/Figmas files 2/Lanners Website.fig) for the
 * original yarn-stroke graphics. The brand identity (logo, palette, photography) was provided by
 * the client; the work here is its translation into the website. No metrics: nothing was measured.
 *
 * Edits to the renders, disclosed on the page: faces in the photography are blurred, and a
 * capital H that the design file draws in a thin fallback weight ("HACER", "HECHAS",
 * "CHAQUETA") is redrawn in the bold of the words around it.
 */
import type { CaseMedia, CaseMetaItem, CaseTheme } from './types';

const dir = '/work/the-lanners';

/** One authentic screen or crop, with its intrinsic size (so the space is reserved before it loads). */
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

/** The Lanners' own colours, from the style guide made for the website. */
export const theLannersTheme: CaseTheme = {
  base: '#1F1F1F', // Frosa's ink: close to the site's black footer, and dark enough to carry the grain
  surface: '#2A2A2A',
  accent: '#FED254', // Yellow 50
  onAccent: '#0D0D0D',
  line: '#D96989', // Pink 50: the grid in the brand's pink, the colour of its yarn strokes
  art: '#1C1C1C',
  artDeep: '#0D0D0D',
};

/** The brand's yarn strokes, as complete vectors from the design file (2026-11-27; the earlier
 *  cut .webp versions are kept on disk). */
export const strokes = {
  yellow: `${dir}/stroke-yellow.svg`,
  blue: `${dir}/stroke-blue.svg`,
  green: `${dir}/stroke-green.svg`,
  red: `${dir}/stroke-pink.svg`,
  sand: `${dir}/stroke-sand.svg`,
};

/** Edge-to-edge bands: the brand's own photography, as the website used it. */
export const bands = {
  yarn: shot('TL-30', 'Yarn', 'band-yarn.webp', 'Close-up of yellow and white yarn: the photo that opens the landing page.', [2400, 800]),
  yarnCaption: 'The brand’s photography, as it opens the landing page.',
  balls: shot('TL-31', 'Yarn balls', 'band-yarn-balls.webp', 'A row of The Lanners yarn balls in grey, pink, yellow and white, each with its label.', [2000, 844]),
  ballsCaption: 'The product photography the shop was built around.',
};

export const project = {
  title: 'The Lanners',
  meta: [
    { label: 'Client', value: 'The Lanners, through Oowlish' },
    { label: 'Country', value: 'Spain' },
    { label: 'Year', value: '2021' },
    { label: 'Role', value: 'UI designer' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Product Design', 'UX/UI Design', 'Information Architecture'],
  link: { label: 'thelanners.com', href: 'https://www.thelanners.com/en-de' },
  linkNote: 'The live site has changed since this 2021 project.',
  headline: 'From marketplaces to a website of its own.',
  body: 'The Lanners is a European company of knitting products. In 2021 it sold through marketplace platforms and wanted more control: its own place to introduce the brand, its collections and how to buy them. Working from the identity the client already had, I designed the website — first a landing page, then a proposal for a complete shop.',
  desktop: shot('TL-01', 'Landing page, desktop', 'hero-desktop.webp', 'The Lanners landing page on desktop: the arched The Lanners logo, and a large photo of yellow and white yarn under the line “Bienvenid@ a The Lanners life”.', [2400, 1550]),
  mobile: shot('TL-02', 'Landing page, mobile', 'hero-mobile.webp', 'The same landing page on a phone: the logo, social icons and the yarn photo with the welcome line.', [720, 1560]),
};

export const start = {
  label: 'The starting point',
  heading: 'A brand without a website.',
  body: [
    'The company sold its yarn through other people’s marketplaces. It wanted a channel of its own: to be known by name, to show its four collections and to stay in touch with the people who buy them.',
    'It was the company’s first website, so there was no history or data to learn from. The plan was to study competitors and similar shops, then build a prototype to test.',
  ],
  goals: [
    { title: 'Introduce the brand', text: 'Say who The Lanners is, and show its four collections.' },
    { title: 'Help people find products', text: 'Make each collection easy to reach and to recognise.' },
    { title: 'Lead to the purchase', text: 'Send visitors on to where they can buy.' },
    { title: 'Start a direct relationship', text: 'Collect e-mail addresses and point to the brand’s Instagram.' },
  ],
};

export const audiences = {
  label: 'Who it was for',
  heading: 'Three kinds of knitters.',
  body: ['The project named three groups to design for. Each one needs something slightly different from the same shop.'],
  items: [
    { name: 'Knitting lovers', text: 'Knitting is their hobby, and they care about good-quality products.', colour: '#99C17E' },
    { name: 'Professionals', text: 'They sell knitting products, and want quality and variety.', colour: '#CC544D' },
    { name: 'New knitters', text: 'They are learning to knit and want to find everything they need to start.', colour: '#FED254' },
  ],
  story: 'As a knitting lover, I want a place where I can buy knitting products so that I have everything I need to practise without leaving home.',
  storyLabel: 'The user story the work started from',
};

export const organising = {
  label: 'Organizing the experience',
  heading: 'Order before pixels.',
  body: [
    'Before any screen, I compared other knitting shops to see which sections a home page needs, in which order, and what can wait for other pages.',
  ],
  competitors: shot('TL-03', 'Competitors and references', 'competitors.webp', 'A collage of other knitting and craft shops’ websites, desktop and mobile, collected as references.', [1200, 1581], {
    caption: 'Other knitting shops, collected as references. Not The Lanners’ work.',
  }),
  postit: shot('TL-04', 'Post-it planning', 'postit.webp', 'A photo of paper on a wooden table: post-its for Banner, Featured products, Favourite filter, Collections and Social media beside two hand-drawn phone layouts, with a pen.', [1600, 1215], {
    caption: 'Post-its for each block, moved around beside sketched layouts while the competitors were compared.',
  }),
  postitText: 'Each section was a post-it. Moving them beside the competitors’ pages made it easy to compare sequences and annotate them, on paper, before committing to a layout.',
  /** The home page order and the questions behind it, from the original page (set as text here). */
  order: {
    title: 'The order of the home page',
    steps: ['Banner', 'Categories', 'Contact', 'Products', 'Social media'],
    questionsLabel: 'The questions behind it',
    questions: [
      'Who are the competitors?',
      'Which sections are essential to have on the home page?',
      'What is the order? What does the audience want to see?',
      'What do we need to prioritise?',
      'Which content moves on to other pages?',
    ],
  },
  /** The sitemap from the original page, set as text. `v2` marks the e-commerce stage. */
  sitemap: {
    title: 'Sitemap',
    root: 'Home',
    branches: [
      { name: 'About' },
      { name: 'Collections', children: ['Serendipity', 'Effortless', 'Flowing', 'Limerence'] },
      { name: 'Sales', children: ['Sales page'] },
      { name: 'Contact' },
      { name: 'Social media' },
      { name: 'Profile', v2: true, children: ['Login / sign up', 'Purchases', 'Personal information', 'Settings'] },
      { name: 'Search' },
    ],
    caption: 'A hierarchical structure, from the home page to the main pages. The profile branch belongs to the e-commerce stage.',
    v2Label: 'E-commerce stage',
  },
};

export const stages = {
  label: 'Two stages, different scopes',
  heading: 'One landing page, one shop proposal.',
  body: ['The product plan split the website in two. The first stage was approved; the second stayed a proposal.'],
  items: [
    {
      key: 'v1',
      name: 'V1 — the landing page',
      status: 'Approved, partially implemented',
      points: ['A simple landing page to introduce the company', 'Products linked to an external website to buy', 'Patterns to download', 'Sign-ups for the newsletter'],
    },
    {
      key: 'v2',
      name: 'V2 — the shop',
      status: 'Proposed, not launched',
      points: ['Buying directly on the website', 'Product details, colours and related products', 'A personal account for orders and settings', 'Loyalty marketing and knitting kits'],
    },
  ],
};

export const landing = {
  label: 'The landing page',
  heading: 'Bienvenid@ a The Lanners life.',
  body: ['The approved landing page, written in Spanish. It opens on the yarn itself, introduces the slow, handmade idea behind the brand, and gives each collection its own way to buy.'],
  status: 'Approved · partially implemented',
  desktop: shot('TL-08', 'Landing page, desktop, whole page', 'v1-desktop.webp', 'The whole landing page on desktop: the welcome photo, a short manifesto, four collection yarns with Comprar buttons, a video band, the newsletter sign-up, the Instagram feed and the footer.', [1600, 3634], { smallSrc: `${dir}/v1-desktop-small.webp` }),
  mobile: shot('TL-09', 'Landing page, mobile, whole page', 'v1-mobile.webp', 'The same landing page on a phone, stacked: the collections one under another, each with its own Comprar button.', [720, 7423], { smallSrc: `${dir}/v1-mobile-small.webp` }),
  /** Close-ups: collection navigation on desktop and phone, then the newsletter. */
  details: {
    title: 'Up close',
    collections: shot('TL-10', 'Collections, desktop', 'v1-collections.webp', 'Colecciones: four yarns — Serendipity, Effortless, Flowing and Limerence — each with a black Comprar button.', [1600, 667]),
    collectionsMobile: shot('TL-36', 'Collections, mobile', 'v1-mobile-collections.webp', 'The same collections on a phone: Serendipity and Effortless stacked, each with a full-width Comprar button.', [640, 1487]),
    collectionsCaption: 'Collection navigation: four yarns side by side on desktop; on a phone they stack, each with a full-width button.',
    newsletter: shot('TL-11', 'Newsletter', 'v1-newsletter.webp', 'The newsletter band: “Déjanos tu correo y entérate de nuestras novedades antes que nadie”, an e-mail field and a Suscribir button, framed by two yarn strokes.', [1400, 283]),
    newsletterCaption: 'The newsletter, framed by the brand’s yarn strokes.',
  },
  patterns: {
    title: 'Pattern pages',
    text: 'The same design file holds pages for the knitting patterns: a catalogue filtered by collection and level, and a pattern page with a download button and the materials it needs.',
    list: shot('TL-13', 'Pattern catalogue', 'patterns-list.webp', 'The pattern catalogue: tabs for the four collections and Todo, a Filtros button, and pattern cards — a braided dress, a braided blouse, a children’s jacket and a giant scarf — each with its level.', [1600, 833]),
    detail: shot('TL-14', 'Pattern page', 'pattern-detail.webp', 'A pattern page: photos of a green braided dress, its level, a Descargar button, the details and the materials needed, then more patterns below.', [1600, 1951]),
  },
};

export const brand = {
  label: 'Applying the brand',
  heading: 'An identity, translated into a website.',
  body: [
    'The logo, the colours and the photography came from the client. My part was to make them work on screen: a palette for the interface, type, spacing and components that stay recognisable from a phone to a wide screen.',
  ],
  /** The interface palette from the style guide, applied as live colour. */
  palette: {
    label: 'Colour',
    note: 'Each brand colour in two strengths, plus a grey scale for text and lines.',
    pairs: [
      { name: 'Green', strong: '#99C17E', soft: '#E5F0E5' },
      { name: 'Red', strong: '#CC544D', soft: '#F2E5E8' },
      { name: 'Yellow', strong: '#FED254', soft: '#FFFAEE' },
      { name: 'Pink', strong: '#D96989', soft: '#FFF3F5' },
      { name: 'Blue', strong: '#7EC0D9', soft: '#E8ECF1' },
      { name: 'Brown', strong: '#BCA18D', soft: '#F4F2EE' },
    ],
    greys: [
      { name: 'Gray 90', hex: '#0D0D0D' },
      { name: 'Gray 70', hex: '#4F4F4F' },
      { name: 'Gray 50', hex: '#A1A1A1' },
      { name: 'Gray 30', hex: '#CFCFCF' },
      { name: 'Gray 10', hex: '#EFEFEF' },
      { name: 'White', hex: '#FFFFFF' },
    ],
  },
  /** The type scale from the style guide, set live (values as the guide labels them). */
  typography: {
    label: 'Typography',
    note: 'One family, Acumin Wide, in a short scale. Set here in Archivo Expanded, standing in for Acumin Wide; sizes and spacing as the style guide gives them.',
    rows: [
      { name: 'Headline 1', size: 25, weight: 800, weightName: 'Wide Bold', spacing: '35px / 140%' },
      { name: 'Headline 2', size: 18, weight: 800, weightName: 'Wide Bold', spacing: '30px / 160%' },
      { name: 'Headline 3', size: 16, weight: 800, weightName: 'Wide Bold', spacing: '25px / 155%' },
      { name: 'Subtitle 2', size: 14, weight: 800, weightName: 'Wide Bold', spacing: '15px / 125%' },
      { name: 'Body', size: 14, weight: 300, weightName: 'Wide Light', spacing: '15px / 125%' },
    ],
  },
  /** Where the rules show up in the interface. */
  inUse: {
    colour: shot('TL-24', 'Collections, in colour', 'v2-collections.webp', 'Collections: the four yarns, each on its own coloured shape — red, yellow, pink and green.', [1600, 528]),
    colourCaption: 'In the interface: the collection shapes in the brand’s red, yellow, pink and green.',
    type: shot('TL-39', 'Introduction', 'v1-intro.webp', 'The landing page’s introduction in bold wide capitals: “Descubre la vida slow y conéctate con el placer de hacer prendas con tus propias manos…”', [1600, 211]),
    typeCaption: 'In the interface: the landing page’s introduction, in the headline style.',
  },
  logo: {
    label: 'The logo',
    caption: 'The logo, provided by the client: an arched wordmark over crossed knitting needles.',
  },
  /** The style guide's states, rebuilt so they can be tried. */
  demo: {
    label: 'Style guide — try the components',
    menu: { label: 'Collections', items: ['Serendipity', 'Effortless', 'Flowing', 'Limerence'] },
    button: 'Add to cart',
    inactive: 'Add to cart',
    emailLabel: 'E-mail',
    emailPlaceholder: 'Enter email',
    subscribe: 'Subscribe',
    error: 'Please insert a valid email.',
    valid: 'Valid address. This is only a demo: nothing was sent or stored.',
    note: 'Rebuilt from the style guide: the collections menu, the button in its standard and inactive states, and the field in focus and error. Set in Archivo Expanded, standing in for the brand’s Acumin Wide. Nothing you type leaves this page.',
  },
};

export const shop = {
  label: 'E-commerce proposal',
  tag: 'Proposed — not launched',
  heading: 'Where the shop could go next.',
  body: ['The second stage turned the landing page into a shop: collections in the menu, product pages with every colour, related products and a cart. Account pages exist only in the sitemap.'],
  /** The proposal up close, grouped by what each screen shows. */
  details: {
    browsing: {
      title: 'Browsing the collections',
      navigation: shot('TL-27', 'Navigation', 'v2-navigation.webp', 'The shop header with the Collections menu open: Serendipity, Effortless, Flowing and Limerence, over the yarn banner.', [1600, 898]),
      caption: 'The collections move into the menu, and each has its own banner.',
    },
    listing: {
      title: 'Product listing',
      media: shot('TL-25', 'We love this', 'v2-we-love-this.webp', 'We love this: five yarns with their collection, colour name and price, and arrows to see more.', [1600, 556]),
      caption: 'Featured yarns with collection, colour and price.',
    },
    product: {
      title: 'Product and colour',
      media: shot('TL-26', 'Product', 'v2-product.webp', 'A product module: a yellow yarn ball on a pink shape, the product name, rating, a palette of colours to choose from, add-ons and an Add to cart button.', [1600, 750]),
      picker: shot('TL-37', 'Colour selection', 'v2-colour-picker.webp', 'The product details up close: name, weight, rating, “Selecciona el color” with about forty yarn swatches, four add-ons and the add-to-cart button.', [1260, 1240]),
      caption: 'Every colour of a yarn on its product page, with add-ons before the cart.',
    },
    mobile: {
      title: 'On a phone',
      media: shot('TL-38', 'Product, mobile', 'v2-mobile-product.webp', 'The product on a phone: the yarn over a pink shape, then the name, rating, swatches, add-ons and a full-width button.', [640, 1813]),
      related: shot('TL-28', 'Related products', 'v2-related.webp', 'You might also like: five yarns with their collection, colour name and price.', [1600, 556]),
      caption: 'The product stacks on a phone; related products follow it on every size.',
    },
  },
  desktop: shot('TL-22', 'Shop home, desktop, whole page', 'v2-desktop.webp', 'The proposed shop home on desktop: menu with collections and sales, the yarn banner, collection cards on coloured shapes, the video band, We love this, the newsletter, a product module, You might also like, Instagram and a footer with payment methods.', [1600, 6154], { smallSrc: `${dir}/v2-desktop-small.webp` }),
  mobile: shot('TL-23', 'Shop home, mobile, whole page', 'v2-mobile.webp', 'The same proposed shop home on a phone, with a menu button and a cart.', [720, 11614], { smallSrc: `${dir}/v2-mobile-small.webp` }),
};

/** The four collection banners from the e-commerce design, switched one at a time. */
export const collections = {
  label: 'The four collections',
  note: 'Each collection has its own colour shape, from the brand palette. Banners from the e-commerce design file.',
  options: [
    { name: 'Serendipity', colour: '#CC544D', media: shot('TL-32', 'Serendipity', 'collection-serendipity.webp', 'Serendipity: a red yarn ball on a red ribbon shape, with the collection name.', [1600, 675]) },
    { name: 'Effortless', colour: '#FED254', media: shot('TL-33', 'Effortless', 'collection-effortless.webp', 'Effortless: a dark green yarn ball on a yellow wave, with the collection name.', [1600, 675]) },
    { name: 'Flowing', colour: '#D96989', media: shot('TL-34', 'Flowing', 'collection-flowing.webp', 'Flowing: a yellow yarn ball on a pink curve, with the collection name.', [1600, 675]) },
    { name: 'Limerence', colour: '#99C17E', media: shot('TL-35', 'Limerence', 'collection-limerence.webp', 'Limerence: a navy yarn ball on a green curve, with the collection name.', [1600, 675]) },
  ],
};

export const learnings = {
  label: 'What changed',
  heading: 'Lessons for the next version.',
  body: ['Recommendations the project recorded after the first version — design learnings, not measured results.'],
  items: [
    { title: 'Less on the home page', text: 'Shrink the home page to fewer sections.' },
    { title: 'Products before the company', text: 'Give the products more room than the About content.' },
    { title: 'A simpler sign-up', text: 'Make the newsletter section simpler.' },
  ],
};

/** Shown after the work: how the screens on this page differ from the design file. */
export const screensNote = {
  label: 'About the screens',
  text: 'Every screen comes from the original design file. For this page, faces in the photography are blurred, and a capital H that the file draws in a thin fallback weight is redrawn in bold.',
};

export const credits = {
  label: 'Credits',
  statement: 'The Lanners was an Oowlish client. I worked on the project as part of the Oowlish team. The brand identity was provided by the client.',
  items: [
    { label: 'Client', value: 'The Lanners' },
    { label: 'With', value: 'Oowlish' },
    { label: 'My role', value: 'UI designer' },
    { label: 'Year', value: '2021' },
  ] satisfies CaseMetaItem[],
  logos: [
    { name: 'The Lanners', src: `${dir}/the-lanners-logo-white.svg`, ratio: '107 / 36.9', mono: true },
    { name: 'Oowlish', src: '/work/great-pet-living/oowlish.svg', ratio: '328.2 / 65.6', mono: true },
  ],
  next: { label: 'Back to all work', href: '/work' },
};
