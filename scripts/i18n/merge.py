"""Builds src/i18n/dict/{es,pt,de}.json from scripts/i18n/source.json (the English strings,
by module) and scripts/i18n/tr/<module>.json ({index: [es, pt, de]}). Reports gaps."""
import json, glob, os
src = json.load(open('scripts/i18n/source.json'))
out = {'es': {}, 'pt': {}, 'de': {}}
missing = {}
for mod, strings in src.items():
    path = f'scripts/i18n/tr/{mod}.json'
    tr = json.load(open(path)) if os.path.exists(path) else {}
    # long modules may be split into tr/<module>.part1.json, .part2.json…
    for part in sorted(glob.glob(f'scripts/i18n/tr/{mod}.part*.json')):
        tr.update(json.load(open(part)))
    has = bool(tr)
    for k in tr:
        assert int(k) < len(strings), f'{mod}: index {k} out of range'
    covered = 0
    for i, en in enumerate(strings):
        row = tr.get(str(i))
        if row is None:
            continue
        covered += 1
        assert len(row) == 3, f'{mod}[{i}] needs 3 languages'
        for lang, text in zip(('es', 'pt', 'de'), row):
            if text and text != en:
                out[lang][en] = text
    missing[mod] = (covered, len(strings), has)
# Long words that can be wider than their box (a narrow column, a label, a phone): a soft hyphen
# marks where each may break, so it breaks with a hyphen and only when it has to.
SOFT = {
    'de': ['Markenidentitäts|design', 'Design|entscheidung', 'Repositionierungs|projekt', 'gemein|sam', 'über|geben',
           'Empfeh|lungen', 'Referen|zen', 'Ergeb|nis', 'vor|schlagen', 'Tabellen|zeile', 'Verweil|dauer', 'ver|schieben',
           'Hell|blau', 'Blass|blau', 'Dunkel|grau', 'Hell|grau', 'Nutzer|bedürfnisse', 'Machbar|keit', 'Geschäfts|ziele'],
    'es': ['Maque|tación', 'Monito|rizado', 'Recomen|daciones', 'organi|zación'],
    'pt': ['Monito|rado', 'Recomen|dações', 'Necessi|dades'],
}
import re
for lang, words in SOFT.items():
    for w in words:
        plain = w.replace('|', '')
        pat = re.compile(r'(?<![\w\u00ad])' + re.escape(plain) + r'(?![\w\u00ad])')
        for en, text in out[lang].items():
            out[lang][en] = pat.sub(w.replace('|', '\u00ad'), text)
for lang, d in out.items():
    json.dump(d, open(f'src/i18n/dict/{lang}.json', 'w'), ensure_ascii=False, indent=0, sort_keys=True)
for mod, (c, n, has) in missing.items():
    print(f"{mod:22} {'done' if has else '----'} {c}/{n}")
