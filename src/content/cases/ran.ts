/**
 * Rån (2021–2022): brand identity and website for a company on Svalbard working with seaweed,
 * sea salts, Arctic food and research. A freelance collaboration for the same clients as Arctic
 * Arena; Ayswarrya G. connected the work with the clients. I designed the logo, the visual identity
 * and the website. The website photography was provided by the clients. The site is no longer online.
 *
 * Sources: the original portfolio page (~/Downloads/ran.pdf) for the brand, guidelines, research
 * slides, sitemap, wireframes and final screens; the "Initial Study" deck (grouped references); the
 * "Logo Concept Suggestions" deck (Rån - Step 2.pdf, the four concepts); the client questionnaire,
 * quoted verbatim. The client chose the second concept. No metrics: nothing was measured.
 */
import type { CaseMedia, CaseMetaItem, CaseTheme } from './types';

const dir = '/work/ran';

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

/** Rån's colours, from its brand guidelines. The dark page is a deeper step of Cod fish. */
export const ranTheme: CaseTheme = {
  base: '#173E46',
  surface: '#388A98', // Cod fish
  accent: '#F3745C', // Urchin — the brand's orange leads; yellow stays for small details
  onAccent: '#173E46',
  line: '#F3745C', // Urchin
  art: '#1F4C55',
  artDeep: '#123238',
};

export const ranFonts = 'https://fonts.googleapis.com/css2?family=Aladin&family=Quicksand:wght@400;600&display=swap';

export const project = {
  title: 'Rån',
  meta: [
    { label: 'Project type', value: 'Freelance collaboration' },
    { label: 'Country', value: 'Norway (Svalbard)' },
    { label: 'Period', value: '2021–2022' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Brand Identity', 'UX/UI Design', 'Website Design'],
  siteNote: 'The website is no longer online.',
  // the Sea Salts header from the Figma file, as three vector layers so each can move
  header: {
    background: shot('RN-H0', 'Header background: kelp and bubbles', 'header-bg.svg', '', [1236, 653]),
    illustration: shot('RN-H1', 'Header illustration: the goddess swimming', 'header-illustration.svg', '', [1236, 653]),
    wordmark: shot('RN-H2', 'Header wordmark', 'header-wordmark.svg', 'The Rån Sea Salts logo: the sea goddess swimming above the hand-drawn wordmark “Rån”, with “Sea Salts” below, among kelp and bubbles.', [1236, 653]),
  },
  hero: {
    // the kelp photo from the Rån website's header, with its baked-in logo painted out so the live logo can sit on it
    backdrop: shot('RN-00', 'Kelp forest', 'hero-kelp.webp', 'A kelp forest under water, lit from above.', [1800, 742]),
    illustration: shot('RN-01', 'Rån logo, illustration', 'hero-illustration.webp', '', [1705, 1700]),
    wordmark: shot('RN-02', 'Rån logo, wordmark', 'hero-wordmark.webp', 'The Rån logo: a sea goddess hugging a whale above the hand-drawn wordmark “Rån”, with “Seaweed” below.', [1705, 1700]),
  },
  headline: 'A brand that moves like the sea.',
  body: 'Rån worked with sustainable products and activities from the Arctic: seaweed, sea salts, Arctic food and research. The name comes from Rán, the sea goddess of Norse mythology. Rån needed a logo and a website to present its work, and I designed both.',
};

export const brief = {
  label: 'The brief',
  heading: 'An information site with personality.',
  body: [
    'A short questionnaire opened the project. Its answers set the purpose of the website, who would visit it, and how they should feel.',
  ],
  answers: [
    { q: 'What is the purpose of the website?', a: 'This is basically an information site, and a way for people to be able to reach us. So it is for branding, to act as a portfolio of our products and services, and allow people to find the best way to contact us.' },
    { q: 'How should these visitors feel?', a: 'I would like them to feel empowered, informed, intrigued and impressed.' },
    { q: 'What pages do you want?', a: 'For now the landing page (home) + 4 business areas + contact/social media page.' },
  ],
  answersLabel: 'From the client’s questionnaire',
};

export const study = {
  label: 'Finding a direction',
  heading: 'References as a shared language.',
  body: [
    'The client wanted a specific kind of brand: several icons that work together or on their own — what I call a dynamic brand. So the research was split in two: dynamic brands, by type, colour and variation; and references for each kind of product Rån makes.',
    'The goal was to show the client other dynamic brands and logos from companies with similar products, so they could tell me which styles made sense for Rån.',
  ],
  note: 'Other companies’ logos, grouped by topic in the Initial Study. Not my work.',
  // the text of each Initial Study slide, as live text; the image is only the slide’s collage of references
  groups: [
    { name: 'Textures and colours', title: 'Logos with texture and colour variations', body: 'This group includes logos that use different colours and textures. Some brands here have a library of textures included in their brand guide, while others are able to use any textures that make sense in the application, just following the brand guide rules (for example, just black and white images).', similarities: 'Flat design, saturated and bright colours, sans serif font.', differences: 'Some are symbol + name, while others are icon and name together.', colours: ["#9DDBE8", "#5ACCE8", "#31B5FF", "#3A8CE0", "#5AA19E", "#AADDB0", "#7BBA61", "#84C736", "#01CC01", "#FFDB02", "#FFDB02", "#FFC800", "#FEBF32", "#F79F0E", "#FD8E32", "#FC6B00", "#CF745E", "#F5946D", "#FF4033", "#E41F06", "#BA1F1E", "#FA0351", "#E36BAC", "#F333FF", "#1E211A"], media: shot('RN-10', 'Logos with texture and colour variations', 'study-refs-p4.webp', 'Dynamic logos that change texture and colour: Modern Maps, OCAD U, Lenovo, IQ, City of Melbourne and others.', [1780, 2283]) },
    { name: 'Product variations', title: 'Logos with product/service variations', body: 'This group includes brands that have variations of logos by service or product offered. This is the client’s case, but the examples here don’t have a logo that you can use together or separately.', similarities: 'Saturated and bright colours, similar symbols in each variation and product/service highlighted.', differences: 'The main difference is the font and the type of variation (textures, colours or symbols).', colours: ["#8DC63F", "#03CF2F", "#1F7572", "#25B2AD", "#69EEF7", "#00649D", "#091469", "#734098", "#8A4B9A", "#CE33A8", "#F07F09", "#ED2636", "#E61F33", "#B8BBB4", "#B49474"], media: shot('RN-11', 'Logos with product/service variations', 'study-refs-p8.webp', 'Brands whose logo changes per product or service: Bucuresti, IBM Spectrum, Actionable, Martin and others.', [1796, 2144]) },
    { name: 'Seaweed', title: 'Seaweed', body: 'Brands that use seaweed as an icon or have seaweed products.', similarities: 'Movement, cold colours (blue or green), outline icons and delicate.', differences: undefined, colours: ["#EBDDD0", "#E7F9E3", "#BBDCE0", "#0290A1", "#62A770", "#004119", "#CAAD45", "#C11718", "#1B1464", "#000000"], media: shot('RN-12', 'Seaweed', 'study-refs-p15.webp', 'Seaweed logos: outline icons in teal and green, The Body Shop, coral and kelp illustrations.', [1780, 2376]) },
    { name: 'Fine salts', title: 'Fine salts', body: 'Brands that use fine salts as an icon or have fine salt products.', similarities: 'Organic fonts, movement, cold colours (blue or green), delicate.', differences: undefined, colours: ["#FBF6F3", "#F3CC93", "#96C5CB", "#83D5D3", "#21B9BC", "#0A696F", "#05736E", "#0A9FC2", "#146681", "#1D1D1D"], media: shot('RN-13', 'Fine salts', 'study-refs-p17.webp', 'Salt logos: Amaré, Nimbu, Delta Salt, Medusa, The Land of Salt, Salty and others.', [1780, 2376]) },
    { name: 'Arctic food', title: 'Foods in the Arctic', body: 'Brands that use the Arctic as an icon or have Arctic food products.', similarities: 'Cold but saturated colours, marine design, blazon.', differences: 'Some of them are flat design, while others are more detailed.', colours: ["#F2F6F9", "#4594C6", "#43809E", "#024B7D", "#283593", "#3C3428", "#1D8778", "#1B929E", "#015F6D", "#D10A11"], media: shot('RN-14', 'Foods in the Arctic', 'study-refs-p19.webp', 'Arctic food brands: Arctic Raw, True North, Falderal, Arctic Fizzy, Arctic Super Foods, Blue Circle and others.', [1784, 2376]) },
    { name: 'Goddess', title: 'Bonus: Goddess', body: 'Brands and references that use goddesses in the logo.', similarities: 'Pastel colours, green and pink, outline or no line icons.', differences: undefined, colours: ["#F9F8F6", "#F4ECE1", "#F3D2CB", "#DEB19A", "#C07F6D", "#5F843D", "#6F7D66", "#133A39", "#10107D", "#000000"], media: shot('RN-15', 'Bonus: Goddess', 'study-refs-p23.webp', 'Goddess logos: Hera Health, Javanese, Beauty, Coffairy, Sea & Asters, Artemis, Selenia and others.', [1680, 2342]) },
    { name: 'Best references', title: 'Best references', body: 'Analysing the references the client sent, I believe these are the best inspirations. At the same time, this research includes other good opportunities to consider.', similarities: undefined, differences: undefined, colours: [], media: shot('RN-16', 'Best references', 'study-refs-p32.webp', 'The best references: Amaré, Organic Farm, The Land of Salt, Sea & Asters, a goddess of leaves, Seam, Flowers of Colombia.', [1796, 2380]) },
  ],
};

export const concepts = {
  label: 'Four concepts',
  heading: 'Four ideas for one logo.',
  body: [
    'The second presentation showed the top four ideas for the Rån logo. Each came with its concept — a reference, the name or the product, and a style — and each was a dynamic logo, with variations for the business areas.',
  ],
  quote: 'Even though I believe that all designs presented here are good options for Rån, feel free to make suggestions, choose a favorite or describe what you liked or disliked.',
  quoteLabel: 'From the Logo Concept Suggestions',
  selectedNote: 'The client chose the second concept.',
  options: [
    { name: 'Concept 1', media: shot('RN-20', 'First concept', 'concept-p4.webp', 'First concept: the wordmark “Rån” in orange with a seaweed illustration on the “å”, and “Seaweed” below.', [1600, 1131]) },
    { name: 'Concept 2 · chosen', media: shot('RN-21', 'Second concept', 'concept-p9.webp', 'Second concept: a sea goddess riding a whale above a lowercase handwritten “rån”, with “Seaweed” below.', [1600, 1131]) },
    { name: 'Concept 3', media: shot('RN-22', 'Third concept', 'concept-p15.webp', 'Third concept: a starfish above the wordmark “Rån”, with “Seaweed” curving below.', [1600, 1131]) },
    { name: 'Concept 4', media: shot('RN-23', 'Fourth concept', 'concept-p19.webp', 'Fourth concept: a face made of sea creatures in a circle above a lowercase “rån”.', [1600, 1131]) },
  ],
  chosen: {
    title: 'The second concept, in detail',
    text: 'A reference, a name and a style: the goddess Rán, a whale, and a handwritten font that feels like waves — with an illustration for each product.',
    slides: [
      shot('RN-24', 'Second concept, idea', 'concept-p8.webp', 'Second concept slide: Reference (the Hera logo) + Name (a painting of a goddess) + Style (a colourful collage).', [1600, 1131], { caption: 'The idea: reference + name + style.' }),
      shot('RN-25', 'Second concept, annotated', 'concept-p12.webp', 'Second concept, annotated: the colours, an image variation, the original handwritten font that feels like waves, and the product/service variation.', [1600, 1131], { caption: 'Annotated: a handwritten font that feels like waves, and a variation per product.' }),
      shot('RN-26', 'Second concept, variations', 'concept-p10.webp', 'Second concept variations: the goddess and whale for Seaweed, and the goddess swimming for Arctic Food.', [1600, 1131], { caption: 'Variations for two business areas.' }),
      shot('RN-27', 'Second concept, possible changes', 'concept-p13.webp', 'Possible changes: another font with a lighter green, and another background.', [1600, 1131], { caption: 'Possible changes offered with the concept.' }),
    ],
  },
};

export const identity = {
  label: 'Refining the identity',
  heading: 'Hand-drawn, never straight.',
  body: [
    'From the chosen concept I drew the final marks by hand: a new wordmark with a capital R and a ringed “å”, and four illustrations — one for each business area — that all share the goddess.',
  ],
  guideQuote: 'The four logos and the typography are unique hand-drawn illustrations. Rån is organic, alive and, like the water, always in movement. For these reasons, its brand should not have straight lines or mathematical structures.',
  guideLabel: 'From the brand guidelines',
  sketches: shot('RN-30', 'Sketches', 'sketches.webp', 'Pencil sketches on paper: many versions of the handwritten “rån” and a capital R.', [1600, 1068], { caption: 'The wordmark, sketched by hand.' }),
  illustration: shot('RN-31', 'Illustration', 'illustration.webp', 'The goddess with a walrus: first as a pencil line drawing, then finished in Rån’s teal with an orange flower and blush.', [1376, 822], { caption: 'From line drawing to the finished illustration.' }),
  logos: [
    shot('RN-32', 'Seaweed', 'logo-seaweed.webp', 'Rån Seaweed: the goddess hugging a whale above the wordmark.', [600, 598], { caption: 'Seaweed' }),
    shot('RN-33', 'Arctic Food', 'logo-arctic-food.webp', 'Rån Arctic Food: the goddess swimming among fish above the wordmark.', [600, 512], { caption: 'Arctic Food' }),
    shot('RN-34', 'Sea Salts', 'logo-sea-salts.webp', 'Rån Sea Salts: the goddess floating, arms raised, above the wordmark.', [600, 518], { caption: 'Sea Salts' }),
    shot('RN-35', 'Research', 'logo-research.webp', 'Rån Research: the goddess with a walrus above the wordmark.', [600, 612], { caption: 'Research' }),
  ],
  logosLabel: 'Four logos, one per business area',
  palette: [
    { name: 'Seaweed', hex: '#3BAFAF', role: 'Main blue-green' },
    { name: 'Walrus', hex: '#F2AF1D', role: 'Main yellow' },
    { name: 'Urchin', hex: '#F3745C', role: 'Main orange' },
    { name: 'Arctic Ice', hex: '#FDFEFE', role: 'Main grey' },
    { name: 'Cod fish', hex: '#388A98', role: 'Dark blue-green' },
    { name: 'Puffins', hex: '#6AEBEB', role: 'Light blue-green' },
  ],
  paletteNote: 'Cold colours for backgrounds, warm ones for details — the guidelines keep yellow and orange for fonts, details and illustrations.',
  type: [
    { name: 'Aladin', role: 'Headings and buttons', family: "'Aladin', cursive", sample: 'Make the World a Better Place' },
    { name: 'Quicksand', role: 'Body', family: "'Quicksand', sans-serif", sample: 'We use technology and empathy to provide sustainable products from the Arctic.' },
  ],
};

export const website = {
  label: 'Designing the website',
  heading: 'One structure for four businesses.',
  body: [
    'The site had to present four business areas and lead people to contact Rån. I chose a hierarchical structure, so every area could share the same page structure.',
  ],
  sitemap: {
    title: 'Sitemap',
    root: 'Homepage',
    home: ['About', 'Business areas', 'Mission', 'Testimonial', 'Gallery', 'Social media', 'Contact'],
    areas: ['Seaweed', 'Arctic Food', 'Sea Salts', 'Research'],
    areaPages: ['Banner', 'About', 'Gallery', 'Mission', 'Contact'],
    caption: 'Every business area shares one page structure: banner, about, gallery, mission, contact.',
  },
  home: shot('RN-41', 'Home page', 'site-home.webp', 'The Rån home page: a kelp-forest banner with the logo and “Make the World a Better Place”, brand concept blocks on teal, the four business areas, a seaweed product with its characteristics, social media and a contact form with the goddess illustration.', [2400, 9994]),
  area: shot('RN-42', 'Business area page', 'site-products.webp', 'A business area page: “Circular Economy” over the northern lights, brand concept blocks in orange and white, photos of ice and walruses, and a contact form.', [2400, 7312]),
  mobileLabel: 'On phones',
  mobileNote: 'Each page opens on its own photograph.',
  mobile: [
    shot('RN-43', 'Home on a phone', 'mobile-home.webp', 'The home page on a phone: the goddess swimming above “Make the World a Better Place” and a Contact button.', [852, 1871]),
    shot('RN-44', 'Algae on a phone', 'mobile-algae.webp', 'The Algae page on a phone, over golden kelp.', [853, 1871]),
    shot('RN-45', 'Arctic Salts on a phone', 'mobile-salts.webp', 'The Arctic Salts page on a phone, over a dark icy sea.', [853, 1871]),
    shot('RN-46', 'Circular Economy on a phone', 'mobile-circular.webp', 'The Circular Economy page on a phone, under the northern lights.', [852, 1871]),
    shot('RN-47', 'Research on a phone', 'mobile-research.webp', 'The Research page on a phone, over laboratory glassware.', [852, 1871]),
  ],
  photoNote: 'The photography on the website was provided by the clients.',
};

export const inUse = {
  label: 'Brand in use',
  heading: 'The goddess, on everything.',
  body: ['The identity on Rån’s teal and on applications.'],
  items: [
    shot('RN-50', 'T-shirts', 'tshirts.svg', 'Two teal T-shirts: the front with a small yellow branch on the chest, the back with the goddess hugging the whale; kelp along the hem of both.', [1600, 900], { caption: 'The T-shirts from the brand guidelines, front and back, simulated here as a mockup.' }),
    shot('RN-51', 'Sea Salts on teal', 'sea-salts-teal.webp', 'The Rån Sea Salts wordmark in white on teal, with seaweed shapes along the bottom.', [1600, 880]),
    shot('RN-52', 'Tote bag', 'tote.webp', 'A teal tote bag with the Rån Seaweed logo, on a wooden boardwalk.', [1600, 877]),
    shot('RN-53', 'Pattern', 'pattern.webp', 'A fabric with a repeat pattern of the goddess and whale in teal.', [1600, 808]),
  ],
};

export const reflections = {
  label: 'Reflections',
  heading: 'Research made the choice easier.',
  body: [
    'Grouping references by topic gave the client words for what they liked before any logo existed. Four distinct directions made the choice concrete, and the chosen one grew into a family of hand-drawn marks that carried straight into the website.',
  ],
};

export const credits = {
  label: 'Credits',
  statement: 'A freelance collaboration. Ayswarrya G. connected my work with the clients. I designed the logo, the visual identity and the website. The website photography was provided by the clients.',
  items: [
    { label: 'Client', value: 'Rån' },
    { label: 'With', value: 'Ayswarrya G.' },
    { label: 'My role', value: 'Brand identity, UX/UI design' },
    { label: 'Period', value: '2021–2022' },
  ] satisfies CaseMetaItem[],
  link: { label: 'Ayswarrya G. on LinkedIn', href: 'https://www.linkedin.com/in/ayswarrya/' },
  next: { label: 'Back to all work', href: '/work' },
};
