import type { Collaboration } from '../components/compositions/CollaborationsGrid';

/**
 * Previous collaborations: every client and employer from the case studies, newest first
 * (2026-11-30). Each line restates the case study's own summary; nothing new is claimed.
 * Logos: vector files supplied by Fernanda (2026-11-30) for Guaw, Arctic Arena, Content Vida and
 * Rån, a transparent PNG for Pawprint Oxygen, the project SVGs for Covetrus GreatPetCare and The
 * Lanners, and Appose cropped from its logo file; all in public/brand/clients/ except the two
 * project SVGs. Pmweb has no logo file, so its name is set in type until one is supplied.
 * On Home each is a card that fills with the brand colour of its case study on hover (Pmweb takes
 * Letsbook's teal) and opens its case study (Appose its brand case, Covetrus its account case,
 * Pmweb Letsbook); `mark` files are transparent copies of logos that carry their own background.
 */
export const collaborations: Collaboration[] = [
  {
    name: 'Appose',
    project: 'appose',
    mark: '/brand/clients/appose-mark.png',
    brand: '#625DF5',
    onBrand: 'white',
    logo: { type: 'image', src: '/brand/clients/appose.webp', aspectRatio: '2193 / 615', alt: 'Appose' },
    text: 'An in-house brand evolution, and a flexible, layered way to build and explore organisational structures in its workforce platform.',
  },
  {
    name: 'Covetrus GreatPetCare',
    project: 'great-pet-care',
    brand: '#004D3D',
    onBrand: 'white',
    logo: { type: 'image', src: '/work/great-pet-living/covetrus-great-pet-care.svg', aspectRatio: '175 / 44', alt: 'Covetrus GreatPetCare' },
    text: 'Pet-care tools made simple again, on the web and in the app, and a playful identity for Great Pet Living, its entertainment site. Designed at Oowlish.',
  },
  {
    name: 'Guaw',
    project: 'guaw',
    brand: '#FDC848',
    onBrand: 'ink',
    logo: { type: 'image', src: '/brand/clients/guaw.svg', aspectRatio: '516 / 147', alt: 'Guaw' },
    text: 'Clearer purchase decisions for an online pet store, designed as a freelancer through Oowlish.',
  },
  {
    name: 'Content Vida',
    project: 'content-vida',
    brand: '#032E77',
    onBrand: 'white',
    logo: { type: 'image', src: '/brand/clients/content-vida.svg', aspectRatio: '547 / 133', alt: 'Content Vida, Ayswarrya' },
    text: 'A portrait-based identity for the personal brand of an independent B2B content writer.',
  },
  {
    name: 'Pawprint Oxygen',
    project: 'pawprint-oxygen',
    mark: '/brand/clients/pawprint-oxygen-mark.png',
    brand: '#0D86E2',
    onBrand: 'white',
    logo: { type: 'image', src: '/brand/clients/pawprint-oxygen.png', aspectRatio: '379 / 116', alt: 'Pawprint Oxygen' },
    text: 'A clearer shopping experience for pet owners and veterinarians, designed at Oowlish.',
  },
  {
    name: 'Rån',
    project: 'ran',
    brand: '#388A98',
    onBrand: 'white',
    logo: { type: 'image', src: '/brand/clients/ran.svg', aspectRatio: '408 / 196', alt: 'Rån' },
    text: 'A hand-drawn identity and a website for a company of Arctic seaweed, sea salts, food and research.',
  },
  {
    name: 'Arctic Arena',
    project: 'arctic-arena',
    mark: '/brand/clients/arctic-arena-mark.svg',
    brand: '#6420A8',
    onBrand: 'white',
    logo: { type: 'image', src: '/brand/clients/arctic-arena.svg', aspectRatio: '211 / 196', alt: 'Arctic Arena' },
    text: 'Brand identity and website for a new gaming event in Svalbard, Norway.',
  },
  {
    name: 'The Lanners',
    project: 'the-lanners',
    brand: '#D96989',
    onBrand: 'ink',
    logo: { type: 'image', src: '/work/the-lanners/the-lanners-logo.svg', aspectRatio: '135 / 44', alt: 'The Lanners' },
    text: 'The first website of a European knitting brand: a landing page, then an e-commerce proposal, at Oowlish.',
  },
  {
    name: 'Pmweb',
    project: 'lets-book',
    brand: '#3BB5CB',
    onBrand: 'ink',
    logo: { type: 'image', aspectRatio: '3 / 1', alt: 'Pmweb' },
    wordmark: 'Pmweb',
    text: 'The continuous evolution of Letsbook, a B2B2C hotel booking engine: research, competitive analysis, A/B tests and complex booking rules.',
  },
];
