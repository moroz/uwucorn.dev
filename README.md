# uwucorn.dev

Hugo landing page for [uwucorn](https://github.com/moroz/uwucorn). Node, pnpm and Hugo versions are pinned in `mise.toml`.

## Preview and build

Run `mise install` and `mise exec -- hugo server`. The hero text and metadata live in `content/_index.md`. The home template lives in `layouts/home.html`.

Netlify runs `hugo --minify` and publishes `public/`. Hugo bundles the JavaScript and fingerprints the JavaScript and CSS. Deployment needs no sibling checkout or package download.

## Refresh the playground

The panel, styles, and palettes belong to the library’s `uwucorn/demo` entry point. Build the library with `pnpm run build` in its checkout. From this repository, run `node sync-library.mjs` to refresh the bundled module and license from `../uwucorn`. Pass a different checkout path as the first argument if needed. Commit the updates to `assets/vendor/` and `static/vendor/uwucorn-LICENSE.txt` with the site changes.
