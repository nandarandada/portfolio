/** Home page content. Edit copy here; the section components only handle layout. */
import type { MediaAsset } from '../components/primitives/Media';

export const homeHero = {
  headline: 'Thoughtful design for everyday experiences.',
  statement: [
    // *…* marks phrases set in the serif, uppercase (see EditorialHero).
    // The original Figma statement. "PROPOSE" in the design was read as "purpose".
    'Creating identities and digital products with *purpose* for *people*, who believe details make the difference.',
  ],
};

export const homeManifesto = {
  /** The first paragraph opens with the serif drop cap, as in the Figma manifesto column. */
  // **…** marks words set in bold.
  body: [
    'Great design lives in the details. Small decisions, thoughtful interactions, and carefully crafted systems can transform everyday experiences.',
    'Frosa focuses on creating identities and digital products that are simple, intuitive, and meaningful. By anticipating needs and paying attention to what often goes unnoticed, we design experiences that feel natural, useful, and quietly delightful.',
    'Our approach brings together visual design, product strategy, and craft. In a world where almost anything can be created faster, knowing **what to create and how to make it matter** becomes even more important.',
  ],
  /** The "Identity & Product · Frosa" seal (decorative: the section is already named). */
  seal: { type: 'image', src: '/brand/seal.png', alt: '', aspectRatio: '1 / 1', objectFit: 'contain' } satisfies MediaAsset,
};

export const expertise = [
  'Product Design & UX',
  'Research & Product Strategy',
  'Brand Identity & Visual Design',
  'Prototyping & AI-\u2060Assisted Building',
];

export const selectedWork = {
  heading: 'Selected Work',
  link: { label: 'Explore all work', href: '/work' },
};

export const capricho = {
  statements: ['I design with “*capricho*”.', 'A Brazilian sense of care, intention and dedication to every detail.'],
};

export const practiceOverview = {
  heading: 'From thinking to making.',
  body: 'Some ideas are clear on paper. Others only make sense once they’re built, tested and refined in the real product, together with the people who will ship it.',
  /** How the work moves, in Fernanda's words (2026-11-30). */
  bodyMore:
    'Every project starts with a broad discovery: investigating the problem and breaking it into smaller parts. Real users test the work early and give concrete feedback. With AI, I vibe code the final front end for the developers to review, kept to the design system by documentation I write. After release, I review what happened and adjust.',
  /** The same cycle as a small diagram: six steps, the last loops back to building. */
  process: {
    label: 'How a project moves',
    steps: [
      { title: 'Discover', text: 'Investigate the problem' },
      { title: 'Break it down', text: 'Into smaller parts' },
      { title: 'Build with AI', text: 'Final front end, vibe coded' },
      { title: 'Test with real users', text: 'Concrete feedback' },
      { title: 'Release', text: 'After the developers’ review' },
      { title: 'Review & adjust', text: 'Then build again' },
    ],
    loop: 'Back to building',
  },
  media: { type: 'image', aspectRatio: '672 / 427', placeholder: 'Practice image' } satisfies MediaAsset,
  /**
   * The image slot as a documentary mosaic (2026-11-30): the For All Hands talk large on the
   * left; the PUSH conference selfie, the PUSH badge and a hand sketch on the right, in their own
   * colours. `focus` is the part of each photo kept in its crop.
   */
  mosaic: [
    { src: '/about/presenting.webp', alt: 'Fernanda Rosa presenting beside a projected slide that reads “For All Hands”.', focus: '62% 45%' },
    { src: '/home/practice-push-selfie.webp', alt: 'Fernanda Rosa smiling outside the Kongresshalle at the PUSH conference, its banners behind her.', focus: '70% 62%' },
    { src: '/home/practice-push-badge.webp', alt: 'A PUSH 2026 attendee badge: Fernanda Aranda Rosa, Product Designer UI/UX, Appose.', focus: '50% 40%' },
    { src: '/home/practice-sketch.webp', alt: 'A hand-drawn sketch on paper, mapping a product’s core, its solution and the channels to customers.', focus: '50% 45%' },
  ],
};

export const previousCollaborations = {
  heading: 'Previous Collaborations',
};
