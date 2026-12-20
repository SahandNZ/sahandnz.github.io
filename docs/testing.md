# Testing and local review

Use Node 22 or 24 and npm.

```sh
npm ci
npm test
npm run check:format
npm run build
python3 -m http.server 3000 --directory out
```

No standalone lint or TypeScript project is configured. Next.js runs its build checks. The test command validates icon mappings, technology IDs, data records, ordering, profile URLs, and local asset paths.

## Browser tests

Install Chrome on the test machine. The development dependency playwright-core uses the installed Chrome channel by default. The static server must serve the latest `out/` directory.

```sh
npm run test:interaction
npm run test:regression -- --baseline
# After implementing a change and rebuilding:
npm run test:regression -- --quick
npm run test:regression
```

The baseline command explicitly captures the authoritative pre-change build in `.regression/baseline/`. Use a new REGRESSION_DIR for an intentional future baseline, or preserve the old directory before capturing. Do not regenerate the baseline to hide a regression. For this refactor the original production code is in commit `6bff21a`, and commit `5c76c8c` adds the baseline capture tooling before any production code changes.

Quick comparison tests 390px and 1440px in both themes. The full comparison tests 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1920px. It compares visible text, headings, links, metadata, icons, images, accessibility results, browser errors, section dimensions, and full-page pixels. Screenshots and section crops are ignored by Git. The pixel difference diagnostic threshold is 0.1%. Investigate all meaningful differences. No explicit visual changes are expected for a structural refactor.

The interaction test checks header navigation, direct anchors, synchronized active states, keyboard focus, theme persistence, sticky header, smooth scrolling and snapping, and CV download bytes. It also checks the reference markup and static output for private contacts when the optional ignored private contact fixture is present.

To point the browser tests at another static server, set PORTFOLIO_URL. To choose an installed Chromium channel, set CHROME_CHANNEL.

## Static export and GitHub Pages

The root export is served directly from `out/`. To test a repository subpath, build with `BASE_PATH=/portfolio-preview`, mount the exported directory under that URL on a local static server, and check paths with the same BASE_PATH for `npm run test:data`. Rebuild without BASE_PATH for the production root site.

Run Lighthouse on the static build in a quiet browser environment for comparable performance results. Record the browser, preset, and scores. The GitHub Pages workflow uses the unchanged npm build and export commands.
