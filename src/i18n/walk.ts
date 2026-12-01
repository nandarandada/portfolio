/**
 * Which strings in the content are human text (translated) and which are data (left alone):
 * paths, links, ids, colours, CSS values, keys used in code. Shared by the runtime and the
 * string-collection script, so both agree exactly.
 */
const DATA_KEYS = new Set([
  'src', 'href', 'id', 'slug', 'type', 'kind', 'aspectRatio', 'ratio', 'objectFit', 'objectPosition', 'position',
  'poster', 'smallSrc', 'full', 'file', 'path', 'color', 'colour', 'hex', 'background', 'brand', 'onBrand', 'family',
  'font', 'workType', 'study', 'state', 'key', 'tone', 'icon', 'variant', 'accent', 'base', 'surface', 'line', 'art',
  'artDeep', 'onAccent', 'mark', 'project', 'fit', 'format', 'weight', 'unit', 'd', 'viewBox', 'fill', 'stroke', 'width',
  'height', 'size', 'css', 'className', 'tab', 'anchor', 'shape', 'url', 'email', 'mailto', 'pace', 'ease',
]);

export function isText(key: string | number, value: string): boolean {
  if (typeof key === 'string' && DATA_KEYS.has(key)) return false;
  const v = value.trim();
  if (v.length < 2) return false;
  if (/^(\/|https?:|mailto:|#|rgb|hsl|var\(|calc\(|url\()/i.test(v)) return false;
  if (/\.(webp|png|jpe?g|svg|pdf|mp4|gif|avif|woff2?)$/i.test(v)) return false;
  if (/^[A-Z]{1,4}-\d+[a-z]?$/.test(v)) return false; // media ids: PO-05, GW-30
  if (/^-?[\d.]+(px|em|rem|%|vw|vh|ms|s|fr|deg)?$/.test(v)) return false;
  if (/^[\d\s/.:x×-]+$/.test(v)) return false; // ratios, years, sizes
  // a single lowercase token is a key used in code (e.g. 'removed', 'paper'); text has a capital or a space
  if (!/\s/.test(v) && !/[A-ZÀ-Þ]/.test(v[0])) return false;
  return true;
}

type Visit = (holder: Record<string | number, unknown>, key: string | number, value: string) => void;

/** Calls `visit` for every human-text string reachable from the content modules. */
export function walkContent(modules: Record<string, Record<string, unknown>>, visit: Visit) {
  const seen = new WeakSet<object>();
  const go = (holder: Record<string | number, unknown>, key: string | number) => {
    const value = holder[key];
    if (typeof value === 'string') {
      if (isText(key, value)) visit(holder, key, value);
      return;
    }
    if (!value || typeof value !== 'object' || seen.has(value)) return;
    seen.add(value);
    if (Array.isArray(value)) value.forEach((_, i) => go(value as unknown as Record<number, unknown>, i));
    else Object.keys(value).forEach((k) => go(value as Record<string, unknown>, k));
  };
  for (const mod of Object.values(modules)) {
    for (const name of Object.keys(mod)) go(mod as Record<string, unknown>, name);
  }
}
