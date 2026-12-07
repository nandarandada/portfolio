"""Writes public/og/<slug>.jpg: a 1200x630 share-preview image per case, cropped from its cover.

Run from the repo root: python3 scripts/og/images.py
The covers are read, never changed. Re-run when a cover changes.
"""
import json, os, re
from PIL import Image

W, H = 1200, 630
# where to crop when the cover is taller than the preview: 0 = keep the top (page screenshots),
# 0.5 = the middle (artwork centred on its subject)
FOCUS = {'arctic-arena': 0.5, 'ran': 0.5, 'appose': 0.75}
src = open('src/content/projects.ts', encoding='utf-8').read()
covers = re.findall(r"slug: '([\w-]+)',\s*\n\s*title: '[^']+'.*?cover: \{\s*type: 'image',\s*src: [`']([^`']+)", src, re.S)
os.makedirs('public/og', exist_ok=True)
for slug, path in covers:
    img = Image.open('public' + path).convert('RGB')
    scale = max(W / img.width, H / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    left, top = (img.width - W) // 2, round((img.height - H) * FOCUS.get(slug, 0))
    img.crop((left, top, left + W, top + H)).save(f'public/og/{slug}.jpg', quality=86, optimize=True, progressive=True)
    print(slug, path)
