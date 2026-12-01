"""Wrap interface text written in components in t(): JSX text on one line and plain string
attributes (aria-label, alt, title, label, hint, caption, note…). Prints the strings wrapped.
Client product screens (rebuilt as the product showed them) are skipped."""
import re, glob, json, os, sys
SKIP = {'OrgNavigator.tsx', 'ApposeUi.tsx', 'LetsBookBookingExplorer.tsx', 'DesignSystemPage.tsx', 'FrosaReel.tsx', 'WorkThumb.tsx', 'TextReveal.tsx', 'LanguageMenu.tsx'}
CODEY = re.compile(r'[(){}=;&|`$\\]|=>|\?\.|&&')
jsx = re.compile(r'(>)([ \t]*)([^<>{}\n]*[A-Za-zÀ-ÿ][^<>{}\n]*?)([ \t]*)(<)')
attr = re.compile(r'\b(aria-label|alt|title|label|hint|caption|note|placeholder|eyebrow|summary)="([^"]*[A-Za-z][^"]*)"')
found = []
def ok(text):
  t = text.strip()
  return len(t) >= 2 and re.search(r'[A-Za-z]{2}', t) and not CODEY.search(t) and not t.startswith('//')
for f in glob.glob('src/**/*.tsx', recursive=True):
  if os.path.basename(f) in SKIP: continue
  s = open(f).read(); orig = s
  def jrep(m):
    text = m.group(3)
    if not ok(text): return m.group(0)
    found.append(text.strip())
    return f"{m.group(1)}{m.group(2)}{{t({json.dumps(text.strip(), ensure_ascii=False)})}}{m.group(4)}{m.group(5)}"
  s = jsx.sub(jrep, s)
  def arep(m):
    text = m.group(2)
    if not ok(text): return m.group(0)
    found.append(text)
    return f"{m.group(1)}={{t({json.dumps(text, ensure_ascii=False)})}}"
  s = attr.sub(arep, s)
  if s != orig:
    if not re.search(r"import \{[^}]*\bt\b[^}]*\} from '[./]*i18n/translate'", s):
      depth = f.count('/') - 1
      rel = '../' * (depth) + 'i18n/translate'
      rel = rel if rel.startswith('.') else './' + rel
      m = list(re.finditer(r"^import [^\n]+\n", s, re.M))
      s = s[:m[-1].end()] + f"import {{ t }} from '{rel}';\n" + s[m[-1].end():]
    open(f, 'w').write(s)
json.dump(sorted(set(found)), open('scripts/i18n/ui-strings.json', 'w'), ensure_ascii=False, indent=1)
print(len(set(found)), 'ui strings')
