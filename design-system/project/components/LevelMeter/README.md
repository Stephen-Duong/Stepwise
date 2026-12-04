# LevelMeter

Five square blocks, filled blue up to the level, like a game health bar.

## Use
- `.blocks` with five `<i>`; add `.on` to the filled ones, left to right.
- Always pair it with a text level beside it (Native, N3 Level, Intermediate) and give the meter `role="img"` + `aria-label="3 of 5"`: the blocks alone carry no words.
- Five steps only. For continuous progress use ProgressBar.
