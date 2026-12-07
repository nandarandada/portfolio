/**
 * Removes an inline SVG's own role and English aria-label (and hides it), so the description
 * its wrapper gives, in the page's language, is the only one read.
 */
export function unlabelSvg(markup: string): string {
  return markup.replace(/<svg\b[^>]*>/, (tag) => tag.replace(/\s(?:role|aria-label)="[^"]*"/g, '').replace(/^<svg/, '<svg aria-hidden="true"'));
}
