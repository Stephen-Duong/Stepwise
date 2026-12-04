# PixelIcon

8-bit sprites drawn from text grids and rendered as crisp SVG rects in the four system inks.

## Use
- Markup: `<span class="px-ico" data-px="trophy"></span>`, then call `DNTPixel.mountIcons(root)` once. Size it by width only (height follows): 14–18px inline with text, 30–34px in headers, 46–60px as card art.
- Available: computer, user, brief, trophy, bolt, badge, cap, cloud, db, code, pulse, mail, phone, pin, star, heart, spark (`DNTPixel.names`).
- Inks are classes bound to tokens: `.pk` ink, `.pb` blue, `.pl` blue-l, `.pw` white. Inside a Button, `.pk` follows the text colour.
- Static copies of every sprite are in the Icons asset group as SVG files with the inks baked in.

## Adding a sprite
Add a row-string array to `SPRITES` in `bundle.js`: one string per pixel row, `k` ink, `b` blue, `l` blue-l, `w` white, `.` transparent. Keep it under 17 pixels wide and outline the shape in ink.
