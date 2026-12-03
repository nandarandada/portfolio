"""Makes smaller copies of the site's large images so phones and small slots don't download the
full-size file. For every image in public/{work,about,home} wider than 1000px it writes
`name.w640.webp`, `name.w1280.webp` (and `name.w1920.webp` when the original is wider than
2200px) next to the original, which is left untouched. The list of sizes per image goes to
src/content/imageSizes.json, which srcSetFor() (src/components/primitives/responsive.ts) reads.

Run after adding or replacing images:  python3 scripts/images/responsive.py
"""
import glob, json, os
from PIL import Image

ROOTS = ['public/work', 'public/about', 'public/home']
manifest = {}
made = 0
for root in ROOTS:
    for path in sorted(glob.glob(f'{root}/**/*', recursive=True)):
        low = path.lower()
        if not low.endswith(('.webp', '.jpg', '.jpeg', '.png')) or '.w640.' in low or '.w1280.' in low or '.w1920.' in low:
            continue
        try:
            im = Image.open(path)
            w, h = im.size
        except Exception:
            continue
        if w <= 1000:
            continue
        widths = [640, 1280] + ([1920] if w > 2200 else [])
        widths = [x for x in widths if x < w * 0.85]
        stem = os.path.splitext(path)[0]
        for x in widths:
            out = f'{stem}.w{x}.webp'
            if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(path):
                frame = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
                frame.resize((x, round(h * x / w)), Image.LANCZOS).save(out, 'WEBP', quality=82, method=6)
                made += 1
        manifest['/' + os.path.relpath(path, 'public')] = widths + [w]

json.dump(manifest, open('src/content/imageSizes.json', 'w'), separators=(',', ':'), sort_keys=True)
print(f'{len(manifest)} images listed, {made} copies written')
