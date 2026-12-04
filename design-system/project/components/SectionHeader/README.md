# SectionHeader

The opener of every section: a numbered chip, the title, a dashed rule to the edge and a pixel icon.

## Anatomy
`<div class="sec-head"><span class="sec-no">02</span><h2>QUEST LOG</h2><span class="sec-line"></span><span class="px-ico" data-px="brief"></span></div>`

## Use
- `.sec-no`: two-digit section number in order (01, 02…). The numbers are real order, so keep them in sequence.
- Title: `heading-section`, uppercase, a game-flavoured name for the real content (ABOUT ME, QUEST LOG, KEY ACHIEVEMENTS, SKILL TREE, BADGES & ITEMS).
- Icon: 34px sprite matching the section (user, brief, trophy, bolt, badge).
- On the site the title types itself in at 55ms a letter with a blinking blue `.cur` block that is removed 1.6s after typing ends. Keep the full text in `aria-label`.
- Under 760px the rule hides and the title may wrap.
