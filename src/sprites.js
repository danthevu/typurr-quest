// Pixel art drawn from tiny text grids. Each char is a palette key; '.' is empty.
// Most sprites get an automatic dark outline.

const CAT = [
  '..o..........o..',
  '.obo........obo.',
  '.obpo......opbo.',
  '.obbboooooobbbo.',
  'obbbbbbddbbbbbbo',
  'obdbbbbddbbbbdbo',
  'obbwebbbbbbwebbo',
  'obbeebbbbbbeebbo',
  'obbbbblpplbbbbbo',
  '.obbbbllllbbbbo.',
  '..oobbbbbbbboo..',
  '...obllllllbo...',
  '..obbllllllbbo.o',
  '..obbllllllbbobo',
  '..obdbbbbbbdbbo.',
  '..oolloooolloo..',
];

const HAT_ART = {
  party: ['.......yy.......', '.......pp.......', '......pccp......', '......pppp......', '.....cccccc.....', '.....pppppp.....', '....cccccccc....', '....pppppppp....', '...pppppppppp...'],
  bow: ['', '', '', '', '', '', '...........p.p..', '...........ppp..', '...........p.p..'],
  beanie: ['', '.......ww.......', '.......ww.......', '.....cccccc.....', '....cccccccc....', '...cccccccccc...', '...cccccccccc...', '...wwwwwwwwww...', '...wwwwwwwwww...'],
  flower: ['', '', '', '', '', '', '', '...pgyrgpyrgp...', '...gggggggggg...'],
  top: ['', '', '.....kkkkkk.....', '.....kkkkkk.....', '.....kkkkkk.....', '.....kkkkkk.....', '.....rrrrrr.....', '.....kkkkkk.....', '...kkkkkkkkkk...'],
  chef: ['', '....wwwwwwww....', '...wwwwwwwwww...', '...wwwwwwwwww...', '....wwwwwwww....', '.....wwwwww.....', '.....wwwwww.....', '.....gggggg.....', '.....wwwwww.....'],
  viking: ['', '', '', 'l..............l', 'l..............l', '.l...ssssss...l.', '..llssssssssll..', '....ssssssss....', '...yyyyyyyyyy...'],
  wizard: ['..........v.....', '.........vv.....', '........vvv.....', '.......vvvv.....', '......vvyvv.....', '.....vvvvvv.....', '.....vvvvvv.....', '.....vyvvvv.....', '..vvvvvvvvvvvv..'],
  pirate: ['', '', '', '....kkkkkkkk....', '...kkkkkkkkkk...', '...kkkkwkkkkk...', '...kkkkkkkkkk...', '.kkkkkkkkkkkkkk.', '.yyyyyyyyyyyyyy.'],
  crown: ['', '', '', '', '....y..yy..y....', '....yy.yy.yy....', '....yyyyyyyy....', '....yryyyyry....', '....yyyyyyyy....'],
  halo: ['', '', '....rrrrrrrr....', '...r........r...', '....rrrrrrrr....', '', '', '', ''],
};
const HAT_PAL = { y: '#f7c948', r: '#e94b5b', p: '#ff8fb1', c: '#5ec8e5', v: '#8e6bd8', k: '#2b2b3a', w: '#ffffff', g: '#b8b8c8', s: '#c9ced6', l: '#f3e3b5' };

const ENEMY = {
  mouse: { pal: { g: '#b9b4c4', l: '#e6e1ee', p: '#ff9eb5', k: '#2b2b3a', t: '#ff9eb5' }, rows: [
    '', '', '', '', '',
    '....gg..........',
    '...gppg.........',
    '...gppgggg......',
    '..gggggggggg....',
    '.gkgggggggggg...',
    'pggggggggggggg..',
    '.gllgggggggggg..',
    '..gggggggggggg.t',
    '...pp....pp..tt.',
    '', ''] },
  dustbunny: { pal: { g: '#a8a4b0', l: '#d6d2dc', k: '#2b2b3a', w: '#ffffff', p: '#ff9eb5' }, rows: [
    '', '',
    '.....g....g.....',
    '....glg..glg....',
    '....glg..glg....',
    '....gg....gg....',
    '...g.gggggg.g...',
    '..gggggggggggg..',
    '.gggkkggggkkggg.',
    'g.ggkwggggkwgg.g',
    '.ggggggppgggggg.',
    'gggggggggggggggg',
    '.gglgggggggglgg.',
    '..gggggggggggg..',
    '.g.g.gggggg.g.g.', ''] },
  vacuum: { pal: { s: '#c9ced6', k: '#4a4a5a', r: '#ff4d6d', c: '#5ec8e5', y: '#f7c948' }, rows: [
    '', '', '', '',
    '.......r........',
    '.......k........',
    '...ssssssssss...',
    '.sskksssssskkss.',
    'ssssccssssccssss',
    'sssskcsssskcssss',
    'kkkkkkkkkkkkkkkk',
    'krkkkkkkkkkkkkrk',
    '.kkkkkkkkkkkkkk.',
    '..yy........yy..', '', ''] },
  squirrel: { pal: { b: '#b0703a', d: '#8a5228', l: '#f0d2a8', k: '#2b2b3a' }, rows: [
    '',
    '...........dd...',
    '..........dddd..',
    '.........dddddd.',
    '..b.b...dddlddd.',
    '.bbbbb..ddlldddd',
    'bkbbbb...dddddd.',
    'bbbbbb....ddddd.',
    '.lbbbbb...ddddd.',
    '..llbbbb.ddddd..',
    '..lllbbbbdddd...',
    '..llbbbbbddd....',
    '...bbbbbbdd.....',
    '...bb..bb.......', '', ''] },
  bird: { pal: { b: '#6fa8dc', d: '#4a7fb5', l: '#f4e7d0', y: '#f7a13a', k: '#2b2b3a' }, rows: [
    '', '', '', '',
    '.....bbbb.......',
    '....bbbbbb......',
    '...bkbbbbbb.....',
    '..yybbbbbbbb....',
    '...llbbddddbb...',
    '...lllbbddddbbbb',
    '....lllbbbbbbb..',
    '.....llbbbbb....',
    '......y..y......', '', '', ''] },
  dog: { pal: { b: '#c98b4e', d: '#6e4526', w: '#fbf3e6', k: '#2b2b3a' }, rows: [
    '', '',
    '....bbbbb.......',
    '...bbbbbbb......',
    '..bkbbbbbdd.....',
    '.wwbbbbbbddd....',
    'kwwwbbbbbddd....',
    '.wwwwbbbbddd....',
    '..wwbbbbbbbbbbb.',
    '...bbbbbbbbbbbbw',
    '...wbbbbbbbbbb.w',
    '...wwbbbbbbbbb..',
    '...ww..ww..ww...',
    '...ww..ww..ww...', '', ''] },
  frog: { pal: { g: '#6cc070', l: '#c8eab0', k: '#2b2b3a', w: '#ffffff', r: '#c94a5a' }, rows: [
    '', '', '', '', '',
    '...ww......ww...',
    '..wkkw....wkkw..',
    '..gwwggggggwwg..',
    '.gggggggggggggg.',
    '.grrrrrrrrrrrrg.',
    '.gglllllllllggg.',
    'gggllllllllllggg',
    'gg.gggggggggg.gg',
    'ggg..........ggg', '', ''] },
  bee: { pal: { y: '#f7c948', k: '#2b2b3a', w: '#dff3ff' }, rows: [
    '', '', '',
    '.....ww.ww......',
    '....wwwwwww.....',
    '.....wwwww......',
    '...yykyykyy.....',
    '..ykyykyykyy....',
    '.kyyykyykyyyk...',
    '..yykyykyykyy...',
    '...yykyykyy.....',
    '...........k....', '', '', '', ''] },
  goose: { pal: { w: '#fbfbf6', g: '#c9c9d4', y: '#f39c38', k: '#2b2b3a' }, rows: [
    '',
    '...www..........',
    '..wwwww.........',
    'yyykwww.........',
    '...wwww.........',
    '....www.........',
    '....www.........',
    '....www.........',
    '....wwwwwwww....',
    '...wwwwgggggww..',
    '...wwwwwggggwwww',
    '....wwwwwwwwwww.',
    '.....wwwwwwww...',
    '.......y..y.....',
    '......yy.yy.....', ''] },
  owl: { pal: { b: '#8a6448', w: '#f6ead8', y: '#f7c948', k: '#2b2b3a', r: '#f39c38', l: '#d8b894' }, rows: [
    '', '',
    '..b..........b..',
    '..bb........bb..',
    '..bbbbbbbbbbbb..',
    '.bwwwwbbbbwwwwb.',
    '.bwyykwbbwkyywb.',
    '.bwyyywrrwyyywb.',
    '.bbwwwbrrbwwwbb.',
    '.bbbbbbbbbbbbbb.',
    'bbbllllllllllbbb',
    'bbblblblblblbbbb',
    '.bbbllllllllbbb.',
    '..bbbbbbbbbbbb..',
    '....yy....yy....', ''] },
  cucumber: { pal: { g: '#5fae5a', d: '#2f6b33', l: '#a8dc8f', k: '#2b2b3a', w: '#ffffff' }, rows: [
    '', '',
    '.......dd.......',
    '......dggd......',
    '......gggg......',
    '.....gglggg.....',
    '.....wkgwkg.....',
    '.....gggggg.....',
    '.....gdddgg.....',
    '.....glgggg.....',
    '.....gggglg.....',
    '.....glgggg.....',
    '.....gggggg.....',
    '......gggg......',
    '.......dd.......', ''] },
  spray: { pal: { r: '#e94b5b', w: '#f4f8fb', c: '#7fd0ea', k: '#2b2b3a' }, rows: [
    '',
    '......rrrr......',
    '...rrrrrrr......',
    '......rrrr......',
    '.......rr.r.....',
    '.......rr..r....',
    '......wwww......',
    '.....wwwwww.....',
    '.....wkwwkw.....',
    '.....wccccw.....',
    '.....cccccc.....',
    '.....cckkcc.....',
    '.....cccccc.....',
    '.....cccccc.....',
    '.....wwwwww.....', ''] },
  bathtub: { pal: { w: '#f8fbfd', s: '#aab3bf', l: '#bfe6f5', c: '#e6f7ff', k: '#2b2b3a' }, rows: [
    '', '',
    '.sss............',
    '..sss.....l..l..',
    '..s.s....lll.lll',
    '....c...l.l.l.l.',
    '.cllllllllllllc.',
    'wwwwwwwwwwwwwwww',
    'wwwkkwwwwwwkkwww',
    'wwwkkwwwwwwkkwww',
    'wwwwwwkkkkwwwwww',
    '.wwwwwwwwwwwwww.',
    '..wwwwwwwwwwww..',
    '..s..........s..', '', ''] },
  reddot: { outline: false, pal: { r: '#ff2d55', p: '#ffb3c4', w: '#ffffff' }, rows: [
    '', '', '', '', '',
    '......pppp......',
    '.....prrrrp.....',
    '....prrrrrrp....',
    '....prrwrrrp....',
    '....prrrrrrp....',
    '.....prrrrp.....',
    '......pppp......', '', '', '', ''] },
};

const ICONS = {
  fish: { pal: { b: '#7fb2d9', l: '#d6ecfa', k: '#2b2b3a' }, rows: ['..........', '...bbbb..b', '..bbbbbbbb', '.bkbbllbb.', '.bbbllbbbb', '..bbbbbbbb', '...bbbb..b', '..........'] },
  salmon: { pal: { b: '#ff8a65', l: '#ffd2c2', k: '#2b2b3a' }, rows: ['..........', '...bbbb..b', '..bbbbbbbb', '.bkbbllbb.', '.bbbllbbbb', '..bbbbbbbb', '...bbbb..b', '..........'] },
  catnip: { pal: { g: '#5fbf6a', l: '#2f7a3b' }, rows: ['....g.....', '...ggg....', '..ggggg.g.', '..gglgggg.', '.ggglgggg.', '..gglggg..', '....l.....', '....l.....'] },
  yarn: { pal: { r: '#e95b7b', l: '#ffc2d1' }, rows: ['...rrrr...', '..rrllrr..', '.rrlrrlrr.', '.rlrrlrrr.', '.rrrlrrlr.', '.rrlrrlrr.', '..rrllrr..', '...rrrr..l'] },
  feather: { pal: { w: '#ffffff', c: '#6fa8dc' }, rows: ['.......ww.', '......wwc.', '.....wwcw.', '....wwcww.', '...wwcww..', '..wwcww...', '..wcww....', '.c........'] },
  coin: { pal: { y: '#f7c948', d: '#d19a1c' }, rows: ['...yyyy...', '..yyyyyy..', '.yyddyyyy.', '.yydyyyyy.', '.yydyyyyy.', '.yyddyyyy.', '..yyyyyy..', '...yyyy...'] },
};

const OUTLINE = '#3a2a24';
const cache = new Map();

function pad(rows, w) { return rows.map(r => (r || '').padEnd(w, '.')); }

// Draw rows onto ctx at (ox, oy) in pixel units.
function paint(ctx, rows, pal, ox, oy) {
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const c = row[x];
      if (c === '.' || c === ' ') continue;
      ctx.fillStyle = pal[c] || '#ff00ff';
      ctx.fillRect(ox + x, oy + y, 1, 1);
    }
  });
}

// Adds a 1px outline around opaque pixels of a small canvas.
function outline(src, color) {
  const w = src.width, h = src.height;
  const sctx = src.getContext('2d');
  const data = sctx.getImageData(0, 0, w, h).data;
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const o = out.getContext('2d');
  o.fillStyle = color;
  const op = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] > 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (op(x, y)) continue;
    if (op(x - 1, y) || op(x + 1, y) || op(x, y - 1) || op(x, y + 1)) o.fillRect(x, y, 1, 1);
  }
  o.drawImage(src, 0, 0);
  return out;
}

function scaleUp(src, scale, flip) {
  const c = document.createElement('canvas');
  c.width = src.width * scale; c.height = src.height * scale;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  if (flip) { ctx.translate(c.width, 0); ctx.scale(-1, 1); }
  ctx.drawImage(src, 0, 0, c.width, c.height);
  return c;
}

function cloneCanvas(c) {
  const n = document.createElement('canvas'); n.width = c.width; n.height = c.height;
  n.getContext('2d').drawImage(c, 0, 0); return n;
}

// Cat: 18 x 24 base (2px margin + 6 rows headroom for hats).
export function catCanvas(palette, hat, scale = 4, flip = false) {
  const key = `cat|${JSON.stringify(palette)}|${hat}|${scale}|${flip}`;
  if (!cache.has(key)) {
    const base = document.createElement('canvas'); base.width = 18; base.height = 24;
    const ctx = base.getContext('2d');
    paint(ctx, CAT, palette, 1, 7);
    let full = base;
    if (hat && HAT_ART[hat]) {
      const hc = document.createElement('canvas'); hc.width = 18; hc.height = 24;
      paint(hc.getContext('2d'), pad(HAT_ART[hat], 16), HAT_PAL, 1, 2);
      const ho = outline(hc, OUTLINE);
      full = document.createElement('canvas'); full.width = 18; full.height = 24;
      const f = full.getContext('2d'); f.drawImage(base, 0, 0); f.drawImage(ho, 0, 0);
    }
    cache.set(key, scaleUp(full, scale, flip));
  }
  return cloneCanvas(cache.get(key));
}

export function enemyCanvas(spriteId, palOverride = {}, scale = 4, crown = false) {
  const key = `en|${spriteId}|${JSON.stringify(palOverride)}|${scale}|${crown}`;
  if (!cache.has(key)) {
    const def = ENEMY[spriteId];
    const base = document.createElement('canvas'); base.width = 18; base.height = 18;
    const ctx = base.getContext('2d');
    paint(ctx, pad(def.rows, 16), { ...def.pal, ...palOverride }, 1, 1);
    if (crown) paint(ctx, pad(HAT_ART.crown.slice(4), 16), HAT_PAL, 1, 0);
    const done = def.outline === false ? base : outline(base, OUTLINE);
    cache.set(key, scaleUp(done, scale, false));
  }
  return cloneCanvas(cache.get(key));
}

export function hatCanvas(hat, scale = 4) {
  const key = `hat|${hat}|${scale}`;
  if (!cache.has(key)) {
    const c = document.createElement('canvas'); c.width = 18; c.height = 11;
    paint(c.getContext('2d'), pad(HAT_ART[hat], 16), HAT_PAL, 1, 1);
    cache.set(key, scaleUp(outline(c, OUTLINE), scale, false));
  }
  return cloneCanvas(cache.get(key));
}

export function iconCanvas(id, scale = 3) {
  const key = `icon|${id}|${scale}`;
  if (!cache.has(key)) {
    const def = ICONS[id];
    const c = document.createElement('canvas'); c.width = 12; c.height = 10;
    paint(c.getContext('2d'), def.rows, def.pal, 1, 1);
    cache.set(key, scaleUp(outline(c, OUTLINE), scale, false));
  }
  return cloneCanvas(cache.get(key));
}
