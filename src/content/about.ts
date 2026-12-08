/**
 * About page content, organised as two chapters: "About me" and "About my work".
 * Edit copy here; the section components only handle layout.
 * Facts come only from the brief and earlier verified copy. Items marked CONFIRM need
 * Fernanda's confirmation before launch.
 */
import type { MediaAsset } from '../components/primitives/Media';

// "AI-⁠assisted", "hands-⁠on": the word joiner (U+2060) keeps each compound on one line;
// it is invisible and needs no glyph.

export const aboutHero = {
  headline: 'When everyone can make, knowing what to make matters more.',
};

export const aboutTabs = {
  label: 'About',
  tabs: [
    { id: 'me', label: 'About me' },
    { id: 'work', label: 'About my work' },
  ],
} as const;

export type AboutTabId = (typeof aboutTabs.tabs)[number]['id'];

/* ── Chapter 1 · About me ────────────────────────────────────────────── */

export const aboutIntroduction = {
  /**
   * Full-width portrait (Figma Frame 521, 1278 × 565): trying the Mount Fuji photo in autumn.
   * The earlier Eiffel Tower portrait is kept at /about/portrait.webp with the alt
   * 'Fernanda Rosa in a white beret, round glasses and a fleece coat, smiling under the lit Eiffel Tower at night.'
   */
  portrait: {
    type: 'image',
    src: '/about/portrait-fuji-2048.webp', // a lighter copy (491 KB) of portrait-fuji.webp (1.1 MB), same look at display size
    alt: 'Fernanda Rosa in round glasses and a red puffer jacket under orange autumn leaves, Mount Fuji behind her.',
    // The whole photo is served; the taller band frames Fuji's peak down to the waist.
    aspectRatio: '1280 / 800',
    objectPosition: '50% 48%',
    placeholder: 'Portrait — Fernanda Rosa',
  } satisfies MediaAsset,
  /** Second portrait, below the introduction, in the photo's own 3 : 4 format: the Louvre pyramid at night. */
  portraitSecond: {
    type: 'image',
    src: '/about/portrait-louvre.webp',
    alt: 'Fernanda Rosa in a grey beret, round glasses and a fleece coat, smiling in front of the lit Louvre pyramid at night.',
    aspectRatio: '1500 / 2000',
    placeholder: 'Portrait — Fernanda Rosa at the Louvre',
  } satisfies MediaAsset,
  metadata: ['Bachelor of Visual Design with Marketing Focus, ESPM', 'Based in Heidelberg, Germany.', 'Originally from Brazil.'],
  // Fernanda's wording, built on the original Figma About opening. **…** marks bold.
  body: [
    'Frosa is the independent practice of designer Fernanda Rosa, focused on **identity systems**, **digital products**, **user experience strategy** and the details that shape everyday experiences.',
    'I’m a designer with **more than 12 years of experience** across branding, ecommerce, SaaS products, hospitality and pet care. My foundation is visual: **typography, composition and detail**. I work at the intersection of visual design, product thinking and business strategy, with the same goal:',
  ],
  /** The goal the second paragraph leads into, set as the serif statement below it. */
  goal: 'Creating work that feels thoughtful, useful, and carefully crafted with purpose.',
};

export const fromPhotoshop = {
  headline: 'From Photoshop to product strategy.',
  body: [
    'Over 12 years in design, from visual identities and digital experiences to UX research and product strategy.',
    'I started in Photoshop. Today AI is my main tool for documenting, designing, building and testing every solution.',
    'The tools have changed. My care for the people who use what I design hasn’t.',
  ],
  /** Presenting at an all-hands, kept in the photo's own portrait format. */
  media: {
    type: 'image',
    src: '/about/presenting.webp',
    alt: 'Fernanda Rosa presenting beside a projected slide that reads “For All Hands”, a laptop with an Appose sticker in front of her.',
    aspectRatio: '1051 / 1496',
    placeholder: 'Image — presenting at an all-hands',
  } satisfies MediaAsset,
};

export const experienceWorldMap = {
  /** Accessible name of the section (no visible heading). */
  label: 'Projects in multiple countries',
  /** Describes the highlighted regions for screen readers. */
  mapLabel: 'World map highlighting the countries of the projects: the United States (including Alaska), Brazil, Norway (including Svalbard), Spain, Germany and India',
};

export type Milestone = {
  year: string;
  title: string;
  text: string;
  /** Organisation or context, as written in the original Figma timeline. */
  org?: string;
};

export type CareerStage = {
  title: string;
  /**
   * Milestones from the original Figma About timeline (126:1213), plus 2026 from the later
   * brief. CONFIRM: dates differ from the phase-1 brief (2012 vs 2014 start, 2021 vs 2022,
   * 2022 vs 2023), and the grouping into stages is an editorial choice.
   */
  milestones: Milestone[];
};

export const careerTimeline = {
  label: 'Career timeline',
  heading: 'How my work grew.',
  intro: 'Each stage added a new layer to the one before. Visual craft runs through all of them.',
  craftThread: 'Visual craft, throughout',
  stages: [
    {
      title: 'Graphic design foundations',
      milestones: [
        { year: '2012', title: 'Starting a career in design', text: 'Brand identities, printed materials and marketing assets. A strong foundation in visual communication.', org: '3 Comunicação' },
        { year: '2014', title: 'Bachelor of Visual Design', text: 'With a focus on marketing.', org: 'ESPM' },
      ],
    },
    {
      title: 'Brand identity and visual systems',
      milestones: [
        { year: '2015', title: 'Building strong brand foundations', text: 'How brands communicate through consistency, typography and carefully built visual systems.' },
      ],
    },
    {
      title: 'Digital products and user experience',
      milestones: [
        { year: '2016', title: 'From identity to digital', text: 'Translating visual identities into digital experiences through interface design and user flows.', org: '3G Comunicação' },
        { year: '2017', title: 'Designing for complexity', text: 'My first large-scale UX project: complex information made clear, in a fast-moving startup.', org: '4all, Grupo Four' },
        { year: '2019', title: 'Leading For All Hands', text: 'One of the leaders of For All Hands, an initiative of talks and team-building events for the teams and companies at Hub 4all.', org: 'Hub 4all' },
        { year: '2019–2021', title: 'Modernizing established products', text: 'A mature hospitality platform, balancing familiar experiences with a modern, evolving product.', org: 'Pmweb, Letsbook, CRM' },
      ],
    },
    {
      title: 'Research, strategy and product decisions',
      milestones: [
        { year: '2021–2024', title: 'Designing at scale', text: 'Multicultural teams and data-informed products, improved through rapid feedback and customer insight.', org: 'GreatPetCare (Covetrus)' },
        { year: '2022', title: 'Designing across the pet industry', text: 'Short-term product and brand initiatives for pet-focused companies.', org: 'Guaw, Pawprint Oxygen, Angel Paw' },
        { year: '2024', title: 'Leading in a startup environment', text: 'A German startup where ownership, collaboration and rapid iteration were essential.', org: 'Appose' },
      ],
    },
    {
      title: 'Cross-functional collaboration and AI-\u2060assisted building',
      milestones: [
        { year: '2026', title: 'Designing closer to the product', text: 'Working in product codebases with engineers: vibe coding the final front end with AI for developers to review, guided by design-system documentation.' },
      ],
    },
  ] as CareerStage[],
};

/** The languages I work in (Figma About, 348:30–348:37); shown as the first FAQ answer. */
export const languages = {
  items: [
    { language: 'Portuguese', level: 'Native' },
    { language: 'English', level: 'C1' },
    { language: 'German', level: 'A2' },
    { language: 'Spanish', level: 'A2' },
  ],
};

export type FaqItem = { question: string; answer: string; link?: { label: string; href: string }; image?: { src: string; alt: string; width: number; height: number } };

/**
 * FAQ at the end of About me, replacing the languages block. Every answer restates something the
 * site already says (contact page, About my work, the timeline, the industries band), apart from
 * the free-time answer, which is in Fernanda’s own words.
 */
export const faq = {
  label: 'FAQ',
  heading: 'Questions people often ask.',
  items: [
    {
      question: 'Which languages do you speak?',
      answer: `${languages.items.map((l) => `${l.language} (${l.level === 'Native' ? 'native' : l.level})`).join(', ').replace(/, ([^,]*)$/, ' and $1')}.`,
    },
    {
      // where I can work: confirmed by Fernanda 2026-11-27, merged into this answer 2026-11-28
      question: 'Where are you based?',
      answer: 'In Heidelberg, Germany. I’m originally from Brazil. I’m open to remote work from anywhere in Europe, or in person in Heidelberg or Valencia, Spain.',
    },
    {
      question: 'What kind of work are you open to?',
      answer: 'Independent projects, design collaborations, product team opportunities and professional conversations.',
      link: { label: 'Get in touch', href: '/contact' },
    },
    {
      question: 'Which industries have you worked in?',
      answer: 'HR technology, AI, hospitality, e-commerce, pet healthcare, media and publishing, gaming and esports, and sustainability.',
    },
    {
      // leading projects confirmed by Fernanda, 2026-11-27; the rest is what the case studies and
      // About my work already describe
      question: 'What are your main responsibilities?',
      answer: 'I lead projects and design initiatives, aligning priorities and helping teams move from decisions to action. Along the way: research with users and data, competitive analysis, product direction, information architecture, UX/UI design, design systems, brand identity, prototyping, front-end building, testing, including A/B tests, and refining the work from the overall direction to the smallest details. I work alongside product managers, engineers, stakeholders and other designers.',
    },
    {
      question: 'How do you start a brand identity project?',
      answer: 'With the client’s own ideas: a questionnaire after the brief, then research into competitors and references, then two or three distinct directions to compare before one is refined into the identity.',
    },
    {
      question: 'Which tools do you use?',
      answer: 'Figma for design systems and collaborative design. AI-assisted tools for exploration and for vibe coding the final front end, which developers then review, guided by design-system documentation I write so the quality holds. My visual foundation started in Photoshop and Sketch.',
    },
    {
      // free time: Fernanda's own words, 2026-12-08
      question: 'What do you do outside work?',
      answer: 'I love ice hockey, swimming and rowing, and in my free time I dance and paint. At home, I share life with my husband and our two cats, Alpargata and Lina.',
      image: { src: '/about/faq-ice-hockey.webp', alt: 'Fernanda Rosa at an ice hockey game, in a white team jersey, holding popcorn and a coffee beside the rink.', width: 768, height: 1024 },
    },
    {
      question: 'How can I get in touch?',
      answer: 'By email at f.rosa.design@gmail.com, or on LinkedIn and Instagram.',
      link: { label: 'Contact page', href: '/contact' },
    },
  ] satisfies FaqItem[],
};

/** The industries band after the timeline (Figma About, Frame 530 / 348:4214). */
export const industries = {
  label: 'Industries I have worked in',
  items: ['HR Technology', 'AI', 'Hospitality', 'E-commerce', 'Pet Healthcare', 'Media & Publishing', 'Gaming & Esports', 'Sustainability'],
};

export const practiceEvolution = {
  evolution: ['Visual Design', 'Brand', 'Digital', 'Experience', 'Product', 'Strategy', 'Build'],
};

export const nextChapter = {
  eyebrow: 'Next — About my work',
  headline: 'How I approach the work.',
  body: 'Research, decisions, collaboration, and the craft behind the details.',
  action: 'Explore my process',
};

/** End of chapter 2: the way back to chapter 1, in the same form as `nextChapter`. */
export const previousChapter = {
  eyebrow: 'Previous — About me',
  headline: 'The person behind Frosa.',
  body: 'A little about my background, experience, and the perspective I bring to design.',
  action: 'Explore About me',
};

/* ── Chapter 2 · About my work ──────────────────────────────────────── */

export type ToolEra = {
  /** The tool that defined the period. */
  tool: string;
  /** What the practice grew to include in that period. */
  text: string;
};

export const toolsTimeline = {
  headline: 'The tools change.\nThe thinking evolves.',
  intro:
    'I started in Photoshop, learning composition and typography pixel by pixel. Every tool since then has changed how I work, and each one widened what the work could include. The visual foundation stayed.',
  label: 'From Photoshop to AI-\u2060assisted tools',
  /** Runs alongside every era: no tool replaced it. */
  foundation: 'Visual foundation, throughout',
  // No dates: the order is verified, exact years are not.
  eras: [
    { tool: 'Photoshop', text: 'Visual foundations: typography, composition, identity and detail.' },
    { tool: 'Sketch', text: 'From individual layouts to websites, interfaces and user flows.' },
    { tool: 'Figma', text: 'Design systems, product teams and collaborative design.' },
    { tool: 'AI-\u2060assisted tools', text: 'Faster exploration, prototyping and working directly in product codebases.' },
  ] satisfies ToolEra[],
};

/**
 * What Fernanda specialises in, closing the red Capricho section (copy from Fernanda, 2026-11-30):
 * each with a short line and its own drawn study; project leadership added 2026-11-30.
 */
export type ExpertiseStudy = 'strategy' | 'leadership' | 'research' | 'systems' | 'experience' | 'visual' | 'prototyping';

export const expertise = {
  heading: 'Areas of\nexpertise.',
  items: [
    { number: '01', title: 'Product strategy', text: 'Turning opportunities into informed product decisions.', study: 'strategy' },
    // leading projects confirmed by Fernanda (2026-11-27); the line restates the About FAQ answer
    { number: '02', title: 'Project leadership', text: 'Leading projects and design initiatives, aligning priorities and moving teams to action.', study: 'leadership' },
    { number: '03', title: 'Research & discovery', text: 'Finding meaningful patterns in people, markets and problems.', study: 'research' },
    { number: '04', title: 'Complex systems', text: 'Making complex structures and workflows easier to navigate.', study: 'systems' },
    { number: '05', title: 'Experience design', text: 'Creating clear journeys and purposeful interactions.', study: 'experience' },
    { number: '06', title: 'Visual design', text: 'Building distinctive identities and coherent visual systems.', study: 'visual' },
    { number: '07', title: 'AI-assisted front end', text: 'Building the final front end with AI for developers to review, guided by design-system documentation I write.', study: 'prototyping' },
  ] satisfies { number: string; title: string; text: string; study: ExpertiseStudy }[],
};

/** Images on About my work: the process band, from the whiteboard to the next plan. */
export const workImages = {
  /** After "How I approach a project": the process in practice, from the whiteboard to the shipped
      screen (Appose, organisation and staffing). */
  process: [
    { src: '/about/work/process-whiteboard.webp', alt: 'A whiteboard from a workshop at Appose: staffing a project by skills, price and availability, and the steps to create a project.', caption: 'Workshop', ratio: '708 / 414' },
    { src: '/about/work/process-sketch-paper.webp', alt: 'A paper sketch of the product: the core, its integrations and market data, fanning out into columns for skills, cost and the skill gap analysis.', caption: 'Sketch', ratio: '1024 / 768' },
    { src: '/about/work/process-planning-figma.webp', alt: 'Planning in Figma: the skill match dashboard laid out with its cards, tables and charts, beside a second version of the page.', caption: 'Planning', ratio: '1670 / 1102' },
    { src: '/about/work/process-build-screens.webp', alt: 'Design and development side by side: an AI coding session, the dashboard widgets it builds running in Storybook, the Appose app with a scenario timeline, and the Figma file behind them.', caption: 'Design & development', ratio: '1846 / 637' },
    { src: '/work/appose-organization/final-overview.webp', alt: 'The shipped Appose organisation page: units, job roles and a selected role in three columns.', caption: 'Shipped', ratio: '2882 / 1954' },
    { src: '/about/work/process-feedback-replan.webp', alt: 'After release: the Org Improvements project, completed, with the update to the team and the next project it unblocks, ready to plan.', caption: 'Feedback & replan', ratio: '2000 / 1118' },
  ],
};

export type ProcessStage = { number: string; title: string; text: string };

export type ProcessTrack = { id: 'product' | 'brand'; label: string; intro: string; stages: ProcessStage[] };

/**
 * How I approach a project, for product and for brand work: one set of four stages per track,
 * switched by the reader to compare them. Brand follows "For brand identities, I start by
 * listening" (the note it replaces); the AI step is as confirmed by Fernanda, 2026-11-30: no AI
 * prototypes — the final front end is vibe coded for the developers to review, kept to the
 * design system by documentation she writes.
 */
export const process = {
  heading: 'How I approach\na project.',
  switchLabel: 'Show the process for',
  tracks: [
    {
      id: 'product',
      label: 'Product',
      intro: 'Four stages, rarely in a straight line. I move back and forth as the problem asks.',
      stages: [
        { number: '01', title: 'Understand', text: 'Talking to people and reading the evidence to find what really needs solving.' },
        { number: '02', title: 'Define & lead', text: 'Turning insights into direction: I lead initiatives, align priorities and move teams to action.' },
        {
          number: '03',
          title: 'Design & build',
          text: 'Flows, interfaces and interactions with care and character. With AI-assisted coding, I build the final front end for developers to review.',
        },
        { number: '04', title: 'Review & improve', text: 'Feedback, then refinement, from the overall direction to the smallest detail.' },
      ],
    },
    {
      id: 'brand',
      label: 'Brand',
      intro: 'For brand identities, I start by listening, and we decide together.',
      stages: [
        { number: '01', title: 'Listen', text: 'A questionnaire after the brief: the business, the expectations, the ideas and references the client already has.' },
        { number: '02', title: 'Research', text: 'Competitors and kindred brands, grouped by logo, type, colour, symbol and illustration: a shared vocabulary.' },
        { number: '03', title: 'Explore', text: 'Two or three distinct directions, compared before investing in one.' },
        { number: '04', title: 'Refine', text: 'The chosen direction becomes the identity: logo and variations, and type, colour, guidelines or a website as needed.' },
      ],
    },
  ] satisfies ProcessTrack[],
};

/**
 * Craft makes the difference, as a dictionary entry for the Brazilian word (copy direction from
 * Fernanda, 2026-11-30).
 */
export const craft = {
  eyebrow: 'Craft makes the difference',
  word: 'Capricho.',
  grammar: 'Brazilian Portuguese · noun',
  definition: 'The care we put into making something well.',
  closing: 'From the first decision to the smallest interaction, I believe the details deserve attention.',
};

export const collaboration = {
  headline: 'Better work\nhappens together.',
  body: ['I bring people into the process early, share unfinished work and make decisions together.'],
  /** the three perspectives of the diagram (complementary, not exclusive ownership) */
  circles: [
    { role: 'Design', brings: 'User needs' },
    { role: 'Product', brings: 'Business goals' },
    { role: 'Engineering', brings: 'Technical feasibility' },
  ],
  centre: 'Shared responsibility',
};
/** About my work: how I approach brand identity projects (a short note after the process). */
export const brandingApproach = {
  headline: 'For brand identities, I start by listening.',
  body: [
    'A brand project begins with the client’s own ideas. After the brief, I send a questionnaire about the business, what they expect, the ideas they already have and the references they like.',
    'Then I research widely — direct and indirect competitors, and companies whose look is close to what the client described — and group the references by topic: logos, type, colour, symbols, illustration. The groups become a shared vocabulary. The client can point at what feels right, and we decide together.',
    'From there I explore a few distinct directions, usually two or three, each with its idea, references and first variations, so we can compare before investing in one. The chosen direction is refined into the identity: the logo and its variations, and, depending on the project, type, colour, illustration, guidelines or a website.',
  ],
};
