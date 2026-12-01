// Bundled by collect.mjs and run in Node: prints every translatable content string, grouped by module.
import { contentModules } from '../../src/i18n/contentModules';
import { walkContent } from '../../src/i18n/walk';

const out: Record<string, string[]> = {};
const seen = new Set<string>();
for (const [name, mod] of Object.entries(contentModules)) {
  const list: string[] = [];
  walkContent({ [name]: mod }, (_h, _k, value) => {
    if (seen.has(value)) return;
    seen.add(value);
    list.push(value);
  });
  out[name] = list;
}
process.stdout.write(JSON.stringify(out, null, 1));
