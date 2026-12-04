# Tag

A 2px-bordered chip for skills, roles and topics, with the "wonder-warp" hover: a scrolling diagonal stripe rises from the bottom edge and the tag springs up slightly.

## Use
- Wrap tags in `.tags` (flex, wraps, `gap: var(--space-3)`).
- `.tag`: white fill, the default. `.tag.hot`: blue-l fill for the few items that matter most (primary stack, main role). Keep hot tags to about a third of a group.
- `.tag.sm`: 12px, for role tags under a big heading.
- Text is the item's real name in its own casing (C#, .NET Core); role tags are uppercase.

## Behaviour
- Hover only on fine pointers (`hover: hover` and `pointer: fine`); touch screens see a static tag.
- Stripe colours come from `--wa` / `--wb`: blue-l over blue-xl on default tags, blue over blue-l on hot ones.
- Tags are not links. If a tag must navigate, use a Button instead.
