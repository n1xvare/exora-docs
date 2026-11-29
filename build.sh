#!/bin/sh
# Builds the whole site into build/: landing page at the root, MkDocs docs in /docs, library images in /lib-assets
set -e
rm -rf build
mkdir -p build
cp -r landing/. build/
cp -r lib-assets build/lib-assets
mkdocs build --strict -q -d build/docs
# cache busting: every CSS/JS link gets a hash of its file, so a new deploy never mixes old and new files
python3 - <<'PY'
import hashlib, re, pathlib
root = pathlib.Path("build")
html = root / "index.html"
s = html.read_text()
def stamp(m):
    url = m.group(2)
    f = root / url
    h = hashlib.sha1(f.read_bytes()).hexdigest()[:10] if f.exists() else "0"
    return f'{m.group(1)}"{url}?v={h}"'
s = re.sub(r'(href=|src=|data-src=)"(assets/(?:css|js|vendor|demo)/[^"?]+)"', stamp, s)
html.write_text(s)
PY
touch build/.nojekyll
