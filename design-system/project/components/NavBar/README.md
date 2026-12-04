# NavBar

Sticky top bar: the brand lockup on the left, section links on the right, and an EXP strip under it that fills as the page scrolls.

## Anatomy
- `.nav` (sticky, white, 3px ink bottom rule) > `.wrap` (height `nav-height`).
- `.brand`: computer sprite (30px) + "DNT" in `heading-brand`.
- `ul` of links: 12px, 2px transparent border that turns ink on hover; `.active` is ink with paper text. Short game names: About, Quests, Wins, Skills, Creds, Contact.
- `.menu-btn` (MENU) replaces the list under 760px; toggling `.open` on the `ul` drops it down.
- Optional `.exp` ProgressBar as the second row.

## Consumer provides
Section ids, link labels, the scroll-spy that sets `.active`, and the menu toggle script.
