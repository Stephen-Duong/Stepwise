# Marquee

A full-width ticker between two 3px ink rules: an ink "NOW PLAYING" chip, then uppercase facts scrolling left forever.

## Use
- Facts are short, uppercase, separated by `&nbsp;✦&nbsp;`. Use real figures.
- Call `DNTPixel.loopMarquee(runEl)` once so the text is doubled and `translateX(-50%)` loops without a seam. One loop is 32s, linear.
- Mark it `aria-hidden="true"`: everything in it must also appear in the page body.
- Stops under `prefers-reduced-motion`.
