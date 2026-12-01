/**
 * Appose — Designing flexible organisational navigation (2025). Product UX/UI, in-house at Appose,
 * with Asem H. and the wider team.
 *
 * Sources: Discovery.pdf ("Org Structure", 2025) for the goal, open questions, the nine models and
 * the guided-configuration proposal; Figma exports V1, V2, V2.2, V3 and Final for the interfaces.
 * Reasons given for moving between iterations are my reading of the explorations (what the screens
 * show and what changed next), not results of usability tests; nothing here was tested or measured.
 * Implementation status, scope and permission to publish are still to be confirmed.
 * The explorer is a rebuild of the final screens with fictional data.
 */
import type { CaseMedia, CaseMetaItem } from './types';

const dir = '/work/appose-organization';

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

export const project = {
  title: 'Org navigation',
  subtitle: 'Designing flexible organisational navigation',
  supporting: 'Exploring how companies can build and navigate their organisational structures without being restricted to predefined hierarchies.',
  meta: [
    { label: 'Product', value: 'Appose, workforce platform' },
    { label: 'Context', value: 'In-house, 2025' },
    { label: 'Team', value: 'With Asem H. and the team' },
    { label: 'Country', value: 'Germany' },
  ] satisfies CaseMetaItem[],
  disciplines: ['Product UX', 'UI Design', 'Research', 'Interaction Design'],
  hero: shot('AO-00', 'The final navigation', 'final-overview.webp', 'The final organisation page: a dark sidebar, the organisation’s units in a list, its job roles in a second column, and a selected role with its description, employees and required skills in a third.', [2882, 1954]),
  headline: 'Every company is shaped differently.',
  body: 'Appose is an AI-powered platform for workforce skills and organisational development. Its organisation pages assumed every company was made of divisions, departments and roles.',
};

export const challenge = {
  label: 'The challenge',
  heading: 'A fixed structure, for companies that are not.',
  body: [
    'Some organisations follow a hierarchy of divisions, departments and teams. Others organise people around projects, functions or more distributed models.',
    'The structure is also where everything else attaches: roles, employees, and the workforce information that grows on top of them. It had to be flexible enough to configure, and clear enough to navigate.',
  ],
  goal: 'Today we divide CM into divisions, departments and roles, but this does not represent the way all companies are organized. Considering this limitation, we want to create a new, flexible and intuitive flow that allows companies to create their own way in our software.',
  goalLabel: 'The goal, from the discovery deck',
  questionsLabel: 'Open questions at the start',
  questions: ['How do we see competence management with this structure?', 'Does a company have more than one type of structure?', 'How do we visualise the gaps?', 'Edit mode or visualisation mode?'],
};

/** One analytical block per transition: hypothesis, change, and why the next step followed. */
export type Decision = { explored: string; changed: string; next: string };

export const research = {
  label: 'Researching organisational structures',
  heading: 'Nine models, no single shape.',
  body: [
    'I mapped hierarchical, functional, divisional, matrix, network, squad, circular, project-based and flat structures, and what a division, department, sector or team means in each. This was desk research, documented in the discovery deck; it did not include interviews.',
  ],
  modelsLabel: 'The nine models of the research, redrawn',
  decision: {
    explored: 'Whether one fixed set of levels (division, department, role) could describe the companies Appose works with.',
    changed: 'Each model was mapped against the same four levels, showing where a level is central, optional or absent.',
    next: 'No single set of levels fitted every model, so the structure itself had to become configurable.',
  } satisfies Decision,
};

export const setup = {
  label: 'From guided setup to flexible units',
  heading: 'A wizard, then units you define.',
  body: [
    'My first proposal was a guided configuration: answer a few questions about how the company works, and get a suggested structure to start from.',
  ],
  decisionTree: shot('AO-10', 'Guided configuration', 'decision-tree.webp', 'A decision tree on black: does leadership centralise decisions or give teams autonomy; is the company organised by functions, projects, products or regions; leading to Functional, Project-Based, Hierarchical, Divisional or Matrix.', [2400, 1350], { caption: 'Step one of the guided configuration, from the discovery deck: each answer narrows the suggested model.' }),
  walkthroughLabel: 'The guided setup, page by page',
  walkthrough: { ...shot('AO-11', 'Guided setup, all steps', 'guided-setup.webp', 'The guided configuration from the discovery deck, five pages: three steps of a decision tree (centralised or autonomous leadership; functions, projects, products or regions; workflow between teams; international presence), a table of unit ranges by company size, and the questions asked for each of the nine models.', [1600, 4580]) },
  walkthroughHint: 'Scroll inside to see all five pages of the proposal.',
  sizesLabel: 'Unit ranges by company size, in the proposal',
  sizesNote: 'Working assumptions in my guided-setup proposal (discovery deck, p. 49), used to suggest a starting structure. They are not measured data or industry figures.',
  sizes: [
    ['Divisions', '0–3', '0–6', '5–12'],
    ['Departments', '0–3', '5–8', '8–15'],
    ['Sectors', '0–5', '8–15', '20–50'],
    ['Teams', '0–4', '4–8', '8–15'],
    ['Projects', '3', '10', '20'],
    ['Tribes', '–', '3', '6'],
    ['Chapters', '–', '6', '10'],
    ['Squads', '–', '10', '20'],
    ['Guilds', '–', '4', '8'],
  ],
  decision: {
    explored: 'Reducing the effort of starting from an empty structure, by suggesting one from the company’s answers.',
    changed: 'A short decision tree led to one of the researched models, with typical unit counts by company size.',
    next: 'The guidance was useful, but the categories carried assumptions that would not fit every company. The project moved to nested units that users define themselves, with no predefined hierarchy.',
  } satisfies Decision,
};

export const visualise = {
  label: 'Exploring structure visualisations',
  heading: 'Seeing the whole, at a cost.',
  body: [
    'With units free to nest, the next question was how to show and edit them. Each iteration tried a different balance between seeing the whole organisation and working on one part of it.',
  ],
  v1: {
    title: 'V1 · Editing beside a circular chart',
    decision: {
      explored: 'Whether seeing a unit appear in a chart while editing it would make the structure easier to understand.',
      changed: 'Editable lists of units and roles sat beside a sunburst chart; each unit had a colour, kind, managers and label, and its colour carried into the chart.',
      next: 'The chart made the structure tangible, but its cost grew with the hierarchy. That trade-off became the second defining decision, below.',
    } satisfies Decision,
    media: [
      shot('AO-20', 'V1, structure and chart', 'v1-structure.webp', 'Version 1: a table of units and roles with completion indicators, beside a large circular sunburst chart in soft colours.', [2882, 1782], { caption: 'The list and the chart side by side: the chart takes about half the screen.' }),
      shot('AO-21', 'V1, editing a unit', 'v1-editing.webp', 'Version 1, an empty unit: a call to add a unit or role, and a side panel with the unit’s kind, managers, label and a row of colours.', [2882, 1822], { caption: 'Editing a unit: kind, managers, label and colour, in a panel of its own.' }),
    ],
  },
  v2: {
    title: 'V2 · More information per unit',
    decision: {
      explored: 'Whether richer unit pages would make each part of the organisation more useful on its own.',
      changed: 'Each unit got insights (completion, sub-units, roles, employees), recommendations and the roles needing attention, with the chart reduced to the selected branch.',
      next: 'More information made each unit richer, but did not make it easier to move between units deep in the hierarchy.',
    } satisfies Decision,
    shot: shot('AO-22', 'V2, unit details', 'v2-unit-focus.webp', 'Version 2: a unit page with completion, sub-units, roles and employees, recommendations, and the roles that need attention, beside a partial sunburst of the selected branch.', [2716, 1782], { caption: 'Compared with V1, the chart shrinks to the selected branch, and the unit itself gets numbers, recommendations and the roles that need attention.' }),
    compare: {
      a: { label: 'V1 · Circular visualisation', media: shot('AO-22a', 'V1', 'v1-structure.webp', 'Version 1: the list of units and roles beside a full sunburst chart of the structure.', [2882, 1782]) },
      b: { label: 'V2 · Expanded unit information', media: shot('AO-22', 'V2, unit details', 'v2-unit.webp', 'Version 2: a unit page with completion, sub-units, roles and employees, recommendations, and roles that need attention, beside a partial sunburst chart.', [2882, 1782]) },
    },
  },
  v3: {
    title: 'V2.2 and V3 · Overviews and gaps',
    decision: {
      explored: 'Whether an overview of the top-level units, and a view of skill gaps across the organisation, would answer “where should we look first?”.',
      changed: 'V2.2 showed top-level units as cards with head, employees and completion, beside a chart of the whole organisation. V3 combined a level tree, roles grouped by urgency, and skill completion across the organisation.',
      next: 'Showing every layer and relationship at once competed for attention. The question changed from how to show the whole to how to focus on one part.',
    } satisfies Decision,
    media: [
      shot('AO-23', 'V2.2, overview', 'v22-overview.webp', 'Version 2.2: an organisation overview with cards for operations, sales and marketing, research, finance and IT, each with its head, employees and completion, beside a multicoloured sunburst chart.', [2882, 1990], { caption: 'V2.2: the top level as cards, the whole organisation as a chart.' }),
      shot('AO-25', 'V3, structure and gaps', 'v3-gaps.webp', 'Version 3: a tree of levels on the left, roles grouped as urgent, high attention and all, each with its completion, and a large sunburst chart of skill completion across the organisation.', [2882, 1954], { caption: 'V3: the level tree arrives, beside gaps for the whole organisation.' }),
    ],
  },
};

export const navigation = {
  label: 'Navigating organisational layers',
  heading: 'One level beside the next.',
  body: [
    'My main proposal was layered navigation. Instead of expanding a large chart, or moving between separate pages, selecting an item reveals its next level beside the previous one: from a unit to its roles, then to the people in a role.',
  ],
  principles: [
    { title: 'Preserve context', text: 'The path stays visible as you move deeper.' },
    { title: 'Disclose progressively', text: 'Each level appears when it is needed, not all at once.' },
    { title: 'Move quickly', text: 'Related levels stay one click away, for browsing and editing.' },
    { title: 'Adapt to small screens', text: 'The same layers can become one column at a time, with a way back.' },
  ],
  compare: {
    a: { label: 'Earlier approach · Overview first', media: shot('AO-26', 'V2.2 overview', 'v22-overview.webp', 'Version 2.2: the organisation overview with a large chart.', [2882, 1990]) },
    b: { label: 'Final approach · Context first', media: shot('AO-27', 'Final', 'final-overview.webp', 'The final page: units, roles and the selected role in three columns, with no chart.', [2882, 1954]) },
  },
  note: 'These are the intended benefits of the design; they were not measured in usability tests.',
  tryLabel: 'Explore the final design',
  hint: 'Select a unit, then open a role to explore the navigation.',
  tryText: 'A rebuild of the final screens with fictional data. The note below the product explains the decision behind what you just did.',
};

/**
 * The contextual notes of the explorer: one per meaningful state, shown one at a time.
 * Editorial explanations of the design intent, not measured results.
 */
export const annotations = {
  overview: { title: 'Starting from the whole organisation', text: 'The overview lists every role in the company, so you can start anywhere, then narrow down by unit.', column: 1 },
  unit: { title: 'Preserving the navigation path', text: 'The unit’s roles open beside it instead of replacing the view, so the structure you came through stays visible.', column: 2 },
  sibling: { title: 'Changing context without starting over', text: 'Neighbouring units stay one click away, so you can compare parts of the organisation without returning to the top.', column: 1 },
  role: { title: 'Revealing information progressively', text: 'The role opens inside its unit’s context: deeper detail appears only for what you chose, not for the whole hierarchy.', column: 3 },
  people: { title: 'Connecting people to the structure', text: 'Employees are listed within their role and unit, so the relationship between structure and people stays visible.', column: 3 },
  assign: { title: 'Acting where you are', text: 'Assigning someone happens in place, with the best matches first, without leaving the role or losing the path.', column: 3 },
  skills: { title: 'Same place, another lens', text: 'Required skills sit beside employees in the same panel: two views of one role, not two pages.', column: 3 },
  search: { title: 'A shortcut that keeps the path', text: 'Search covers units, roles and employees, and each result shows its path, so jumping in still tells you where you are.', column: 2 },
} as const;

export type AnnotationKey = keyof typeof annotations;

export const implementation = {
  label: 'Designing for implementation',
  heading: 'Keep the core, leave the rest for later.',
  body: [
    'The design went through several rounds of review with the team. The final screens keep the core of the explorations and leave several ideas out of the first scope, as a deliberate simplification.',
  ],
  columns: [
    { title: 'Explored', items: ['Guided setup by questionnaire', 'A sunburst chart of the whole structure', 'Unit properties: kind, managers, label, colour', 'Insights and recommendations per unit', 'Roles grouped by urgency'] },
    { title: 'Kept in the final design', items: ['Nested units, defined by the company', 'Layered navigation: unit, role, people', 'Roles based on templates', 'Assigning employees by best match', 'Search across units, roles and employees'] },
    { title: 'Not in the final screens', items: ['The chart as the main way to navigate', 'The guided setup', 'Per-unit insights and urgency groups'] },
  ],
  columnsNote: 'The last column lists what does not appear in the final screens. Whether each item was dropped or postponed, and why, is still to be confirmed.',
  screens: [
    shot('AO-30', 'Assigning an employee', 'final-assign-focus.webp', 'The final role panel with an assign-employee search open, listing the best matches with their completion.', [2085, 1500], { caption: 'Assigning in place: notice the role, its unit and the job roles stay visible while you choose from the best matches.' }),
    shot('AO-31', 'Search', 'final-search-focus.webp', 'Search for “Q” in the final design: the Roles tab, with five roles such as Quality Assurance and Query Manager, each followed by its path through the units.', [2730, 1000], { caption: 'Search: every result carries its path through the units, so jumping in still tells you where you are.' }),
  ],
};

export const outcome = {
  label: 'Outcome and limitations',
  heading: 'What it established, and what it did not.',
  blocks: [
    { title: 'What the design established', text: 'Units each company defines and nests as it needs, explored one level at a time: a foundation for attaching roles and people to the right part of a company.' },
    { title: 'What remained a trade-off', text: 'There is no single picture of the whole organisation, and a mainly hierarchical model cannot fully show matrix or network relationships, where a team answers to more than one unit.' },
    { title: 'What can be claimed', text: 'This case describes the design. What shipped, when, and with what results is not confirmed, so none of it is claimed here.' },
  ],
  attribution: 'The layered navigation was my proposal; the overall solution was shaped with Asem H. and the team over several rounds of review.',
  lesson: 'In a structure that can grow without limit, the most useful thing an interface can show is not the whole organisation, but where you are in it.',
};

/**
 * The two decisions that shaped the project, each a side-by-side of real screens with the
 * strengths and limits of both sides. Fair to both: the earlier option was not a mistake.
 */
export type Side = { label: string; tag: string; media: Shot; caption: string; strengths: string[]; limits: string[] };
export type TurningPoint = { id: string; number: string; title: string; question: string; a: Side; b: Side; verdict: string; note?: string };

export const turningPoints: TurningPoint[] = [
  {
    id: 'decision-setup',
    number: 'Decision 1',
    title: 'Guided setup or flexible nested units',
    question: 'How should a company start building its structure in Appose?',
    a: {
      label: 'Guided setup',
      tag: 'Explored first',
      media: shot('AO-T1a', 'Guided setup', 'decision-tree.webp', 'The guided configuration: a decision tree of questions leading to a suggested organisational model.', [2400, 1350]),
      caption: 'Answers lead to a suggested model, with typical unit counts.',
      strengths: ['No blank page: a structure to start from.', 'Builds on the research into nine models.', 'Guides people who have never mapped their organisation.'],
      limits: ['Every answer narrows the company into a predefined category.', 'Fixed levels (division, department, sector, team) do not fit every model.', 'Mixed or unusual structures fall between the paths.'],
    },
    b: {
      label: 'Flexible nested units',
      tag: 'Chosen',
      media: shot('AO-T1b', 'Nested units', 'v1-nesting.webp', 'An empty unit in the interface: “Units can contain other units or roles, allowing infinite nesting and flexible organization”, with Add Unit and Add Role buttons, beside the unit’s properties.', [2702, 1782]),
      caption: 'From the interface itself: “Units can contain other units or roles, allowing infinite nesting and flexible organization.”',
      strengths: ['Any shape: units inside units, as deep as needed.', 'No assumptions about what a company should be.', 'One simple rule to learn: a unit holds units or roles.'],
      limits: ['Starts empty, so more work at the beginning.', 'Depth grows, and navigating it becomes the next problem.'],
    },
    verdict: 'We chose flexibility over guidance, and accepted the empty start. That moved the hard problem from configuring the structure to navigating it.',
  },
  {
    id: 'decision-navigation',
    number: 'Decision 2',
    title: 'Circular visualisation or layered navigation',
    question: 'How should people move through a structure that can grow without limit?',
    a: {
      label: 'Circular visualisation',
      tag: 'V1, explored',
      media: shot('AO-T2a', 'Circular visualisation', 'v1-structure.webp', 'Version 1: the list of units and roles beside a large sunburst chart of the structure.', [2882, 1782]),
      caption: 'The structure as a picture: the list and a sunburst share the screen.',
      strengths: ['Shows the whole organisation at a glance.', 'A unit’s colour appears in the chart as you edit it.', 'Proportions between units are visible.'],
      limits: ['The chart takes about half the screen.', 'Deeper levels become thin slices, hard to read and to click.', 'Details sit in other tabs, away from the structure.'],
    },
    b: {
      label: 'Layered navigation',
      tag: 'Final, my proposal',
      media: shot('AO-T2b', 'Layered navigation', 'final-overview.webp', 'The final page: units, job roles and the selected role in three columns, each opening beside the previous one.', [2882, 1954]),
      caption: 'The structure as a path: each choice opens the next level beside it.',
      strengths: ['The path stays visible: units, then roles, then people.', 'Only what you chose is expanded.', 'Neighbouring units and roles stay one click away.', 'Collapses naturally to one column on small screens.'],
      limits: ['No single picture of the whole organisation.', 'Still hierarchical: several reporting lines are not shown.'],
    },
    verdict: 'Not a visual redesign but a change of strategy: from displaying the structure to helping people navigate it and work within it.',
    note: 'Strengths and limits are design reasoning, not usability-test results.',
  },
];

export const turningIndex = {
  label: 'Two decisions shaped this project',
};

export const credits = {
  label: 'Credits',
  statement: 'In-house at Appose. I researched organisational structures, explored the guided setup, took part in the UX/UI iterations and proposed the layered navigation, in collaboration with Asem H. and the wider team.',
  items: [
    { label: 'Company', value: 'Appose' },
    { label: 'Year', value: '2025' },
    { label: 'My role', value: 'Research, UX/UI' },
    { label: 'With', value: 'Asem H., the team' },
  ] satisfies CaseMetaItem[],
  link: { label: 'Asem H. on LinkedIn', href: 'https://www.linkedin.com/in/asem-h-25228a1bb/' },
  next: { label: 'Back to all work', href: '/work' },
};
