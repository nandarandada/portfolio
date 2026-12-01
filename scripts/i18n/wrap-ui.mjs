// Wrap interface text written in components in t(), using the TypeScript parser (so only real
// JSX text and string attributes are touched). Client product screens are skipped.
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';

const SKIP = new Set(['OrgNavigator.tsx', 'ApposeUi.tsx', 'LetsBookBookingExplorer.tsx', 'DesignSystemPage.tsx', 'LanguageMenu.tsx']);
const ATTRS = new Set(['aria-label', 'alt', 'title', 'label', 'hint', 'caption', 'note', 'placeholder', 'eyebrow', 'summary', 'beforeLabel', 'afterLabel']);
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.tsx') && files.push(path.join(d, e.name))));
walk('src');
const found = new Set();
const meaningful = (t) => t.length >= 2 && /[A-Za-zÀ-ÿ]{2}/.test(t);

for (const file of files) {
  if (SKIP.has(path.basename(file))) continue;
  const src = fs.readFileSync(file, 'utf8');
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const edits = [];
  const visit = (node) => {
    if (ts.isJsxText(node)) {
      const raw = node.getFullText();
      const text = raw.replace(/\s+/g, ' ').trim();
      if (meaningful(text)) {
        const lead = raw.match(/^\s*/)[0];
        const trail = raw.match(/\s*$/)[0];
        // keep a single space where JSX would keep one (text on the same line as a neighbour)
        const l = lead.includes('\n') ? lead : lead;
        const tr = trail.includes('\n') ? trail : trail;
        edits.push({ start: node.getFullStart(), end: node.getEnd(), text: `${l}${lead && !lead.includes('\n') ? '' : ''}{t(${JSON.stringify(text)})}${tr}` , keepSpace: [!lead.includes('\n') && lead.length > 0, !trail.includes('\n') && trail.length > 0] });
        found.add(text);
      }
    } else if (ts.isJsxAttribute(node) && node.initializer && ts.isStringLiteral(node.initializer) && ATTRS.has(node.name.getText())) {
      const text = node.initializer.text;
      if (meaningful(text)) {
        edits.push({ start: node.initializer.getStart(), end: node.initializer.getEnd(), text: `{t(${JSON.stringify(text)})}` });
        found.add(text);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  if (!edits.length) continue;
  let out = src;
  for (const e of edits.sort((a, b) => b.start - a.start)) {
    let text = e.text;
    if (e.keepSpace) {
      // a space that sat between this text and an expression on the same line must survive
      const raw = src.slice(e.start, e.end);
      const lead = raw.match(/^\s*/)[0];
      const trail = raw.match(/\s*$/)[0];
      const inner = text.slice(lead.length, text.length - trail.length);
      const t2 = inner.replace(/^\{t\((.*)\)\}$/s, (_, s) => {
        let v = JSON.parse(s);
        if (e.keepSpace[0]) v = ' ' + v;
        if (e.keepSpace[1]) v = v + ' ';
        return `{t(${JSON.stringify(v.trim())})}`;
      });
      // spaces outside braces are trimmed by JSX at line edges only, so emit them explicitly
      text = (e.keepSpace[0] ? "{' '}" : lead) + t2 + (e.keepSpace[1] ? "{' '}" : trail);
    }
    out = out.slice(0, e.start) + text + out.slice(e.end);
  }
  if (!/import \{[^}]*\bt\b[^}]*\} from '[./]*i18n\/translate'/.test(out)) {
    const rel = path.relative(path.dirname(file), 'src/i18n/translate').replace(/\\/g, '/');
    const spec = rel.startsWith('.') ? rel : './' + rel;
    const imports = [...out.matchAll(/^import [^\n]+\n/gm)];
    const at = imports.length ? imports[imports.length - 1].index + imports[imports.length - 1][0].length : 0;
    out = out.slice(0, at) + `import { t } from '${spec}';\n` + out.slice(at);
  }
  fs.writeFileSync(file, out);
}
fs.writeFileSync('scripts/i18n/ui-strings.json', JSON.stringify([...found].sort(), null, 1));
console.log(found.size, 'ui strings');
