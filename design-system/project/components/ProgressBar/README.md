# ProgressBar

A segmented bar that fills in chunks, never smoothly.

## Variants
- `.exp`: the 22px ink strip under the nav. Track is a 2px paper border; fill is 8px paper segments with 2px gaps. The label on the right shows the percentage in steps of 5 and "LV UP!" at 100%.
- `.boot-bar`: the boot screen loader, 3px border in the current text colour with 12px segments; it fills in `steps(10)` over 1s.

## Use
- Set the fill width from script; round to 20 steps (`Math.round(p * 20) / 20`).
- Mark decorative bars `aria-hidden="true"`.
