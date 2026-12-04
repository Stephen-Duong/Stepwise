# StatRow

A key/value row for a character-sheet style summary: a small uppercase key with a plain-language subline, and a big blue number.

## Use
- Stack rows inside a Window (usually `player.sav` with a dark bar). Rows are split by 2px dotted blue-l rules; the last has none.
- `.k`: 11px uppercase game term (PARTY SIZE, PIPELINE SPEED). `.k small`: what it means in real terms ("11 Dev + 4 QA", "1 hour → 5 minutes").
- `.v`: `stat-value` in blue, short: 15, -87%, 12×, 7,000+.
- Every number must be real and match the body copy.
