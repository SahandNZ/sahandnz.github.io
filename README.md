# Sahand Nazarzadeh Dinar

Next.js App Router portfolio for sahandnz.github.io. Use Node 22 or 24.

- Install with `npm ci` and start locally with `npm run dev`.
- Run `npm run build` to create the static site in out/.
- To publish when ready, put the project contents including .github at the root of sahandnz.github.io, select GitHub Actions under Settings → Pages, then push main or trigger the workflow. The workflow reads the repository base path.
- Edit app/data.js for career information, projects, skills and links. Section markup lives in app/components and layout and print rules live in app/styles.css. Keep the WebP and JPEG project screenshots in sync. Replace public/documents/sahand-nazarzadeh-cv.pdf after content changes by printing the site to A4 with headers and footers disabled.
- Check dates, metrics, contact details and project links before publishing. Draft career information comes from https://himalayas.app/@sahandnazarzadehdina and the public LinkedIn headline. Homepage screenshots are stored in public/assets/images/projects/. Each project slug selects the 800px WebP and 1280px JPEG.
- The postbuild script copies the PDF to out/Sahand-CV.pdf to keep the published download URL working. Maintain only the source in public/documents/.
