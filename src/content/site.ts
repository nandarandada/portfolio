/** Site-wide content: navigation and footer. Edit text here, not in the components. */

export type NavItem = { label: string; href: string };

export const navigation: NavItem[] = [
  { label: 'work', href: '/work' },
  { label: 'about', href: '/about' },
  { label: 'contact', href: '/contact' },
];

export type FooterLink = {
  label: string;
  /** Leave undefined until the real URL is known; the label then renders as plain text. */
  href?: string;
};

export const footer = {
  // the current year, so the footer never goes out of date
  signature: `Frosa ${new Date().getFullYear()}`,
  links: [
    // the email is shown as plain text, not a link
    { label: 'f.rosa.design@gmail.com', href: undefined },
    { label: 'Instagram', href: 'https://www.instagram.com/frosa.design/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arandadarosa/' },
  ] satisfies FooterLink[],
  /** the imprint and privacy policy (src/content/legal.ts) */
  legal: [
    { label: 'Imprint', href: '/imprint' },
    { label: 'Privacy', href: '/privacy' },
  ] satisfies FooterLink[],
  description:
    'Frosa is the personal studio of designer Fernanda Rosa, working across user experience and brand identity. With over ten years of experience in global projects, she specializes in enterprise SaaS products and brands for small and medium-sized businesses. Based in Heidelberg, Germany, and originally from Brazil.',
};
