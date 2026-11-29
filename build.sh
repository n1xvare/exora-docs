#!/bin/sh
# Builds the whole site into build/: landing page at the root, MkDocs docs in /docs, library images in /lib-assets
set -e
rm -rf build
mkdir -p build
cp -r landing/. build/
cp -r lib-assets build/lib-assets
mkdocs build --strict -q -d build/docs
touch build/.nojekyll
