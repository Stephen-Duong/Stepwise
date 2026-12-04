DNT Pixel is an 8-bit, retro-OS look: one blue on warm paper, square ink borders, hard offset shadows and a single monospace face. Pages read like a game save file of a real career. Build with the tokens and the classes in `components/bundle.css`; draw icons with `window.DNTPixel`.

## Content fundamentals

- **Write in English, in plain facts, then dress the labels as a game.** The copy itself stays literal ("Lead team of 15 engineers (11 Dev + 4 QA)"); only the structural labels carry the metaphor.
- **Game vocabulary for structure:** sections are QUEST LOG (experience), KEY ACHIEVEMENTS / Wins, SKILL TREE, BADGES & ITEMS (credentials); jobs are STAGE 01–05; the team is PARTY SIZE; the scroll bar is EXP and ends with LV UP!; the page opens with a boot screen (`DNT-OS v1.0`, `> LOADING RESUME.EXE ...`).
- **Window titles are lowercase filenames** whose extension fits the content: `about_me.txt`, `player.sav`, `cloud.sys`, `data.db`, `standards.md`, `uptime.log`, `inventory.txt`, `contact.exe`.
- **Casing:** headings, labels, buttons, nav chips and marquee text are UPPERCASE; body copy, list items and tag names are sentence case or the item's own casing (C#, .NET Core, Node.js).
- **Labels start with `> `** (`> RESPONSIBILITIES`, `> KEY ACHIEVEMENTS`) and set in `text-label`, blue.
- **Numbers carry the proof.** Lead with the figure and show the before/after: `-87%` over "$800 → $100 / month", `12×` over "1 hour → 5 minutes". Use `→` for transitions and `×` for multipliers. Never round up or invent a stat.
- **Voice:** first person only in direct address ("Have a project or a role in mind? Send me a message."). Short, confident, no superlatives.
- **No emoji.** Glyphs allowed: `✦` (marquee separator), `▼` (scroll hint), `→`, `·`, `×`, `□`, `_`. Pictures are always pixel sprites.

## Visual foundations

### Color: one blue, on paper
- Page ground is `paper` with a dot grid of `blue-l` dots (1.2px) every `space-8` (24px). Keep the grid on every page.
- Raised surfaces (windows, nav, tags, alt buttons) are `white`, a warm off-white.
- `ink` does all text and every border, and fills primary buttons and dark title bars. Text on ink is `paper`.
- `blue` is the only accent. Use it for one word or number at a time: the second line of the hero name, labels, stat values, filled level blocks, the cursor. It passes 4.5:1 on `paper`, `white` and `blue-xl`; never set text on `blue-l` in blue.
- `blue-l` is for fills and marks only: shadows, title bars, hot tags, highlights, dotted dividers.
- `blue-xl` is the quiet fill for notes, the contact panel and `<b>` highlights.
- There is no second hue and no status palette. If one is ever needed, add it as new tokens; do not borrow red/green from elsewhere.

### Type: Space Mono, everywhere
- One family, `mono` (Space Mono 400 and 700, from Google Fonts, falling back to Courier New). Headings, body, labels and UI all use it.
- Default text is `text-body` (15px / 1.65). Hero intro `text-lead`; small UI `text-ui` (13px) and `text-ui-sm` (12px); tiny chrome `text-micro` (11px) and `text-nano` (10px).
- Headings are 700. Big headings scale fluidly: `display-hero` clamp(46px, 7.6vw, 92px) with -2px tracking, `heading-section` clamp(28px, 4vw, 42px), `heading-contact` clamp(28px, 4.6vw, 48px).
- Highlight a phrase in running text with `<strong>` on a `blue-l` fill (4px side padding), not with colour.

### Borders, radius, shadows
- Everything is square: `radius-none`.
- Borders are solid `ink`: `border-px` (3px) for windows, buttons and section rules; `border-thin` (2px) for tags, chips, controls and blocks; `border-heavy` (4px) only on hero objects.
- Dividers inside windows are 2px dashed `ink` (between major parts) or 2px dotted `blue-l` (between rows). Section rules are a dashed 3px ink line (9px dash, 6px gap).
- Shadows are hard, unblurred, down-right offsets in `blue-l`: `shadow-sm` 4px, `shadow-btn` 5px, `shadow-win` 6px, `shadow-crt` 8px. Never a soft or grey shadow.

### Layout and spacing
- Content sits in `min(wrap-max, wrap-fluid)`, centred. Sections start with `space-12` (90px) and open with a SectionHeader.
- Spacing steps are the site's own values: `space-1` 3px through `space-12` 90px. Card grids use `space-8` gaps, split columns `space-9`, CTA rows `space-5`.
- Grids: 4 cards → 2 below `bp-tablet` → 1 below `bp-mobile`; 3 columns and 2-column splits stack below `bp-tablet`.

### Motion: 8-bit, stepped
- Every animation uses `steps()`: hovers `steps(2)`, reveals `steps(5)`, the boot loader `steps(10)`, cursors and LEDs `steps(1)` blinks. The only smooth curves are the tag's wonder-warp (`cubic-bezier(.21, 1, .34, 1)` reveal, spring `cubic-bezier(.34, 1.64, .64, 1)`) and the linear marquee.
- Blocks pop in from 36px below as they enter the viewport, staggered 120ms; windows open by scaling from 0.3. Section titles type in at 55ms per letter.
- Boot screen: ink full-screen, 1.3s, click to skip, closes in `steps(4)`.
- `prefers-reduced-motion: reduce` turns every animation and transition off and shows everything at once. Keep that.

### States
- Buttons: hover moves 2px into the shadow, press moves 5px and drops it.
- Cards (`.win.lift`): hover rises 3px with `shadow-win-lift`.
- Nav links: hover adds a 2px ink border; active is ink fill with paper text.
- Focus: a 3px solid `focus-ring` outline with 2px offset. This is an addition; the original site has no visible focus state.

### Imagery
- Photos appear only behind a pixel treatment: the portrait is shown as a 60×60, 5-tone blue dithered PNG (`assets/Portrait/avatar-pixel.png`) on a CRT screen with `scanline` lines, and the real photo is revealed on hover.
- No stock photos, gradients or illustrations beyond pixel sprites.

## Iconography

- Icons are 8-bit sprites defined as text grids in `components/bundle.js` (`DNTPixel.SPRITES`) and rendered as SVG rects with `shape-rendering: crispEdges`. Mount them with `<span class="px-ico" data-px="name"></span>` and `DNTPixel.mountIcons()`.
- Four inks only, bound to tokens: ink outline, blue and blue-l fills, white highlights.
- 17 sprites: computer (brand), user, brief, trophy, bolt, badge, cap, cloud, db, code, pulse, mail, phone, pin, star, heart, spark. SVG copies with the inks baked in are in the Icons asset group, for places where script can't run.
- Size by width; keep whole-pixel multiples where you can. `spark` sprites twinkle as scattered hero decoration; `star` marks wins in lists; `heart` signs off the contact panel.

## Brand mark

There is no logo file. The lockup is the `computer` sprite (30px) followed by "DNT" in `heading-brand`, as in the NavBar. Sign-offs use "DNT-OS" and "DNT-95".

## Not in this system

The hero CRT monitor, the pixel-bolt portrait reveal and the boot screen are one-off showpieces of the résumé page. Their colours, borders and motion follow the rules above, but they are not reusable components.
