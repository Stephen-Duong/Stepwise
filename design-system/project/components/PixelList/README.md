# PixelList

A bulleted list whose bullets are 8px ink squares, with a star-icon variant for wins.

## Use
- Put a `.label` above it: blue, 12px, uppercase, prefixed with "> " (`&gt; RESPONSIBILITIES`).
- `ul.px-list`: square bullets. `ul.px-list.wins`: each `li` starts with `<span class="px-ico" data-px="star"></span>`.
- Mark the measurable part of an item with `<b>`; it gets a blue-xl highlight. One `<b>` per item at most.
- Items are short phrases without a trailing full stop.
