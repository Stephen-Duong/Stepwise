# Button

A square ink block with a hard blue-l shadow that sinks into its shadow when pressed.

## Use
- `<a class="btn">` or `<button class="btn">` for the main action; `.btn.alt` (white fill, ink text) for the second action beside it.
- Labels are uppercase verbs: CONTACT ME, VIEW QUESTS. An email address or phone number may stand as the label.
- Optional leading icon: `<span class="px-ico" data-px="mail"></span>` (18px). Its ink pixels follow the text colour.
- Group buttons in a flex row with `gap: var(--space-5)` that wraps.

## States
- Rest: `shadow-btn` (5px offset).
- Hover: `translate(2px, 2px)` + `shadow-btn-hover`.
- Active: `translate(5px, 5px)`, no shadow. Transitions run in `steps(2)`, never smooth.
- Focus: 3px `focus-ring` outline, 2px offset.

## Don't
- Round the corners, blur the shadow or use blue as the fill.
- Put more than two buttons in a row.
