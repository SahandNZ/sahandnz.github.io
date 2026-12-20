# Git workflow

- Inspect the working tree and staged and unstaged diffs before staging. Review new files as well.
- Automatically commit each completed, validated change locally as soon as it is ready. Keep unrelated work in separate, logical commits. Use selective staging for shared files.
- Use clear English Conventional Commit messages. Do not create empty commits or include unrelated changes, secrets, temporary files, or generated build output.
- Validate the affected behavior. Run the production build and available tests before pushing and resolve failures first.
- Push only with explicit user authorization for the current task. Do not rewrite published history or force-push.
- After an authorized push to main, verify the GitHub Actions deployment for the pushed SHA and check the live GitHub Pages site.

## Pending publication approval

- FinTorch's portfolio entry is prepared locally. Its Finbright attribution, ownership, and redistribution permissions remain unresolved. Obtain explicit approval for publishing this entry before pushing a deployment that includes it.
