#!/usr/bin/env python3
"""
Builds a single self-contained offline HTML file (`ArcanaTarot.html`) for Google Drive
from the modular PWA source files, embedding CSS, JS, brand icon, card back, and
all 78 optimized Rider-Waite-Smith WebP card illustrations as data URIs.
"""
import base64
import io
import json
import os
import sys
from PIL import Image

REPO_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_PATH = sys.argv[1] if len(sys.argv) > 1 else os.path.join('/tmp', 'ArcanaTarot.html')

def img_to_data_uri(path, size=None, fmt='WEBP', quality=74):
    im = Image.open(path)
    if fmt == 'WEBP':
        im = im.convert('RGB')
    if size is not None:
        im = im.resize(size, Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    if fmt == 'WEBP':
        im.save(buf, format='WEBP', quality=quality, method=5)
        mime = 'image/webp'
    else:
        im.save(buf, format='PNG', optimize=True)
        mime = 'image/png'
    b64 = base64.b64encode(buf.getvalue()).decode('ascii')
    return f'data:{mime};base64,{b64}'

def main():
    index_html = open(os.path.join(REPO_DIR, 'index.html'), 'r', encoding='utf-8').read()
    styles_css = open(os.path.join(REPO_DIR, 'css', 'styles.css'), 'r', encoding='utf-8').read()
    icons_js = open(os.path.join(REPO_DIR, 'js', 'icons.js'), 'r', encoding='utf-8').read()
    cards_js = open(os.path.join(REPO_DIR, 'js', 'cards-data.js'), 'r', encoding='utf-8').read()
    spreads_js = open(os.path.join(REPO_DIR, 'js', 'spreads-data.js'), 'r', encoding='utf-8').read()
    app_js = open(os.path.join(REPO_DIR, 'js', 'app.js'), 'r', encoding='utf-8').read()

    # Embed all 78 cards at crisp 360x600 WebP q74 (~4 MB base64 total)
    cards_dir = os.path.join(REPO_DIR, 'assets', 'cards')
    card_files = sorted(f for f in os.listdir(cards_dir) if f.endswith('.webp'))
    assert len(card_files) == 78, f'Expected 78 cards, found {len(card_files)}'

    embedded_cards = {}
    for fname in card_files:
        embedded_cards[fname] = img_to_data_uri(
            os.path.join(cards_dir, fname), size=(360, 600), fmt='WEBP', quality=74
        )

    embedded_back = img_to_data_uri(
        os.path.join(REPO_DIR, 'assets', 'card-back.webp'), size=(360, 600), fmt='WEBP', quality=80
    )
    embedded_brand = img_to_data_uri(
        os.path.join(REPO_DIR, 'assets', 'icons', 'icon-192.png'), size=(128, 128), fmt='PNG'
    )

    embedded_script = (
        'window.EMBEDDED_CARD_BACK = ' + json.dumps(embedded_back) + ';\n'
        'window.EMBEDDED_BRAND_ICON = ' + json.dumps(embedded_brand) + ';\n'
        'window.EMBEDDED_CARD_IMAGES = ' + json.dumps(embedded_cards) + ';\n'
    )

    out = index_html
    # Inline CSS and replace external asset references
    out = out.replace('<link rel="stylesheet" href="./css/styles.css">', f'<style>\n{styles_css}\n</style>')
    out = out.replace('<link rel="manifest" href="./manifest.webmanifest">', '')
    out = out.replace('href="./assets/icons/favicon-32.png"', f'href="{embedded_brand}"')
    out = out.replace('href="./assets/icons/apple-touch-icon.png"', f'href="{embedded_brand}"')
    out = out.replace('src="./assets/icons/icon-192.png"', f'src="{embedded_brand}"')

    # Inline all scripts + embedded images
    scripts_block = (
        '  <script src="./js/icons.js"></script>\n'
        '  <script src="./js/cards-data.js"></script>\n'
        '  <script src="./js/spreads-data.js"></script>\n'
        '  <script src="./js/app.js"></script>'
    )
    assert scripts_block in out, 'Scripts block not found in index.html'
    inlined_scripts = (
        '<script>\n'
        + embedded_script
        + '\n' + icons_js
        + '\n' + cards_js
        + '\n' + spreads_js
        + '\n' + app_js
        + '\n</script>'
    )
    out = out.replace(scripts_block, inlined_scripts)

    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        f.write(out)

    size_mb = os.path.getsize(OUT_PATH) / (1024 * 1024)
    print(f'Built standalone HTML: {OUT_PATH} ({size_mb:.2f} MB, {len(embedded_cards)} cards embedded)')

if __name__ == '__main__':
    main()
