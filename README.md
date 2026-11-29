# Exora site

Source of https://n1xvare.github.io/exora-docs/

- `landing/` the landing page (plain HTML, CSS and JS, no build step)
- `docs/` the documentation (MkDocs Material), served at `/docs/`
- `lib-assets/` images the library downloads at runtime

```
./build.sh            # writes everything to build/
ghp-import -n -p -f build   # publishes build/ to the gh-pages branch
```
