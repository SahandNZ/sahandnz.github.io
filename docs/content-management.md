# Content management

Edit the relevant module in `app/data/`. Keep the existing ordering intentional. Run `npm test` after content changes and explicitly review any visual baseline differences before publishing.

## Add a technology or skill

In `technologies.js`, add a stable ID with a display name and icon reference:

```js
'example-tool': {
  name: 'Example Tool',
  icon: 'existing-symbol-id',
}
```

Use an existing appropriate SVG symbol or add a verified local mark to the appropriate sprite. See [icon sources](../app/components/icons.md) for provenance and attribution conventions. For non-technology icons, update `iconRegistry.js`. The icon validation checks the referenced files and symbols.

Append the ID to the desired skill group's `items` array in `skills.js`. Use the same ID in an experience stack, project tags, or research tags. To preserve a context-specific label, use an object such as `{ id: 'rest-apis', label: 'REST API' }`. Avoid creating another canonical technology for a spelling variation.

## Add a project or work experience

- In `projects.js`, add a named record with a stable ID, name, domain, screenshot slug, description, and optional technical details. Add the record to the appropriate collection. Supply matching JPG and WebP files under `public/assets/images/projects/`.
- In `experience.js`, add a record with a stable ID, company, role, date, context, and technology IDs. Include an `introduction` and at least two ordered `sections`, each with a `title` and a list of `bullets`. The achievement list accepts plain strings and arrays of text segments with optional `emphasis: true`. This preserves bold text without embedding HTML.
- Project collections may reference an employment record by its ID for their displayed period. This avoids dependence on the first entry of the experience array.

## Add a research entry

In `research.js`, provide a stable ID, title, startYear, category, platform, URL, description, and technology IDs. The optional publisher, contribution, metadata records, upstream attribution, secondary links, and layoutVariant use the same card structure. All entries follow descending start year with stable source order for ties. A wide layout does not change chronology.

## Add education, certifications, or references

- `education.js` holds the degree, academic details, and language list using named label/value records.
- `certifications.js` holds each certificate's title, provider, provider icons, date, and verified credential URLs.
- `references.js` holds each professional reference's stable ID, name, company, professional role, optional academic description, professional relationship, location, and approved links. Preserve explicit priority order. The footer supports LinkedIn, Profile, and Google Scholar in that order, including cards without links. Private reference emails belong outside the public repository.

## Navigation and appearance

When adding a new section, add its definition in `navigation.js` and render it in the corresponding position in `page.jsx`. Titles, header labels, parent relationships, and optional contextual links come from the navigation definition.

Edit `styles/tokens.css` for shared spacing, color, and typography values. Section-specific rules remain in the relevant stylesheet. Review both color schemes and responsive layouts when changing visual values. Use the canonical CV source file only for explicitly approved CV updates.
