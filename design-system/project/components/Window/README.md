# Window

The system's card: a white panel framed like a retro OS window, with a title bar named after a file.

## Anatomy
- `.win`: white fill, 3px ink border, `shadow-win`.
- `.win-bar`: title bar, blue-l by default; `.win-bar.dark` for ink with paper text. Left: a filename in lowercase with an extension that fits the content (about_me.txt, player.sav, cloud.sys, inventory.txt, contact.exe). Right: `.ctrl` with `_ □ x` (or just `x` on small cards).
- `.win-body`: `space-7` padding (`space-6` under 760px).

## Variants
- `.win.lift`: hover lifts the card `translate(-3px, -3px)` with `shadow-win-lift`. Use on grids of cards.
- `.win.now`: inverts the title bar to mark the current item in a list (the current job).
- Title bar with a level chip: `<span class="lvl"><i>STAGE 05</i>JAN 2024 → PRESENT</span>`.

## Consumer provides
The filename, the control glyphs, and the body content. Headings inside use `heading-job` (26px) in large windows and `heading-card` (20px) in small ones.

## Don't
- Nest a window inside a window.
- Use a dark title bar on more than one window per row; it marks emphasis.
