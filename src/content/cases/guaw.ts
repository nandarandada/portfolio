/**
 * Guaw: e-commerce UX/UI explorations for a Spanish online pet store (product page, the
 * Guaw & Repeat subscription, cart, checkout, home pages and banners).
 *
 * Sources: the six PDF boards exported from the Guaw Figma file (4Vm1k4myv9JIsd5qelfya8) and
 * that file's pages. Every screen here is cropped from those boards; nothing is redrawn.
 *
 * Confirmed by Fernanda (2026-11-24): a freelance project for Guaw in 2022, contracted through
 * Oowlish; she was the only designer, working with a developer and a project manager (not named:
 * she does not remember their names). Confirmed 2026-11-25: the implemented options were her design
 * recommendations, approved by the client; an account manager monitored the changes' performance,
 * tying the work to the client's commercial goals. Confirmed 2026-11-25:
 * the project and account manager were one person, Dave Martin (linkedin.com/in/dave14martin). No results are claimed: no historical data. Implemented: Guaw & Repeat option 3 (the compact panel),
 * format option 2 (price per kilo in the card), the cart's subscription row and free-shipping bar,
 * the new home pages, the product card and the banner guide.
 *
 * Also implemented: checkout option 2 (one card, two tabs) and the folded benefits in the cart
 * drawer. The "old"/"current" frames are described only as the design file labels them.
 *
 * The platform (Shopify) comes from the checkout boards (Shopify's Cart › Information ›
 * Shipping › Payment steps and Shop Pay) and from archived copies of guaw.com (Shopify through 2022).
 */
import type { CaseMedia, CaseMetaItem, CaseTheme } from './types';

const dir = '/work/guaw';

/** Guaw's own colours: the yellow of its header and buttons, and the near-black of its panels. */
export const guawTheme: CaseTheme = {
  base: '#181818',
  surface: '#232323',
  accent: '#FDC848',
  onAccent: '#181818',
  line: '#5C4A1C', // a dark step of the yellow, quiet enough for grid lines on the near-black
  art: '#262626',
  artDeep: '#101010',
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

export const project = {
  title: 'Guaw',
  headline: 'Designing a clearer shopping experience',
  body: 'An online pet store in Spain, with its own subscription. As the sole designer, I analysed how customers chose, subscribed and checked out, explored the alternatives and recommended the changes the client approved and put live.',
  meta: [
    { label: 'Client', value: 'Guaw, through Oowlish' },
    { label: 'Period', value: '2022' },
    { label: 'Role', value: 'Sole designer, freelance' },
    { label: 'Country', value: 'Spain' },
  ] satisfies CaseMetaItem[],
  disciplines: ['E-commerce UX', 'UX/UI Design', 'Visual Design'],
  heroDesktop: img(
    'GW-01',
    'Product page, desktop',
    'hero-desktop-r2.webp',
    '1600 / 986',
    'A Guaw product page on desktop: the yellow header, a bag of Science Plan puppy food, two size cards (14 kg and 18 kg) showing their price per kilo, the price below them and the yellow add-to-cart button.',
  ),
  heroMobile: img(
    'GW-02',
    'Product page, mobile',
    'hero-mobile-r2.webp',
    '720 / 1350',
    'The purchase area of a Guaw product page on a phone: the price, the Guaw and Repeat price in red, two size chips, the dark Guaw and Repeat panel, and folded Description and Reviews sections.',
  ),
};

/* ── 01 The existing shopping experience ─────────────────────────────── */

export const existing = {
  label: 'The starting point',
  heading: 'A store built on repeat purchases.',
  body: [
    'Guaw sells food, health care and accessories for dogs and cats, online and in its own shops. Much of it is bought again and again, and Guaw & Repeat, the store’s subscription, takes 10% off orders that arrive on a schedule.',
    'On a product page, everything happened in one column: the price, the size, the subscription and the button. My analysis started from the store as it was, kept in the design file as the reference for each proposal.',
  ],
  home: {
    ...img(
      'GW-03',
      'Home page, desktop, labelled “Current”',
      'home-current.webp',
      '1600 / 3852',
      'The Guaw home page as it was: a wide promotional banner, round category icons, two yellow discount banners, two rows of Guaw & Repeat products, brand logos, the stores, reviews and the newsletter.',
    ),
  },
  caption: 'The home page as kept in the design file, labelled “Current”. Scroll inside the screen.',
};

/* ── 02 Product selection and price comparison ───────────────────────── */

/** The outcome of a chapter's decision: what was implemented and what it deliberately leaves out. */
export type CaseOutcome = { implemented: string; leavesOut: string };

/** How every implemented option got there: the same path in each chapter. */
export const decisionPath = 'My recommendation, approved by the client';

export const selection = {
  label: 'Choosing a product',
  heading: 'Making sizes comparable.',
  outcome: {
    implemented: 'Option 2: the price per kilo in each card, the price once below for the selected size.',
    leavesOut: 'The full price inside every card: it appears once, for the size that is selected.',
  } satisfies CaseOutcome,
  body: [
    'The first decision on a product page is the size. Food comes in several bag sizes, and the larger bag is usually cheaper per kilo, which a single price does not show. The size choice moved up beside the price, and two ways of showing a size were drawn.',
  ],
  options: [
    {
      name: 'Option 1',
      implemented: false,
      title: 'Price and price per kilo in each card',
      text: 'Everything needed to compare sits inside the card, which makes the cards denser.',
      media: img(
        'GW-05',
        'Format cards, option 1',
        'format-option-1-r3.webp', // a clean export of the Figma frame (the first crop came from the PDF)
        '1 / 1',
        'Size cards for 14 kg and 18 kg, each with its price (59,95 € and 70,95 €) and price per kilo; below, “Precio: 59,59 €” and the add-to-cart button.',
      ),
    },
    {
      name: 'Option 2',
      implemented: true,
      title: 'Price per kilo in the card, the price once below',
      text: 'Lighter cards; the full price appears only for the size that is selected.',
      media: img(
        'GW-06',
        'Format cards, option 2',
        'format-option-2-r2.webp',
        '1 / 1',
        'Size cards for 14 kg and 18 kg showing only the price per kilo; below, “Precio: 59,59 €” and the add-to-cart button.',
      ),
    },
  ],
  mobile: {
    heading: 'The mobile product page, reorganised.',
    text: 'The purchase moves closer to the product, and the subscription price is visible before any choice is made.',
    differences: [
      'The Guaw & Repeat price sits under the regular price.',
      'Sizes become two chips under “Formato”, instead of a stacked list.',
      'A breadcrumb above the title shows where the product sits.',
    ],
    before: img(
      'GW-07',
      'Mobile product page, before',
      'product-mobile-before-r2.webp',
      '720 / 2475',
      'Before: the product page with one price, sizes listed under “Tamaño y peso”, the Guaw & Repeat panel, and folded Description and Reviews sections.',
    ),
    after: img(
      'GW-08',
      'Mobile product page, after',
      'product-mobile-after-r2.webp',
      '720 / 2475',
      'After: a breadcrumb, the title and rating, the price with the Guaw and Repeat price beneath it in red, size chips, the Guaw & Repeat panel, and folded Description and Reviews sections.',
    ),
    caption: 'Labelled “Old” and “New” in the design file; the earlier page is redrawn from its original screenshot. Select a screen to see it larger.',
  },
};

/* ── 03 Three approaches to Guaw & Repeat ────────────────────────────── */

/** A clickable area on a state's screen, in % of the image: [left, top, width, height]. */
export type RepeatHotspot = { control: string; to: string; label: string; rect: [number, number, number, number] };

export type RepeatState = {
  media: CaseMedia;
  /** The value of each of the option's controls in this state. */
  values: Record<string, string>;
  /** The elements of this screen that change it, as drawn (a checkbox, “más info”). */
  hotspots?: RepeatHotspot[];
};

export type RepeatOption = {
  id: string;
  name: string;
  title: string;
  /** What the option tries to do. */
  intent: string;
  /** The trade-off, in one or two sentences. */
  tradeOff: string;
  /**
   * What can change. `interaction`: clicked on the screen itself (hotspots). `variant`: a design
   * alternative (colour study, button position), picked from thumbnails under the screen. Only
   * combinations drawn in the file exist as states.
   */
  controls: { name: string; values: string[]; kind: 'interaction' | 'variant' }[];
  /** A one-line prompt for the screen's clickable parts. */
  hint?: string;
  states: RepeatState[];
  /** How the option handles each part of the decision. */
  traits: { label: string; value: string }[];
  /** Shown when the option has a single drawn state. */
  note?: string;
  /** The option that went live (confirmed). */
  implemented?: boolean;
};

const repeatAlt = (what: string) => `The product page buy box for Pienso Real Nature Country Selection, 21,95 € or 18,95 € with Guaw and Repeat, sizes 4 kg and 12 kg. ${what}`;

export const repeat = {
  label: 'Guaw & Repeat',
  heading: 'Three ways to offer a subscription.',
  outcome: {
    implemented: 'Option 3: the compact panel, with the button inside it and the benefits behind “más info”.',
    leavesOut: 'The benefits on first view, and the frequency, which the implemented cart lets customers change.',
  } satisfies CaseOutcome,
  body: [
    'With a size chosen, the next question is how to buy it: once, or on a schedule. The subscription saves 10% on every order, but it is a commitment. The product page had to make the saving visible without turning every purchase into a decision about subscribing.',
    'Three approaches were explored, each drawn in several states. Explore them below by clicking the screen as you would on the site; only the states drawn in the design file can be shown.',
  ],
  options: [
    {
      id: 'op1',
      name: 'Option 1',
      title: 'An opt-in card',
      intent: 'A card beside the button names the saving and lists the benefits. Ticking it reveals how often the order should arrive.',
      tradeOff: 'The offer is hard to miss, but the card is always open, and the buy box grows with it.',
      controls: [
        { name: 'Subscription', values: ['Not ticked', 'Ticked'], kind: 'interaction' },
        { name: 'Colour study', values: ['Light', 'Outlined', 'Dark', 'Dark, with label'], kind: 'variant' },
      ],
      hint: 'Click the subscription row to tick it. The colour studies were drawn unticked only.',
      states: [
        {
          values: { Subscription: 'Not ticked', 'Colour study': 'Light' },
          hotspots: [{ control: 'Subscription', to: 'Ticked', label: 'Tick “Suscríbete y ahorra 10% para siempre”', rect: [5, 55.2, 88, 5.2] }],
          media: img('GW-10', 'Option 1, not ticked', 'rpt-op1-off.webp', '1120 / 1400', repeatAlt('A white card: “Suscríbete y ahorra 10% para siempre con Guaw and Repeat”, an empty checkbox, three benefits, “+ info”, then the quantity and the add-to-cart button.')),
        },
        {
          values: { Subscription: 'Ticked', 'Colour study': 'Light' },
          hotspots: [{ control: 'Subscription', to: 'Not ticked', label: 'Untick the subscription', rect: [5, 55.2, 88, 5.2] }],
          media: img('GW-11', 'Option 1, ticked', 'rpt-op1-on.webp', '1120 / 1400', repeatAlt('The checkbox is ticked and a frequency selector has appeared: “Recibir cada… 2 Semanas”, above the benefits.')),
        },
        {
          values: { Subscription: 'Not ticked', 'Colour study': 'Outlined' },
          media: img('GW-12', 'Option 1, outlined', 'rpt-op1-outline.webp', '1120 / 1400', repeatAlt('An outlined card headed “Guaw and Repeat disponible”, with the checkbox and three benefits.')),
        },
        {
          values: { Subscription: 'Not ticked', 'Colour study': 'Dark' },
          media: img('GW-13', 'Option 1, dark', 'rpt-op1-darkon.webp', '1120 / 1400', repeatAlt('The same card in near-black, with white text.')),
        },
        {
          values: { Subscription: 'Not ticked', 'Colour study': 'Dark, with label' },
          media: img('GW-14', 'Option 1, dark with label', 'rpt-op1-dark.webp', '1120 / 1400', repeatAlt('A near-black card headed “Guaw and Repeat disponible”, with the checkbox and three benefits.')),
        },
      ],
      traits: [
        { label: 'Choice', value: 'Optional checkbox' },
        { label: 'Frequency', value: 'Appears once ticked' },
        { label: 'Benefits', value: 'Always visible' },
        { label: 'Add to cart', value: 'Always available' },
      ],
    },
    {
      id: 'op2',
      name: 'Option 2',
      title: 'An explicit choice',
      intent: 'A direct question, “¿Quieres ahorrar en este producto 10% para siempre?”, with both answers and both prices side by side.',
      tradeOff: 'The clearest comparison of the two prices, but every customer has to answer before buying.',
      controls: [],
      states: [
        {
          values: {},
          media: img('GW-15', 'Option 2', 'rpt-op2-r2.webp', '1680 / 2100', repeatAlt('A question with two radio options, “Sí, quiero Guaw&Repeat 18,95 €” and “No 21,95 €”, “+ info”, and a grey, disabled add-to-cart button.')),
        },
      ],
      traits: [
        { label: 'Choice', value: 'Required, yes or no' },
        { label: 'Frequency', value: 'Not part of this step' },
        { label: 'Benefits', value: 'Behind “+ info”' },
        { label: 'Add to cart', value: 'Disabled until answered' },
      ],
      note: 'Drawn in one state: nothing chosen yet, so the button is still disabled.',
    },
    {
      id: 'op3',
      name: 'Option 3',
      implemented: true,
      title: 'A compact panel',
      intent: 'A small dark panel says that Guaw & Repeat is available; the benefits open with “más info”. Two placements of the button were drawn, inside the panel and below it.',
      tradeOff: 'The lightest path for one-off buyers, with the benefits one tap away; the dark panel can compete with the yellow button for attention.',
      controls: [
        { name: 'Benefits', values: ['Hidden', 'Shown'], kind: 'interaction' },
        { name: 'Add to cart', values: ['Inside the panel', 'Below the panel'], kind: 'variant' },
      ],
      hint: 'Click “más info” to open or close the benefits.',
      states: [
        {
          values: { Benefits: 'Hidden', 'Add to cart': 'Inside the panel' },
          hotspots: [{ control: 'Benefits', to: 'Shown', label: 'Open “más info”', rect: [36, 67.8, 26, 5.4] }],
          media: img('GW-16', 'Option 3, closed, button inside', 'rpt-op3-in.webp', '1120 / 1400', repeatAlt('A near-black panel: “Guaw and Repeat disponible”, the checkbox “Suscríbete y ahorra 10% para siempre”, “más info”, and the quantity and add-to-cart button inside the panel.')),
        },
        {
          values: { Benefits: 'Shown', 'Add to cart': 'Inside the panel' },
          hotspots: [{ control: 'Benefits', to: 'Hidden', label: 'Close “más info”', rect: [36, 67.8, 26, 5.4] }],
          media: img('GW-17', 'Option 3, open, button inside', 'rpt-op3-in-open.webp', '1120 / 1400', repeatAlt('The dark panel with “más info” open: three benefits listed above the add-to-cart button, inside the panel.')),
        },
        {
          values: { Benefits: 'Hidden', 'Add to cart': 'Below the panel' },
          hotspots: [{ control: 'Benefits', to: 'Shown', label: 'Open “más info”', rect: [36, 70.4, 26, 5.4] }],
          media: img('GW-18', 'Option 3, closed, button below', 'rpt-op3-out.webp', '1120 / 1400', repeatAlt('A shorter dark panel with the checkbox; “más info” and the add-to-cart button sit below it, on white.')),
        },
        {
          values: { Benefits: 'Shown', 'Add to cart': 'Below the panel' },
          hotspots: [{ control: 'Benefits', to: 'Hidden', label: 'Close “más info”', rect: [36, 70.4, 26, 5.4] }],
          media: img('GW-19', 'Option 3, open, button below', 'rpt-op3-out-open.webp', '1120 / 1400', repeatAlt('The shorter dark panel, with the three benefits open below it on white, then the add-to-cart button.')),
        },
      ],
      traits: [
        { label: 'Choice', value: 'Optional checkbox' },
        { label: 'Frequency', value: 'Not shown in these frames' },
        { label: 'Benefits', value: 'Behind “más info”' },
        { label: 'Add to cart', value: 'Inside or below the panel' },
      ],
    },
  ] satisfies RepeatOption[],
  caption: 'From the design file, cropped to the buy box. Option 3 was implemented; the benefits were still placeholder text at this stage.',
};

/* ── 04 Managing purchase decisions in the cart ──────────────────────── */

export const cart = {
  label: 'In the cart',
  heading: 'Keeping the decision open.',
  outcome: {
    implemented: 'The subscription row with its benefits folded behind “Ver los beneficios”, and the free-shipping bar.',
    leavesOut: 'The tooltip: the reasons open in place with “Ver los beneficios”, and the drawer stays short until then.',
  } satisfies CaseOutcome,
  body: [
    'A choice made on the product page has to survive into the cart, and stay reversible there. The subscription follows each product into the cart drawer: it can be ticked or unticked, its frequency changed and the benefits read again, with the 10% shown on the price. A bar above the products shows how much is left for free shipping.',
  ],
  drawers: [
    {
      title: 'Benefits on the info icon',
      implemented: false,
      media: img('GW-20', 'Cart, benefits in a tooltip', 'cart-why-r2.webp', '1019 / 1525', 'The cart drawer: a free-shipping progress bar, one product, a red row “Suscribirme ahora y ahorrar 10%” ticked, “Recibir cada… 2 Semanas”, and a tooltip “Why Guaw and Repeat?” with three benefits.'),
    },
    {
      title: 'Benefits folded',
      implemented: true,
      media: img('GW-21', 'Cart, benefits folded', 'cart-closed-r2.webp', '1019 / 1525', 'The cart drawer: the product at 14,36 € with a −10% tag, the ticked subscription row, the frequency selector and the link “Ver los beneficios”.'),
    },
  ],
  caption: 'Two treatments of the benefits on the same row, from the design file. The folded version, which opens with “Ver los beneficios”, was implemented, with the free-shipping bar.',
};

/* ── 05 Login, account creation and guest checkout ───────────────────── */

export const checkout = {
  label: 'Checkout',
  heading: 'Login, account or guest.',
  outcome: {
    implemented: 'Option 2: one card with two tabs, “Iniciar sesión” and “Nuevo cliente / Invitado”, the account’s benefits in the second.',
    leavesOut: 'The fast-payment buttons in this step, and the long single page of option 1.',
  } satisfies CaseOutcome,
  body: [
    'At checkout the subscription matters again: an account is where it is managed later, but a required account adds a step to every first order. Before shipping and payment, the checkout asks who is buying, and two structures were drawn for that moment.',
  ],
  options: [
    {
      name: 'Option 1',
      implemented: false,
      title: 'Fast payment first',
      text: 'Shop Pay, Apple Pay and PayPal lead the page; login follows, with “Continuar como invitado” beside it, and three reasons to register below: orders in one place, managing the subscription, and Guaw points. Variants swap login for account creation.',
      tradeOff: 'Fastest for customers who pay with a wallet; guest checkout is a small link.',
      main: img('GW-23', 'Checkout option 1', 'checkout-1-express-r2.webp', '1600 / 1425', 'Checkout, option 1: Guaw logo, the steps Cart, Information, Shipping, Payment; “Opción 1: Compra rápida con” Shop Pay, Apple Pay and PayPal; “Opción 2” with login, “Continuar como invitado” and three numbered account benefits; the order summary on the right.'),
      variants: [
        img('GW-24', 'Checkout option 1, login variant', 'checkout-1-login-r2.webp', '960 / 1190', 'A variant of option 1 without express payment: login fields, “Continuar como invitado” beside the Login button, and the three account benefits.'),
        img('GW-25', 'Checkout option 1, account variant', 'checkout-1-create-r2.webp', '960 / 1284', 'A variant of option 1 for creating an account: name, surname, email and password, “Continuar como invitado” beside the Crear cuenta button.'),
      ],
    },
    {
      name: 'Option 2',
      implemented: true,
      title: 'One card, two tabs',
      text: 'A single welcome card with two tabs, “Iniciar sesión” and “Nuevo cliente / Invitado”. The new-customer tab carries the same three benefits; the next steps of checkout wait below, faded.',
      tradeOff: 'One decision at a time; express payment is not part of this step.',
      main: undefined as CaseMedia | undefined,
      variants: [
        img('GW-26', 'Checkout option 2, sign in', 'checkout-2-login-r3.webp', '1686 / 1184', 'Checkout, option 2: a white card “Bienvenido/a a Guaw” with the tab “Iniciar sesión” selected, email and password fields and a Continuar button.'),
        img('GW-27', 'Checkout option 2, new customer', 'checkout-2-new-r3.webp', '1489 / 1763', 'Checkout, option 2 with “Nuevo cliente / Invitado” selected: email, the three account benefits, a password field, Continuar, and the faded next steps: shipping address, payment, newsletter.'),
      ],
    },
  ],
};

/* ── 06 Visual consistency across desktop and mobile ─────────────────── */

export const visual = {
  label: 'Across the shop',
  heading: 'The same choices, everywhere a product appears.',
  body: [
    'The product page set the rules for the rest of the store: product cards that show the Guaw & Repeat price before the page is opened, home pages that are easier to scan and scroll, and a guide for the promotional banners that lead them. All of it was implemented.',
  ],
  home: {
    title: 'The mobile home page',
    text: 'Small changes that make the shop easier to scan and scroll on a phone.',
    differences: [
      'The arrows on the product rows are gone, as they were hard to use on mobile; dots show that a row scrolls sideways.',
      'Section titles sit tighter, with less space between their lines.',
      'Narrower product cards show two products at a time instead of one, and suit the vertical product photos better.',
      '“Ver todo” broke onto two lines beside the title; “Ver más” now sits below the cards, underlined so it reads as a link.',
      'The “Ver producto” button is gone, saving space, and a border marks the edges of each card.',
      '“Nuestras marcas” is left-aligned, like the other section titles.',
      'The reviews get the same adjustments: the arrows at the top are gone.',
      'The footer’s elements are aligned more consistently.',
    ],
    caption: 'Labelled “Old” and “New” in the design file. Both are redrawn from the original screenshots, with their photos and banners enhanced for legibility. Scroll inside each screen, or open it larger.',
    /** Both windows open on the first product row (“Top alimentación perro”, 1208pt on both pages). */
    starts: [1150 / 4413, 1150 / 4660] as [number, number],
    before: img('GW-30', 'Mobile home page, before', 'home-mobile-old-r3.webp', '800 / 11032', 'The earlier mobile home page, top to bottom: a promotional banner, round category icons with arrows, discount banners, product rows of one card each with arrows, “(+) Ver todo” beside the titles and black “Ver producto” buttons, brands, stores, reviews, the Instagram row, the newsletter and a white footer.'),
    after: img('GW-31', 'Mobile home page, after', 'home-mobile-new-r3.webp', '800 / 11650', 'The new mobile home page, top to bottom: the same banner, category icons with dots, discount banners, product rows of two framed cards with “Ver más” underlined below, left-aligned brands, stores, reviews with dots, the Instagram row, a banner and “Volver arriba”, the newsletter and a dark footer with folded sections.'),
  },
  banners: {
    title: 'A banner guide',
    text: 'Rather than one fixed layout, the guide sets a few rules every new promotion can follow.',
    rules: [
      'Use colours that contrast with the yellow button.',
      'Vary between text on the left and on the right.',
      'Reduce the highlighted elements.',
      'Consider simpler banners.',
      'Prioritise yellow buttons.',
    ],
    before: img('GW-32', 'Category banner, before', 'banner-before-r2.webp', '1600 / 338', 'Before: a cream banner with a shaggy dog, “¡Este VERANO no te enredes!”, a large yellow-highlighted “10%DTO” and “en cepillos para perro y gato”.'),
    after: img('GW-33', 'Category banner, after', 'banner-after-r2.webp', '1600 / 329', 'After: the same photo with a dark blue-green panel on the right, “Este VERANO no te enredes!”, “10%DTO” in a white pill and a yellow “Compra ya” button.'),
  },
  homeDesktop: img('GW-34', 'Home page suggestion, desktop', 'home-suggestion.webp', '1600 / 4902', 'The suggested desktop home page: a quieter photo banner, round photo shortcuts, two light discount banners, Guaw & Repeat product rows, brands, stores, reviews and the newsletter.'),
  homeCaption: 'The new desktop home page, as implemented. Scroll inside the screen.',
};

/* ── 07 The redesigned pages, and the scope ──────────────────────────── */

export const pages = {
  label: 'The product page',
  heading: 'The purchase, desktop and mobile.',
  body: [
    'The product page brings the work together: sizes compared by price per kilo, the subscription price under the regular one, the compact Guaw & Repeat panel, and reviews that can be filtered and written without leaving the page.',
  ],
  desktop: img('GW-40', 'Product page, desktop', 'product-desktop-r2.webp', '1600 / 2680', 'The full desktop product page for Science Plan puppy food: size cards showing the price per kilo, description, reviews, related products, newsletter and footer.'),
  mobile: img('GW-41', 'Product page, mobile', 'product-mobile-r2.webp', '720 / 6680', 'The full mobile product page for a Seresto collar: prices, size chips, the Guaw & Repeat panel, folded description, reviews with filters, related products, newsletter and footer.'),
  sheets: [
    img('GW-42', 'Review filters', 'reviews-filter-r3.webp', '1280 / 2170', 'A full-screen sheet on mobile: filter reviews by rating and by whether they have images or videos, with an “Aplicar filtros” button.'),
    img('GW-43', 'Write a review', 'reviews-write-r3.webp', '1174 / 2079', 'A full-screen sheet on mobile to write a review: star rating, title, opinion, name, email and a “Publicar” button.'),
  ],
  sheetsCaption: 'Reviews on mobile: filtering and writing open as full-screen sheets.',
};

export const credits = {
  shipped: {
    heading: 'What shipped',
    items: [
      'Guaw & Repeat as a compact panel on the product page',
      'Size cards with the price per kilo',
      'The subscription row in the cart, benefits folded, with a free-shipping bar',
      'A login step with two tabs: sign in, or new customer and guest',
      'The new home pages, desktop and mobile, and their product cards',
      'The banner guide',
    ],
  },
  explored: {
    heading: 'Explored, not shipped',
    items: [
      'Guaw & Repeat as an opt-in card or an explicit choice',
      'Size cards with the full price in each',
      'Cart benefits in a tooltip',
      'Checkout with fast payment first',
    ],
  },
  note: 'The aim was a better shopping experience that would also sell better. Dave Martin followed how the changes performed, but the historical data is not available, so no results are claimed here.',
};

/* ── Credits ─────────────────────────────────────────────────────────── */

export const caseCredits = {
  label: 'Credits',
  statement:
    'Guaw was an Oowlish client. I worked on it as a freelancer and the only designer: I analysed the store, explored the alternatives and recommended the changes, which the client approved. A developer built them, and Dave Martin managed the project and followed how the changes performed.',
  items: [
    { label: 'Client', value: 'Guaw' },
    { label: 'With', value: 'Oowlish' },
    { label: 'My role', value: 'UX/UI design' },
    { label: 'Year', value: '2022' },
  ] satisfies CaseMetaItem[],
  logos: [{ name: 'Oowlish', src: `${dir}/oowlish.svg`, ratio: '328.2 / 65.6', mono: true }],
  next: { label: 'Back to all work', href: '/work' },
};
