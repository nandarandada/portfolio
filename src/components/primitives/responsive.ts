import imageSizes from '../../content/imageSizes.json';

/*
 * Smaller copies of the large images (made by scripts/images/responsive.py): `name.w640.webp`,
 * `name.w1280.webp`, sometimes `name.w1920.webp`, next to the original. srcset lets each screen
 * download the smallest copy that is still sharp, so a phone no longer loads a 2,880px original.
 */
const sizes = imageSizes as Record<string, number[]>;

/** The props for an <img>: srcSet and sizes when smaller copies exist, nothing otherwise. */
export function responsive(src: string | undefined): { srcSet?: string; sizes?: string } {
  const widths = src ? sizes[src] : undefined;
  if (!src || !widths) return {};
  const stem = src.replace(/\.[^./]+$/, '');
  const last = widths.length - 1;
  return {
    srcSet: widths.map((w, i) => (i === last ? `${src} ${w}w` : `${stem}.w${w}.webp ${w}w`)).join(', '),
    // images span at most the viewport; this keeps a phone from fetching the desktop original
    sizes: '100vw',
  };
}

/** The original image's full width, when the image has smaller copies (for the enlarged view). */
export function originalWidth(src: string | undefined): number | undefined {
  const widths = src ? sizes[src] : undefined;
  return widths?.[widths.length - 1];
}
