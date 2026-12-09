# Project notes for Claude

## CONTENT.md must stay in sync with the site

`CONTENT.md` is the English source of truth for all text on the resume site
(`index.html`). The owner builds other pages from it.

Whenever a commit changes visible content of the site (any text, section, job,
mission, skill, credential, contact detail, meta title/description, or a new page):

1. Update the matching section of `CONTENT.md` (English only; ignore JA/VI).
2. Add a line at the top of the **Changelog** section at the bottom of `CONTENT.md`:
   `- **YYYY-MM-DD · <commit subject>** — <what changed in the content>`
   Keep it to one short line; the owner does not read long entries.
3. Include `CONTENT.md` in the same commit (or at least in the same push).

Pure style/animation/script changes that alter no text need no content edit;
they can still get a short changelog line if they change what a visitor sees.

The `pre-push` hook in `.githooks/` blocks a push that touches `index.html`
(or other `*.html` pages outside `design-system/`) without touching `CONTENT.md`.
Enable it once per clone with: `git config core.hooksPath .githooks`
