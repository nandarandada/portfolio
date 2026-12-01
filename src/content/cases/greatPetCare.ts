/**
 * Great Pet Care Account (2022): one product on the web and in the app, designed within the
 * Oowlish team for its client Great Pet Care. This case tells the mobile app's redesign: the
 * inherited Pawprint app, restructured so that pets, vets, records and reminders each have one
 * clear place, with the web account as the reference model.
 *
 * Sources (all in the user's Figma files, also exported as PDFs to ~/Downloads/Great app/):
 * - GPA-App (yeeM9XgAwhT3gh6EuPMN4v), "STEP 2 – MAIN PAGES":
 *   - Info architecture (353:514): "Paw Print app currant" (409:1150), "GPC Account currant"
 *     (406:1106), the screen map (426:831), "Site map – suggestion" (415:2284), "analises" (14:1137).
 *   - UI Comparation V1: "before and after" (23:2479), the per-page change lists and the
 *     annotated wireframes.
 *   - "STEP 3 – FLOWS IMPROVEMENTS": named only, as the next layer.
 *   - "Images App Store" (431:843): the shipped screens.
 * - GPA (kWUze1n4n0zsgRQo2ZzAco), the web account: the "Problem" block of its site map
 *   (2009:62), quoted as context, and one post-test web screen. Its prototypes and test are web
 *   work and are not presented as validation of the app.
 *
 * The shipped app screens are the final UI, and every change in the documents was approved and
 * implemented (both confirmed by the user). Amy Moffatt was the project's design lead. No
 * metrics: nothing was measured. The Vets screens are shown from the final design file because
 * the store screenshots don't include them; the page says so.
 */
import type { CaseMedia, CaseMetaItem, CaseSwatchGroup, CaseTheme } from './types';

const dir = '/work/great-pet-care';

/** Phone screenshots at their own proportions (the status bar is part of the capture). */
const phone = (
  id: string,
  title: string,
  file: string,
  alt: string,
  size: [number, number],
  caption?: string,
): CaseMedia => ({
  id,
  title,
  type: 'image',
  src: `${dir}/${file}`,
  alt,
  aspectRatio: `${size[0]} / ${size[1]}`,
  objectPosition: 'top',
  caption,
});

/** One entry of a map's own legend, drawn as it is in the document. */
export type DocLegend = { label: string; mark: 'swatch' | 'circle' | 'box' | 'line' | 'text'; color?: string };

/**
 * A document from the design file (a sitemap, a screen map, annotated wireframes): shown whole in
 * the page, and opened in a viewer to zoom and move around, from a larger render (`full`).
 */
export type CaseDoc = {
  id: string;
  title: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  full: { src: string; width: number; height: number };
  legend?: DocLegend[];
  /** What the legend is: the document's own, or a reading of its notation. */
  legendNote?: string;
};

const doc = (
  id: string,
  title: string,
  file: string,
  alt: string,
  size: [number, number],
  full: [number, number],
  caption: string,
  legend?: DocLegend[],
  legendNote?: string,
): CaseDoc => ({
  id,
  title,
  src: `${dir}/${file}.webp`,
  alt,
  width: size[0],
  height: size[1],
  caption,
  full: { src: `${dir}/${file}-full.webp`, width: full[0], height: full[1] },
  legend,
  legendNote,
});

/** The notation shared by the sitemaps, and the analysis's colour code. */
const notation: DocLegend[] = [
  { label: 'page', mark: 'box', color: '#B5651D' },
  { label: 'action', mark: 'circle' },
  { label: 'link to a flow or page', mark: 'line', color: '#7B8CC9' },
];

/** Great Pet Care's colours, sampled from the released screens and the app icon. */
export const greatPetCareTheme: CaseTheme = {
  base: '#004D3D', // dark green: headers, buttons, the icon
  surface: '#145B4C', // a lighter step of the same green
  accent: '#FAAD36', // the orange of the icon's dot
  onAccent: '#004D3D',
  line: '#2B7262',
  art: '#0B5A49',
  artDeep: '#00342A',
};

export const project = {
  title: 'Great Pet Care Account',
  meta: [
    { label: 'Client', value: 'Great Pet Care, through Oowlish' },
    { label: 'Country', value: 'USA' },
    { label: 'Period', value: '2022' },
    { label: 'Role', value: 'UX/UI design, as part of the Oowlish team' },
    { label: 'Design lead', value: 'Amy Moffatt' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Mobile app redesign', 'Information architecture', 'Navigation', 'UX/UI'],
  links: [
    { label: 'account.greatpetcare.com', href: 'https://account.greatpetcare.com/app' },
    { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=com.pawprint.mobile&hl=en' },
  ],
  linksNote: 'The account and the app have evolved since this version.',
  headline: 'Reorganising the pet care experience.',
  body: 'Great Pet Care Account keeps a pet’s records, reminders and vets in one place, on the web and in an app. The app was inherited from Pawprint and had grown feature by feature. The redesign reorganised it: a real Home, pets and vets with pages of their own, records in one place, and fewer ways to reach the same task.',
  /** Three shipped app screens, shown as phones side by side. */
  hero: [
    phone('GA-01', 'Home', 'dashboard.webp', 'The Great Pet Care app’s Home: “Welcome, Nick!”, four pets, Manage Medical Records and Add a Reminder, and a saved vet.', [720, 1558]),
    phone('GA-02', 'Manage Medical Records', 'records.webp', 'Manage Medical Records: tabs for records and vaccine history, an Upload Records button and a list of records with View and Share.', [720, 1558]),
    phone('GA-03', 'Current reminders', 'reminders.webp', 'Current Reminders: flea and tick medication, breakfast, dinner and a medical appointment, each with its next date and an on/off switch.', [720, 1600]),
  ],
};

/** 02 — The app as it was. */
export const start = {
  label: 'The starting point',
  heading: 'An app that grew one feature at a time.',
  body: [
    'The app began as Pawprint, an app for a pet’s medical records. A health journal, care notes, caretakers, recalls and deals were added over time, and each one got its own way in.',
    'The first step only changed the colours and type, component by component, and left every screen where it was. That made the next problem visible: the structure itself.',
  ],
  screens: [
    phone('GA-04', 'Pawprint: welcome', 'pawprint-splash.webp', 'The original Pawprint app on its orange welcome screen: “The Official Pet Medical Record”, with Sign Up and Log In.', [591, 1280], 'Previous app: Pawprint, as inherited.'),
    phone('GA-05', 'Pawprint: dashboard', 'pawprint-dashboard.webp', 'The Pawprint dashboard, the second tab: my pets, an empty recent-activity section and a grid of six quick links. The tab bar reads Pets, Dashboard, Vets, Caretakers, More.', [591, 1280], 'Previous app: the dashboard, second tab.'),
    phone('GA-08', 'Recoloured', 'recolour-dashboard.webp', 'The same dashboard in Great Pet Care green: the layout and the quick links are unchanged.', [720, 1600], 'First step: new colours, same structure.'),
  ],
};

/** 03 — The diagnosis, quoted from the documentation in the design file. */
export const diagnosis = {
  label: 'What the analysis found',
  heading: 'Many ways in, and the dashboard in second place.',
  body: [
    'Before redesigning any screen, the team mapped the whole app: every page and every link between pages. The notes written beside that map name three problems.',
  ],
  findings: [
    {
      title: 'Several ways to the same place',
      quote: 'The main pawprint’s information architecture problem is the multiple ways to go to the same place.',
      text: 'A pet’s profile linked to every pet feature, then repeated the same links as tabs, then again as record cards.',
    },
    {
      title: 'A dashboard in second place',
      quote: 'Pawprint has a dashboard screen too, but it is not on the main page.',
      text: 'It existed, but sat second in the tab bar, behind Pets, and repeated links people had already seen on the pet page.',
    },
    {
      title: 'Tasks that ended somewhere else',
      quote: 'When the user finishes a task, sometimes they are directed to a page that is not so intuitive or related to the task.',
      text: 'The same happened when backing out of a flow, and there was no way to cancel one.',
    },
  ],
  source: 'Quoted from the documentation beside the Pawprint sitemap.',
  screenMap: doc(
    'GA-40',
    'The Pawprint app, screen by screen',
    'screen-map',
    'The Pawprint app’s screens laid out as a map, with coloured lines linking each screen to the others: the pet page, dashboard, vets, caretakers and more along the top, their pages below.',
    [2600, 1252],
    [5920, 2850],
    'The app as it was: its main screens, with every link between them drawn in.',
    [{ label: 'each line: a button and the screen it opens', mark: 'line', color: '#7B8CC9' }],
    'Reading of the map; it has no legend of its own.',
  ),
};

/** 04 — The web account as the reference model. Context, labelled as web. */
export const reference = {
  label: 'Web account reference',
  heading: 'What the web account already had.',
  body: [
    'The same product had a web account, and its structure was documented beside the app’s. It worked one way: the dashboard is the starting point and links to everything, and the main pages repeat those links in the same order.',
    'It also had a rule for the end of a task: take people to the page where the result now lives, so they learn where to find it again.',
  ],
  principlesLabel: 'Its site map started from three aims',
  principles: [
    { title: 'Make the experience simpler', text: '“Create a dashboard with hyperlinks”, “use a tab bar to fast access”, and “put the features less important on a page”.' },
    { title: 'Bring the vet-record request forward', text: '“Add a card on the dashboard.”' },
    { title: 'Focus on new users', text: '“Add the main features on the dashboard.”' },
  ],
  account: doc(
    'GA-41',
    'The web account’s structure',
    'ia-account',
    'The Great Pet Account information architecture: a dashboard at the top with links to add a pet, add a reminder, track weight, request a record, add a vet and add a recall alert; below it the pets, vets, records and reminders pages, the pet profile, and the step-by-step forms.',
    [2434, 1610],
    [4862, 3205],
    'Web account reference: its structure, as documented for the app team.',
    [
      { label: 'action', mark: 'circle' },
      { label: 'page', mark: 'box', color: '#1F4D3D' },
      { label: 'pop-up', mark: 'box', color: '#B3B3B3' },
    ],
    'The map’s own legend.',
  ),
  webScreen: phone(
    'GA-28',
    'Web account dashboard',
    'v1-dashboard.webp',
    'The web account’s dashboard in its mobile layout: “Hi, Jordan”, my pets, reminders, my vet with saved clinics, records, and pet product recalls.',
    [692, 3510],
    'Web account reference: its dashboard, in the mobile layout.',
  ),
  note: 'That was the web account, shown here as context. Its structure became the reference for the app’s new map.',
};

/** One state in the structure explorer, as drawn in the "Site map – suggestion" legend. */
export type IaState = 'kept' | 'removed' | 'added' | 'moved';
export type IaTask = 'records' | 'reminders' | 'recalls';
export type IaItem = { label: string; state?: IaState; task?: IaTask };
export type IaPage = { label: string; state?: IaState; task?: IaTask; items?: IaItem[]; pages?: IaPage[] };

/**
 * The app's structure, before and after, transcribed from "Paw Print app currant" (before) and
 * "Site map – suggestion" (after). Every label is the document's own. Pages and links the
 * suggestion greys out are `removed`; blue ones are `added`; pink ones (moved from elsewhere)
 * are `moved`. The tasks group the links that lead to the same place.
 */
export const structure = {
  label: 'The central change',
  heading: 'Restructuring the app.',
  body: [
    'The new structure took the web account as its reference. Its brief, written beside the new map: avoid big changes, and make the structure simpler by removing links and moving them to the main pages — pets, dashboard and vets.',
    'Screens would be detailed later. This step was about the connections, with one question for every page: can it move inside another one?',
  ],
  brief: '“Can we move this section/page inside another one?”',
  explorer: {
    label: 'The app’s structure, before and after',
    before: 'Pawprint, as it was',
    after: 'The new structure, changes marked',
    /** What changed, read from the suggestion's legend: shown above the map, in both views. */
    summary: [
      { state: 'removed', title: 'Main areas removed', text: 'Caretakers, and More with its featured-product, food-recall and insurance pages.' },
      { state: 'removed', title: 'Shortcuts dropped', text: 'All ten links on the pet page. Most repeated the pages listed right below it.' },
      { state: 'added', title: 'Added', text: 'A Pets page above each pet; removing a saved vet; shopping from your vet.' },
      { state: 'moved', title: 'Moved', text: 'Pet insurance onto the dashboard; adding caretakers and a pet-details link onto the pet page.' },
    ] satisfies Array<{ state: IaState; title: string; text: string }>,
    linksLabel: 'Links',
    pagesLabel: 'Pages inside',
    reachedLabel: 'Starts from',
    tasksLabel: 'Follow a task through the map',
    tasks: [
      { id: 'records', label: 'Medical records' },
      { id: 'reminders', label: 'Reminders' },
      { id: 'recalls', label: 'Food recall alerts' },
    ] satisfies Array<{ id: IaTask; label: string }>,
    legend: { removed: 'Removed', added: 'Added', moved: 'Moved here' },
    note: 'Transcribed from the two sitemaps in the design file. Labels are the documents’ own.',
    areas: [
      {
        label: 'Pets page',
        state: 'added',
        items: [{ label: 'all pets, then one pet', state: 'added' }],
      },
      {
        label: 'Pet page',
        items: [
          { label: 'switch pet', state: 'removed' },
          { label: 'see pet', state: 'removed' },
          { label: 'request vaccination history', state: 'removed', task: 'records' },
          { label: 'add a reminder', state: 'removed', task: 'reminders' },
          { label: 'set up recall alerts', state: 'removed', task: 'recalls' },
          { label: 'add care notes', state: 'removed' },
          { label: 'update vaccination history', state: 'removed', task: 'records' },
          { label: 'full medical records', state: 'removed', task: 'records' },
          { label: 'upload document', state: 'removed', task: 'records' },
          { label: 'share document', state: 'removed', task: 'records' },
          { label: 'add caretakers', state: 'moved' },
          { label: 'pet details', state: 'moved' },
        ],
        pages: [
          { label: 'pet details', items: [{ label: 'edit profile' }] },
          { label: 'health journal', items: [{ label: 'add event' }] },
          { label: 'reminders', task: 'reminders', items: [{ label: 'add reminder' }] },
          { label: 'care notes', items: [{ label: 'update' }, { label: 'add a medication' }] },
          {
            label: 'records',
            task: 'records',
            items: [{ label: 'vaccination history' }, { label: 'full medical records' }, { label: 'request history' }, { label: 'share records' }],
          },
          { label: 'recalls', task: 'recalls', items: [{ label: 'set up pet food recall alerts' }] },
        ],
      },
      {
        label: 'Dashboard',
        items: [
          { label: 'see pet' },
          { label: 'request medical record', task: 'records' },
          { label: 'add a reminder', task: 'reminders' },
          { label: 'book a virtual vet' },
          { label: 'find a dog walker' },
          { label: 'add a photo', state: 'removed' },
          { label: 'articles' },
          { label: 'pet food recall', task: 'recalls' },
          { label: 'pet insurance', state: 'moved' },
        ],
      },
      {
        label: 'Vets',
        items: [
          { label: 'add your vet' },
          { label: 'request medical records', task: 'records' },
          { label: 'remove vet', state: 'added' },
          { label: 'shop my vet', state: 'added' },
        ],
      },
      {
        label: 'Caretakers',
        state: 'removed',
        items: [{ label: 'add caretakers', state: 'removed' }],
        pages: [{ label: 'caretakers form', state: 'removed' }],
      },
      {
        label: 'More',
        state: 'removed',
        pages: [
          { label: 'featured product', state: 'removed' },
          { label: 'pet food recall', state: 'removed', task: 'recalls', items: [{ label: 'set up pet recall', state: 'removed' }] },
          { label: 'pet insurance', state: 'removed', items: [{ label: 'see a quote', state: 'removed' }, { label: 'add your current insurance details', state: 'removed' }] },
        ],
      },
    ] satisfies IaPage[],
    tabs: {
      label: 'Tab bar',
      before: ['Pets', 'Dashboard', 'Vets', 'Caretakers', 'More'],
      after: ['Home', 'Pets', 'Vets', 'Education'],
      beforeNote: 'Previous app',
      afterNote: 'Implemented',
    },
  },
  evidenceLabel: 'The documents behind the map',
  evidenceHeading: 'The original sitemaps and analysis.',
  evidenceBody: ['The explorer above is transcribed from these. Open any of them to zoom in and read every link and note.'],
  evidence: [
    doc(
      'GA-42',
      'Pawprint’s structure',
      'ia-pawprint',
      'The Pawprint app’s sitemap: pet page, dashboard, vets, caretakers and more along the top, each with its list of links; health journal, reminders, care notes, records and recalls below; and the step-by-step flows for medication, reminders, medical records, adding a vet, finding a dog walker, adding a photo, editing a pet and adding insurance.',
      [2600, 2009],
      [5643, 4338],
      'Before: the Pawprint app, as documented.',
      notation,
      'The same notation as the account’s map.',
    ),
    doc(
      'GA-43',
      'The suggested structure',
      'ia-suggestion',
      'The suggested sitemap, with a legend for changed, added and removed: a new pets page above the pet page, whose links are mostly greyed out; the dashboard and vets kept; caretakers, more, featured product, the food-recall page and pet insurance greyed out.',
      [2531, 1991],
      [5047, 3966],
      'After: the suggestion.',
      [
        { label: 'changed', mark: 'swatch', color: '#E9249A' },
        { label: 'added', mark: 'swatch', color: '#31A5E7' },
        { label: 'removed', mark: 'swatch', color: '#D6D6D6' },
      ],
      'The map’s own legend.',
    ),
    doc(
      'GA-44',
      'Screen by screen',
      'analysis',
      'Wireframes of the dashboard, pet, vets and education screens and of the pet profile’s four tabs, each with notes in red, orange and grey: what to remove, change and keep.',
      [2473, 2325],
      [4931, 4632],
      'Then each main screen, annotated.',
      [
        { label: 'Remove', mark: 'text', color: '#C62D2D' },
        { label: 'Change', mark: 'text', color: '#E8961E' },
        { label: 'Keep', mark: 'text', color: '#8A8A8A' },
        { label: 'Add', mark: 'text', color: '#235849' },
      ],
      'The notes’ own colour code.',
    ),
  ],
};

export type Decision = {
  kind: 'Navigation' | 'Hierarchy' | 'Grouping' | 'Access';
  title: string;
  text: string;
  /** The change lists written in the design file, in their order (they match the numbered markers). */
  lists: Array<{ label: string; items: string[] }>;
  /** A note after the lists, from another document. */
  more?: string;
  pairs: Array<{ before: CaseMedia; after: CaseMedia }>;
  /** Overrides the "Implemented" label on the after side. */
  afterLabel?: string;
  /** One more implemented screen, shown on its own beside the pairs. */
  solo?: { label: string; media: CaseMedia; caption: string };
  evidence?: CaseMedia;
};

/** 05 — Four kinds of change, each from the documented change lists to the shipped screens. */
export const decisions = {
  label: 'From the map to the screens',
  heading: 'Navigation, hierarchy, grouping, access.',
  body: [
    'Each main page was then redrawn with a numbered list of changes beside it. The lists are short and specific — and each item moves, removes or regroups something from the map.',
  ],
  items: [
    {
      kind: 'Navigation',
      title: 'Home comes first, and holds the two main tasks.',
      text: 'The dashboard became Home, the first tab. Recent Activity and Add a Photo left it; requesting records and adding a reminder moved to the top, and the pet’s vets got a section of their own.',
      lists: [
        {
          label: 'Change list: Dashboard',
          items: [
        'Add a title',
        'A new style for the main actions',
        'A new section for vets',
        'Change the order of the tab bar',
        'Remove “Add a Photo” and “Recent Activity”',
        'Add product sections: refill from your vet, newly prescribed, shop your vet’s pharmacy',
          ],
        },
      ],
      pairs: [
        {
          before: phone('GA-11', 'Dashboard, before', 'pawprint-dashboard.webp', 'Previous app: the Pawprint dashboard with recent activity and six quick links; the tab bar reads Pets, Dashboard, Vets, Caretakers, More.', [591, 1280]),
          after: phone('GA-12', 'Home, shipped', 'dashboard.webp', 'Implemented: “Welcome, Nick!”, the pets, Manage Medical Records and Add a Reminder, then My Vets; the tab bar reads Home, Pets, Vets, Education.', [720, 1558]),
        },
      ],
      evidence: {
        id: 'GA-45',
        title: 'Dashboard, annotated',
        type: 'image',
        src: `${dir}/wire-dashboard.webp`,
        alt: 'The dashboard wireframe from the handover, with numbered markers matching the change list.',
        aspectRatio: '770 / 2250',
        caption: 'The handover wireframe; its numbers match the list.',
      },
    },
    {
      kind: 'Access',
      title: 'Pets get a page of their own.',
      text: 'In Pawprint, pets were a “Switch Pet” menu laid over one pet’s profile. All Pets became a page of its own: every pet in view, one tap to each profile, and one button to add another.',
      lists: [
        {
          label: 'Change list: All Pets',
          items: ['Add a title', 'Make “All Pets” the main page', 'Remove the filter and “Recent Activity”', 'Add “+ Add New Pet”', 'Change the order of the tab bar', 'Remove “Select Pet” from the screen'],
        },
      ],
      pairs: [
        {
          before: phone('GA-13', 'Pets, before', 'pawprint-pets.webp', 'Previous app: a Switch Pet menu listing All Pets, one pet and Add New, over the profile.', [591, 1280]),
          after: phone('GA-14', 'Pets, shipped', 'pets.webp', 'Implemented: a Pets page with three pet photos and an Add New Pet button.', [720, 1558]),
        },
      ],
    },
    {
      kind: 'Hierarchy',
      title: 'A pet’s page lists each thing once.',
      text: 'The profile had quick links, then tabs with the same destinations, then a panel of record cards. It became one hierarchy: the pet’s details first, then one list — health journal, care notes, reminders, medical records — each leading to its own page.',
      lists: [
        {
          label: 'Change list: Pet profile',
          items: [
        'Open the profile on a page of its own',
        'Replace the tabs with a list of actions',
        'Add a list of the pet’s details',
        'Remove the separate “View Profile” page',
        'Remove the record cards and “Manage pet’s records”',
        'The caretaker’s name opens the caretakers page in Settings',
        'Move the weight tracker into the list',
          ],
        },
      ],
      pairs: [
        {
          before: phone('GA-15', 'Pet profile, before', 'pawprint-profile.webp', 'Previous app: the Pawprint pet profile with five tabs, a vaccination prompt and a panel of record cards.', [591, 1280]),
          after: phone('GA-16', 'Pet profile, shipped', 'pet-profile.webp', 'Implemented: the pet’s details in a card, then a list: health journal, care notes, reminders and manage medical records.', [720, 1558]),
        },
      ],
      evidence: {
        id: 'GA-46',
        title: 'Pets and pet profile, annotated',
        type: 'image',
        src: `${dir}/wire-profile.webp`,
        alt: 'The handover wireframes of the Pets page and a pet profile, with numbered markers matching the change lists.',
        aspectRatio: '1295 / 1768',
        caption: 'The handover wireframes: Pets, then a pet.',
      },
    },
    {
      kind: 'Grouping',
      title: 'Vets become a saved list; records, one place.',
      text: 'The Vets page held an “Add your vet” row and a records shortcut. It became a list of saved vets, and requesting records moved to each vet’s page and to Home. A vet’s page traded its call, email and website rows for the vet’s services and a button to save the vet. Records, their history and sharing were gathered into one page, with View and Share on each record.',
      lists: [
        { label: 'Change list: Vets', items: ['Add a title', 'Remove “Request Medical Record”', 'Add a list of saved vets', 'Change the style of “Add your vet”'] },
        {
          label: 'Change list: Vet profile',
          items: ['Remove “Call Vet”, “Email Vet” and “Website”', 'Add the Covetrus services', 'Remove the photo', 'Move the vet’s name into the page', 'Add “+ Add This Veterinarian”'],
        },
      ],
      more: 'Records, from the screen analysis: move history inside, and put View and Share on each record.',
      pairs: [
        {
          before: phone('GA-47', 'Vets, before', 'vets-before.webp', 'Previous app: the Vets page with two rows, Add your vet and Request Medical Record.', [720, 1140]),
          after: phone('GA-48', 'Vets, as designed', 'vets-after.webp', 'Implemented, shown from the final design: My Veterinarians, two saved clinics with View Clinic Profile, and Look For a Vet.', [720, 1288]),
        },
        {
          before: phone('GA-49', 'Vet page, before', 'vet-profile-before.webp', 'Previous app: a vet’s page with a photo block, Request Medical Records, Call Vet, Email Vet, Website and Reviews.', [720, 1406]),
          after: phone('GA-50', 'Vet page, as designed', 'vet-profile-after.webp', 'Implemented, shown from the final design: My Veterinarian, the clinic’s name, address, phone and website, then Shop My Vet, Request Medical Records, Care Plans and Book Appointment, and + Add This Vet.', [720, 1220]),
        },
      ],
      solo: {
        label: 'Implemented',
        media: phone('GA-57', 'Manage Medical Records, shipped', 'records.webp', 'Implemented: Manage Medical Records, with Records and Vaccine History tabs, Upload Records, and View and Share on each record.', [720, 1558]),
        caption: 'Records, one place: history in a tab, View and Share on each record.',
      },
      evidence: {
        id: 'GA-51',
        title: 'Vets, annotated',
        type: 'image',
        src: `${dir}/wire-vets.webp`,
        alt: 'The handover wireframes of My Veterinarians and a vet page, with numbered markers matching the two change lists.',
        aspectRatio: '1350 / 1315',
        caption: 'The handover wireframes: Vets, then a vet.',
      },
    },
  ] satisfies Decision[],
  vetsNote: 'Every change in these lists was approved and implemented. The screens are captures of the shipped app, except Vets: the store screenshots don’t include them, so they are shown from the final design file.',
};

/** 06 — The UI: the shipped app as one system. */
export const system = {
  label: 'The implemented app',
  heading: 'One system on every screen.',
  body: [
    'The new structure needed few patterns, used the same way everywhere: a title that says where you are, the pet in view, a list of actions with arrows, cards for what the pet already has, and the main button in one place.',
  ],
  band: [
    phone('GA-52', 'Home', 'dashboard.webp', 'Home in the shipped app.', [720, 1558]),
    phone('GA-53', 'Pets', 'pets.webp', 'The Pets page in the shipped app.', [720, 1558]),
    phone('GA-54', 'Pet profile', 'pet-profile.webp', 'A pet profile in the shipped app.', [720, 1558]),
    phone('GA-55', 'Records', 'records.webp', 'Manage Medical Records in the shipped app.', [720, 1558]),
    phone('GA-56', 'Reminders', 'reminders.webp', 'Current Reminders in the shipped app.', [720, 1600]),
  ],
  bandCaption: 'Implemented: the shipped app.',
  /** Notes written for development in the design file, condensed. */
  notes: [
    { title: 'One place for the main button', text: 'Some screens had the main button at the top, others at the bottom. The redesign put it at the bottom, everywhere.' },
    { title: 'Reminders from anywhere', text: 'Home opens every pet’s reminders, with a filter; from a pet’s profile, that pet is already selected.' },
    { title: 'Save at the bottom', text: 'Editing a pet: the Save link at the top became a Save button at the bottom of the page.' },
  ],
  palette: {
    label: 'Colour',
    note: 'Sampled from the app’s screens and icon.',
    groups: [
      { label: 'Pawprint', swatches: [{ name: 'Orange red', hex: '#E05338' }] },
      {
        label: 'Great Pet Care',
        swatches: [
          { name: 'Dark green', hex: '#004D3D' },
          { name: 'Green', hex: '#145B4C' },
          { name: 'Pale green', hex: '#EEF6EE' },
          { name: 'Orange', hex: '#FAAD36' },
        ],
      },
    ] satisfies CaseSwatchGroup[],
  },
};

export const delivery = {
  label: 'Delivery',
  heading: 'What shipped, and what came next.',
  body: [
    'Every change in the documents shown here was approved and implemented. The restructured app shipped as Great Pet Care, on iOS and Android, with new store icons and screenshots for each device size.',
    'The next layer went flow by flow — caretakers, reminders, the health journal, records, the weight tracker, recall alerts, settings and care notes — each with its own analysis. Those are separate stories.',
  ],
  lead: { name: 'Amy Moffatt', href: 'https://www.linkedin.com/in/amy-moffatt-aab57239/' },
  icon: {
    id: 'GA-21',
    title: 'App icon',
    type: 'image',
    src: `${dir}/app-icon.webp`,
    alt: 'The Great Pet Care app icon: a white serif G with an orange dot on dark green.',
    aspectRatio: '1 / 1',
  } satisfies CaseMedia,
  next: { label: 'Back to all work', href: '/work' },
};

/* ── Credits: the shared closing block (the facts from the hero and the delivery) ── */

export const credits = {
  label: 'Credits',
  statement: 'Great Pet Care was an Oowlish client. I worked on the project as part of the Oowlish team, with Amy Moffatt as design lead. The account and the app have evolved since.',
  items: [
    { label: 'Client', value: 'Great Pet Care' },
    { label: 'With', value: 'Oowlish' },
    { label: 'My role', value: 'UX/UI design' },
    { label: 'Year', value: '2022' },
  ] satisfies CaseMetaItem[],
  logos: [{ name: 'Oowlish', src: '/work/great-pet-living/oowlish.svg', ratio: '328.2 / 65.6', mono: true }],
  link: { label: 'Amy Moffatt on LinkedIn', href: 'https://www.linkedin.com/in/amy-moffatt-aab57239/' },
  next: { label: 'Back to all work', href: '/work' },
};
