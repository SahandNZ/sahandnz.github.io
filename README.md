# Sahand Nazarzadeh Dinar

Next.js App Router engineering portfolio for sahandnz.github.io. Use Node 22 or 24.

```sh
npm ci
npm run dev
npm test
npm run check:format
npm run build
```

The production build creates the static site in `out/`. For a production preview, run `python3 -m http.server 3000 --directory out`.

## Documentation

- [Frontend architecture](docs/architecture.md)
- [Content management](docs/content-management.md)
- [Testing and local review](docs/testing.md)
- [Refactoring report](docs/refactoring-report.md)
- [Icon sources and licenses](app/components/icons.md)

Content lives in domain modules under `app/data/`. The shared UI, layout, and section components live under `app/components/`. Styles are imported in order from `app/styles.css`.

The GitHub Pages workflow builds the static export using the repository base path. Publish only when explicitly approved, using GitHub Actions on the main branch. The postbuild script preserves the historical `/Sahand-CV.pdf` URL by copying the canonical PDF from `public/documents/` into the export. Keep screenshot sources and public paths stable, and review credentials, dates, metrics, and links before publishing.
