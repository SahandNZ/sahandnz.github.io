# Git workflow

- Inspect the working tree and staged and unstaged diffs before staging. Review new files as well.
- Automatically commit each completed, validated change locally as soon as it is ready. Keep unrelated work in separate, logical commits. Use selective staging for shared files.
- Use clear English Conventional Commit messages. Do not create empty commits or include unrelated changes, secrets, temporary files, or generated build output.
- Validate the affected behavior. Run the production build and available tests before pushing and resolve failures first.
- Push only with explicit user authorization for the current task. Do not rewrite published history or force-push.
- After an authorized push to main, verify the GitHub Actions deployment for the pushed SHA and check the live GitHub Pages site.

## Pending publication approval

- FinTorch's portfolio entry is prepared locally. Its Finbright attribution, ownership, and redistribution permissions remain unresolved. Obtain explicit approval for publishing this entry before pushing a deployment that includes it.

## Professional writing

Apply this rule to all reader-facing writing, including portfolio copy, metadata, CVs, LinkedIn drafts, cover letters, interview notes, documentation, templates and prompts for future content generation.

- Avoid em dashes, en dashes and sequences of two or more hyphens in prose.
- Use a middle dot (·) between short labels and affiliations. Write ranges with "to". Use commas, periods, parentheses or a rewritten sentence where appropriate.
- Keep legitimate single hyphens in terms such as part-time and high-availability. Preserve URLs, identifiers, code, flags, CSS variables, comments, Markdown rules, front matter delimiters and required LaTeX syntax.
- Run `npm run test:content`. Also inspect the rendered text and layout of any changed PDF, including PDFs generated from LaTeX.
