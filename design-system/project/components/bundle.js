/* DNT Pixel — window.DNTPixel: 8-bit icon sprites and small helpers. No dependencies. */
window.DNTPixel = (function () {
  /* One string per row; k = ink, b = blue, l = blue-l, w = white, "." = transparent. */
  var SPRITES = {"computer":[".kkkkkkkkkk.",".kbbbbbbbbk.",".kbllllllbk.",".kbllllllbk.",".kbllllllbk.",".kbbbbbbbbk.",".kkkkkkkkkk.","....kkkk....","..kkkkkkkk..","..kwwwwwwk..","..kkkkkkkk.."],"user":["...kkkk...","..kllllk..","..kllllk..","..kllllk..","...kkkk...","..kbbbbk..",".kbbbbbbk.","kbbbbbbbbk","kbbbbbbbbk","kkkkkkkkkk"],"brief":["...kkkk...","...k..k...","kkkkkkkkkk","kbbbbbbbbk","kbbbbbbbbk","kkkkllkkkk","kbbbllbbbk","kbbbbbbbbk","kbbbbbbbbk","kkkkkkkkkk"],"trophy":["kkkkkkkkkk","kbllllllbk","kbllllllbk",".kllllllk.","..kllllk..","...kllk...","....kk....","....kk....","..kkkkkk..","..kbbbbk..","..kkkkkk.."],"bolt":[".....kkkk.","....kllk..","...kllk...","..kllkkkk.",".kllllllk.",".kkkkllk..","....kllk..","...kllk...","..kllk....","..kkk....."],"badge":[".kk....kk.",".kbk..kbk.","..kbkkbk..","...kkkk...","..kllllk..",".kllkkllk.",".klkbbklk.",".kllkkllk.","..kllllk..","...kkkk..."],"cap":["....kk....","..kkllkk..","kkllllllkk","kllllllllk",".kkllllkkk","..kkkkkk.k","..kbbbbk.k","..kbbbbk.k","...kkkk..k"],"cloud":["....kkkk....","...kllllk...",".kkllllllkk.","kllllllllllk","kllllllllllk","klllllllllbk",".kkkkkkkkkk."],"db":[".kkkkkkkk.","kllllllllk","kkllllllkk","kbkkkkkkbk","kbbbbbbbbk","kkbbbbbbkk","kbkkkkkkbk","kbbbbbbbbk","kkbbbbbbkk",".kkkkkkkk."],"code":[".........kk......","...kk....kk.kk...","..kk....kk...kk..",".kk.....kk....kk.","kk.....kk......kk",".kk....kk.....kk.","..kk..kk.....kk..","...kk.kk....kk...",".....kk.........."],"pulse":["....k......","....kk.....","...k.k.....","kkkk.k..kkk",".....k.k...",".....kk....","......k...."],"mail":["kkkkkkkkkk","kkllllllkk","klkllllklk","kllkllkllk","klllkklllk","kllllllllk","kkkkkkkkkk"],"phone":[".kkkkkk.",".kbbbbk.",".kllllk.",".kllllk.",".kllllk.",".kllllk.",".kbbbbk.",".kbkkbk.",".kbbbbk.",".kkkkkk."],"pin":["..kkkk..",".kllllk.","kllkkllk","kllkkllk","kllllllk",".kllllk.","..kllk..","...kk..."],"star":["...k...","..kbk..","kkkbkkk",".kbbbk.",".kbkbk.",".k...k."],"heart":[".kk...kk.","kbbk.kbbk","kbbbkbbbk","kbbbbbbbk",".kbbbbbk.","..kbbbk..","...kbk...","....k...."],"spark":["...k...","...k...","..kbk..","kkbbbkk","..kbk..","...k...","...k..."]};
  var CLS = { k: "pk", b: "pb", l: "pl", w: "pw" };
  function sprite(name) {
    var rows = SPRITES[name]; if (!rows) return "";
    var w = Math.max.apply(null, rows.map(function (r) { return r.length; })), h = rows.length, rects = "";
    rows.forEach(function (row, y) {
      var x = 0;
      while (x < row.length) {
        var c = row[x]; if (!CLS[c]) { x++; continue; }
        var n = 1; while (row[x + n] === c) n++;
        rects += "<rect class=\"" + CLS[c] + "\" x=\"" + x + "\" y=\"" + y + "\" width=\"" + n + "\" height=\"1\"/>";
        x += n;
      }
    });
    return "<svg viewBox=\"0 0 " + w + " " + h + "\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">" + rects + "</svg>";
  }
  /* Fill every [data-px="name"] element under root with its sprite. */
  function mountIcons(root) {
    (root || document).querySelectorAll("[data-px]").forEach(function (el) {
      var s = sprite(el.getAttribute("data-px")); if (s) el.innerHTML = s;
    });
  }
  /* Duplicate a marquee run so translateX(-50%) loops seamlessly. */
  function loopMarquee(el) { if (el && !el.dataset.looped) { el.innerHTML += el.innerHTML; el.dataset.looped = "1"; } }
  return { SPRITES: SPRITES, names: Object.keys(SPRITES), sprite: sprite, mountIcons: mountIcons, loopMarquee: loopMarquee };
})();
