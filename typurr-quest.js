// Built by build.mjs from src/. Edit the files in src/, then run: node build.mjs
(function () {
'use strict';

// ---- data.js ----
// Static game data: breeds, zones, enemies, items, hats.

const BREEDS = {
  tabby: {
    name: 'Tabby', cls: 'Brawler',
    blurb: 'Hits 15% harder with every word.',
    palette: { b: '#f4a04a', d: '#c96a22', l: '#ffe3bf', e: '#2b2b3a', w: '#ffffff', p: '#ff9eb5', o: '#5b3326' },
    mods: { dmg: 1.15 },
  },
  siamese: {
    name: 'Siamese', cls: 'Mystic',
    blurb: 'Lands critical pounces far more often.',
    palette: { b: '#f5e9d6', d: '#6e5143', l: '#fffaf0', e: '#3a7bd5', w: '#ffffff', p: '#e8a0a8', o: '#3b2a22' },
    mods: { crit: 0.12 },
  },
  mainecoon: {
    name: 'Maine Coon', cls: 'Guardian',
    blurb: '30% more HP and shrugs off 20% of damage.',
    palette: { b: '#94704f', d: '#5c4330', l: '#e2cfb1', e: '#59a14a', w: '#ffffff', p: '#e89aa0', o: '#3a271b' },
    mods: { hp: 1.3, def: 0.8 },
  },
  tuxedo: {
    name: 'Tuxedo', cls: 'Rogue',
    blurb: 'Finds 30% more gold and more loot.',
    palette: { b: '#3b3b4a', d: '#26262f', l: '#f7f7f7', e: '#f2c94c', w: '#ffffff', p: '#ff9eb5', o: '#14141a' },
    mods: { gold: 1.3, loot: 0.12 },
  },
  calico: {
    name: 'Calico', cls: 'Bard',
    blurb: 'Learns fast: 20% bonus XP.',
    palette: { b: '#fbf7f0', d: '#e0893c', l: '#ffffff', e: '#2b2b3a', w: '#ffffff', p: '#ff9eb5', o: '#4a3326', c: '#3b3b4a' },
    mods: { xp: 1.2 },
  },
};

const ITEMS = {
  fish:    { name: 'Fish Snack', desc: 'Restores 35% HP.', price: 15, icon: 'fish' },
  salmon:  { name: 'Grand Salmon', desc: 'Restores all HP.', price: 45, icon: 'salmon' },
  catnip:  { name: 'Catnip', desc: 'Double damage for the rest of this fight.', price: 40, icon: 'catnip' },
  yarn:    { name: 'Yarn Ball', desc: 'Blocks the next 3 enemy hits.', price: 30, icon: 'yarn' },
  feather: { name: 'Lucky Feather', desc: '+50% XP from this fight.', price: 35, icon: 'feather' },
};

const HATS = {
  party:   { name: 'Party Hat', price: 80 },
  bow:     { name: 'Ribbon Bow', price: 60 },
  beanie:  { name: 'Cozy Beanie', price: 120 },
  flower:  { name: 'Flower Crown', price: 150 },
  top:     { name: 'Top Hat', price: 200 },
  chef:    { name: 'Chef Hat', price: null },     // boss drop
  viking:  { name: 'Viking Helm', price: null },
  wizard:  { name: 'Wizard Hat', price: 260 },
  pirate:  { name: 'Pirate Hat', price: null },
  crown:   { name: 'Royal Crown', price: null },
  halo:    { name: 'Laser Halo', price: null },
};

// Enemy templates. sprite = sprite id, pal = palette overrides.
const ENEMIES = {
  crumbMouse:  { name: 'Crumb Mouse', sprite: 'mouse' },
  pantryRat:   { name: 'Pantry Rat', sprite: 'mouse', pal: { g: '#9a7b62', l: '#d8c0a8' } },
  kingRat:     { name: 'King Rat', sprite: 'mouse', pal: { g: '#7d6a5e', l: '#cbb8a8' }, crown: true },

  dustBunny:   { name: 'Dust Bunny', sprite: 'dustbunny' },
  fluffPuff:   { name: 'Fluff Puff', sprite: 'dustbunny', pal: { g: '#c9b8d8', l: '#efe6f6' } },
  vacuum:      { name: 'Vac-o-Tron 3000', sprite: 'vacuum' },

  squirrel:    { name: 'Sneaky Squirrel', sprite: 'squirrel' },
  sparrow:     { name: 'Sassy Sparrow', sprite: 'bird', pal: { b: '#a57a52', d: '#7a5536', l: '#f1dcc0' } },
  beagle:      { name: 'Biscuit the Beagle', sprite: 'dog' },

  frog:        { name: 'Pond Frog', sprite: 'frog' },
  bee:         { name: 'Bumble Bee', sprite: 'bee' },
  goose:       { name: 'Grumpy Goose', sprite: 'goose' },

  alleyRat:    { name: 'Alley Rat', sprite: 'mouse', pal: { g: '#5e5a66', l: '#a9a3b3', p: '#d98c9a' } },
  crow:        { name: 'Shiny-Thief Crow', sprite: 'bird', pal: { b: '#34344a', d: '#22222f', l: '#57577a', y: '#e8b84a' } },
  bulldog:     { name: 'Brutus the Bulldog', sprite: 'dog', pal: { b: '#d6a46c', d: '#8a5a32', w: '#f6ead8' } },

  pigeon:      { name: 'Puffed Pigeon', sprite: 'bird', pal: { b: '#8b8fa8', d: '#6c6f88', l: '#b6a9c9' } },
  bat:         { name: 'Night Crow', sprite: 'bird', pal: { b: '#2d2a40', d: '#1b1928', l: '#4b4766', y: '#f0d070' } },
  owl:         { name: 'Old Night Owl', sprite: 'owl' },

  puppy:       { name: 'Bouncy Puppy', sprite: 'dog', pal: { b: '#e8c9a0', d: '#b78b5e' } },
  poodle:      { name: 'Prim Poodle', sprite: 'dog', pal: { b: '#f2f2f6', d: '#d9d0e6', w: '#ffffff' } },
  greatDane:   { name: 'Duke the Great Dane', sprite: 'dog', pal: { b: '#7d8592', d: '#4f5560', w: '#c9ced6' } },

  cucumber:    { name: 'Suspicious Cucumber', sprite: 'cucumber' },
  spray:       { name: 'Spray Bottle', sprite: 'spray' },
  bathtub:     { name: 'The Bathtub', sprite: 'bathtub' },

  speck:       { name: 'Laser Speck', sprite: 'reddot', pal: { r: '#ff4d6d' }, glow: true },
  greenSpeck:  { name: 'Green Glimmer', sprite: 'reddot', pal: { r: '#3ddc84', p: '#b8f5d0' }, glow: true },
  redDot:      { name: 'THE RED DOT', sprite: 'reddot', glow: true },
};

// Zones in order. keys = letters that must be learned to enter.
// feature: extra character classes the text uses in this zone (keybr's later stages).
const ZONES = [
  { id: 'kitchen',  name: 'The Kitchen',     bg: 'kitchen',  keys: 6,  enemies: ['crumbMouse', 'pantryRat'], boss: 'kingRat', reward: 'chef',
    desc: 'Crumbs everywhere and something is nibbling the cheese.' },
  { id: 'living',   name: 'Living Room',     bg: 'living',   keys: 10, enemies: ['dustBunny', 'fluffPuff'], boss: 'vacuum', reward: 'beanie',
    desc: 'The dust bunnies are organizing. The vacuum awakens.' },
  { id: 'backyard', name: 'The Backyard',    bg: 'backyard', keys: 14, enemies: ['squirrel', 'sparrow'], boss: 'beagle', reward: 'flower',
    desc: 'Squirrels taunt from the fence. A beagle guards the gate.' },
  { id: 'pond',     name: 'Garden Pond',     bg: 'pond',     keys: 18, enemies: ['frog', 'bee'], boss: 'goose', reward: 'party',
    desc: 'Lily pads, buzzing bees and one very grumpy goose.' },
  { id: 'alley',    name: 'Back Alley',      bg: 'alley',    keys: 22, enemies: ['alleyRat', 'crow'], boss: 'bulldog', reward: 'pirate',
    desc: 'Tough streets. Brutus runs this block.' },
  { id: 'rooftops', name: 'Moonlit Rooftops', bg: 'rooftops', keys: 26, enemies: ['pigeon', 'bat'], boss: 'owl', reward: 'viking',
    desc: 'Every letter learned. The Night Owl awaits on the chimney.' },
  { id: 'dogpark',  name: 'The Dog Park',    bg: 'dogpark',  keys: 26, feature: ['caps'], enemies: ['puppy', 'poodle'], boss: 'greatDane', reward: 'top',
    desc: 'Capital letters join the fight. Hold Shift and stay brave.' },
  { id: 'bath',     name: 'Bath Day',        bg: 'bath',     keys: 26, feature: ['caps', 'punct'], enemies: ['cucumber', 'spray'], boss: 'bathtub', reward: 'crown',
    desc: 'Punctuation, cucumbers and the dreaded bathtub.' },
  { id: 'laser',    name: 'Laser Dimension', bg: 'laser',    keys: 26, feature: ['caps', 'punct', 'nums'], enemies: ['speck', 'greenSpeck'], boss: 'redDot', reward: 'halo',
    desc: 'Numbers too. Catch the Red Dot at last.' },
];

const KILLS_FOR_BOSS = 5;

function zoneIndex(id) { return ZONES.findIndex(z => z.id === id); }

// Enemy stats scale with the zone.
function enemyStats(zoneIdx, isBoss) {
  const z = zoneIdx;
  const expectedAtk = 5 + 1.5 * (3 * z);
  let hp = Math.round(expectedAtk * 14 * (0.9 + Math.random() * 0.2));
  let atk = 3 + 2 * z;
  let xp = 14 + 10 * z;
  let gold = 6 + 5 * z;
  if (isBoss) { hp = Math.round(hp * 2.6); atk = Math.round(atk * 1.3); xp *= 5; gold *= 6; }
  return { hp, maxHp: hp, atk, xp, gold };
}

function xpToNext(level) { return 50 + 30 * (level - 1) + 6 * (level - 1) ** 2; }
function catMaxHp(level, breed) { return Math.round((50 + 8 * (level - 1)) * (BREEDS[breed]?.mods.hp || 1)); }
function catAtk(level) { return 5 + 1.5 * (level - 1); }


// ---- corpus.js ----
// Original training text for the letter model. The game never shows these
// sentences; it only learns which letters tend to follow which, then invents
// new practice words from those patterns.
const CORPUS = `
the little cat woke before the sun and stretched each paw in turn while the house was still quiet
she padded across the kitchen tiles and listened for the tiny scratching sound behind the bread box
a mouse had been stealing crumbs for three nights and tonight she meant to settle the matter
her whiskers twitched as she crept along the counter past the kettle and the bowl of green apples
the mouse froze under the toaster and the two of them stared at each other for a long moment
then the mouse darted toward the pantry and the chase began with a clatter of spoons and lids
in the living room the dust gathered into soft gray creatures that rolled under the sofa whenever someone walked by
the cat had never trusted them and she trusted the humming machine that ate them even less
every morning it woke with a beep and wandered the floor bumping into chairs and grumbling to itself
outside the back door the garden stretched toward a wooden fence where squirrels practiced their insults
they chattered from the branches and dropped acorn shells on her head and laughed when she looked up
beyond the fence lived a beagle named biscuit who barked at the mail and the wind and his own reflection
the pond at the bottom of the garden was home to frogs who sang all evening and bees who worked all day
a goose patrolled the water with her neck held high and honked at anything that moved too quickly
the alley behind the shops was darker and colder and the rats there were bigger and bolder than any mouse
crows watched from the gutters with clever eyes looking for anything shiny to carry away
at night the rooftops turned silver under the moon and an old owl kept watch from the tallest chimney
the cat climbed higher each night learning every path between the tiles and every warm spot near the vents
she practiced her pounce on fallen leaves and her patience by waiting for hours beside a single quiet hole
when she finally caught the bright red dot that danced across the wall it simply vanished between her paws
she decided that some mysteries were better left unsolved and curled up in a patch of afternoon light
the neighbors said she was the bravest cat on the street though she mostly slept and asked for dinner
travelers who passed through town would stop to watch her leap from the wall to the window ledge
her friends included a slow turtle a nervous hen and a wise old dog who no longer barked at anyone
together they planned journeys to distant places where the fish were large and the blankets were warm
each quest began with a nap and ended with a story told beside the fire while the rain tapped the glass
the grand adventure required courage and kindness and a little bit of mischief at exactly the right moment
she learned that every journey is just a long string of small steps taken one after another
when winter came the house filled with the smell of baking bread and warm milk and cinnamon
the children built forts from cushions and the cat claimed the highest tower as her royal throne
she judged their games with half closed eyes and approved of almost everything except the vacuum
in spring the windows opened and a thousand new smells drifted in from the gardens down the lane
`;


// ---- keys.js ----
// Adaptive key learning: track per-key speed, pick a focus key, unlock new keys.
const LETTER_ORDER = 'enitrlsauodychgmpbkvwfzxqj'.split('');
const START_KEYS = 6;

function newKeyStats() {
  const stats = {};
  for (const k of LETTER_ORDER) stats[k] = { time: null, samples: 0, hits: 0, misses: 0, best: 0 };
  return stats;
}

// ms per keystroke -> words per minute (5 chars per word)
function keyWpm(st) { return st && st.time ? 12000 / st.time : 0; }
function confidence(st, target) { return keyWpm(st) / target; }

function unlockedLetters(state) { return LETTER_ORDER.slice(0, state.keys.unlocked); }

// The weakest learned key below target speed. New keys start at the bottom.
function focusKey(state) {
  const target = state.settings.targetWpm;
  let best = null, bestConf = Infinity;
  for (const k of unlockedLetters(state)) {
    const c = confidence(state.keys.stats[k], target);
    if (c < 1 && c < bestConf) { bestConf = c; best = k; }
  }
  return best;
}

// samples: { key: [ms, ms, ...] }, misses: { key: n }, hits: { key: n }
// Returns the list of newly unlocked letters (0 or 1).
function applyLesson(state, samples, hits, misses) {
  const stats = state.keys.stats;
  for (const k of Object.keys(stats)) {
    const st = stats[k];
    st.hits += hits[k] || 0;
    st.misses += misses[k] || 0;
    const arr = samples[k];
    if (!arr || !arr.length) continue;
    const avg = arr.reduce((a, b) => a + b, 0) / arr.length;
    st.time = st.time == null ? avg : st.time * 0.65 + avg * 0.35;
    st.samples += arr.length;
    st.best = Math.max(st.best || 0, keyWpm(st));
  }
  const newly = [];
  if (state.keys.unlocked < LETTER_ORDER.length) {
    const target = state.settings.targetWpm;
    const all = unlockedLetters(state).every(k => stats[k].samples >= 8 && confidence(stats[k], target) >= 1);
    if (all) {
      newly.push(LETTER_ORDER[state.keys.unlocked]);
      state.keys.unlocked++;
    }
  }
  return newly;
}


// ---- textgen.js ----
// Invents pronounceable practice words from a letter model, using only the
// keys the player has learned, and leaning on the focus key.

const model = new Map(); // context (2 chars) -> Map(next char -> count)
const realWords = new Set();

(function build() {
  for (const w of CORPUS.split(/\s+/)) {
    if (!w) continue;
    realWords.add(w);
    const s = '^^' + w + '$';
    for (let i = 2; i < s.length; i++) {
      const ctx = s.slice(i - 2, i), ch = s[i];
      if (!model.has(ctx)) model.set(ctx, new Map());
      const m = model.get(ctx);
      m.set(ch, (m.get(ch) || 0) + 1);
    }
  }
})();

function pick(cands) {
  let total = 0;
  for (const [, w] of cands) total += w;
  let r = Math.random() * total;
  for (const [c, w] of cands) { r -= w; if (r <= 0) return c; }
  return cands[cands.length - 1][0];
}

function genWord(allowed, focus, minLen = 3, maxLen = 8) {
  for (let tries = 0; tries < 40; tries++) {
    let ctx = '^^', w = '';
    for (;;) {
      const m = model.get(ctx);
      const cands = [];
      if (m) {
        for (const [ch, c] of m) {
          if (ch === '$') { if (w.length >= minLen) cands.push([ch, c * (w.length >= maxLen - 1 ? 50 : 1)]); }
          else if (allowed.has(ch) && w.length < maxLen) cands.push([ch, ch === focus ? c * 3 : c]);
        }
      }
      // fall back to a looser context (last char only) so small alphabets still work
      if (!cands.length && w.length < maxLen) {
        const last = ctx[1];
        for (const [k, mm] of model) {
          if (k[1] !== last) continue;
          for (const [ch, c] of mm) {
            if (ch !== '$' && allowed.has(ch)) cands.push([ch, c]);
            else if (ch === '$' && w.length >= minLen) cands.push([ch, c]);
          }
        }
      }
      if (!cands.length) break;
      const ch = pick(cands);
      if (ch === '$') return w;
      w += ch;
      ctx = ctx[1] + ch;
    }
  }
  // last resort: random letters
  const arr = [...allowed];
  let w = focus || '';
  while (w.length < 4) w += arr[Math.floor(Math.random() * arr.length)];
  return w;
}

function numberToken() {
  const r = Math.random();
  if (r < 0.4) return String(Math.floor(Math.random() * 100));
  if (r < 0.7) return String(1900 + Math.floor(Math.random() * 130));
  if (r < 0.85) return `${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 10)}`;
  return String(Math.floor(Math.random() * 1000));
}

const END_PUNCT = ['.', '.', '.', ',', ',', ',', '?', '!', ';', ':'];

// opts: { letters: [...], focus, caps, punct, nums, length }
function generateLine(opts) {
  const allowed = new Set(opts.letters);
  const focus = opts.focus;
  const target = opts.length || 48;
  const words = [];
  let len = 0, prev = '', sentenceStart = true;
  const reals = [...realWords].filter(w => w.length >= 2 && [...w].every(c => allowed.has(c)));
  while (len < target) {
    let w;
    if (opts.nums && Math.random() < 0.12) {
      w = numberToken();
    } else {
      for (let i = 0; i < 6; i++) {
        if (reals.length > 10 && Math.random() < 0.25) w = reals[Math.floor(Math.random() * reals.length)];
        else w = genWord(allowed, focus);
        if (w !== prev && (!focus || w.includes(focus) || Math.random() < 0.35)) break;
      }
      if (opts.caps && (sentenceStart && opts.punct || Math.random() < 0.18)) w = w[0].toUpperCase() + w.slice(1);
    }
    sentenceStart = false;
    if (opts.punct && Math.random() < 0.3) {
      const r = Math.random();
      if (r < 0.12) w = `"${w}"`;
      else if (r < 0.2) w = `(${w})`;
      else if (r < 0.28) w = `${w}'s`;
      else if (r < 0.34) w = `${w}-`;
      else {
        const p = END_PUNCT[Math.floor(Math.random() * END_PUNCT.length)];
        w += p;
        if ('.?!'.includes(p)) sentenceStart = true;
      }
      if (w.endsWith('-') && /\d/.test(w)) w = w.slice(0, -1);
      if (w.endsWith('-')) { w += genWord(allowed, focus, 2, 5); }
    }
    words.push(w);
    prev = w;
    len += w.length + 1;
  }
  return words.join(' ');
}


// ---- save.js ----


const KEY = 'typurr-quest-save-v1';

function freshState(name, breed) {
  const zones = {};
  for (const z of ZONES) zones[z.id] = { kills: 0, bossBeaten: false };
  return {
    version: 1,
    cat: { name, breed, level: 1, xp: 0, gold: 20, hat: null },
    inventory: { fish: 3, salmon: 0, catnip: 1, yarn: 1, feather: 0 },
    hats: [],
    keys: { unlocked: START_KEYS, stats: newKeyStats() },
    zones,
    currentZone: 'kitchen',
    history: [],
    totals: { lessons: 0, chars: 0, errors: 0, timeMs: 0, kills: 0, bosses: 0 },
    settings: { sound: true, targetWpm: 35, caps: false, punct: false, nums: false },
  };
}

// Checks a save object and fills in anything missing. Returns null if it is not a save.
function normalizeState(s) {
  if (!s || typeof s !== 'object' || s.version !== 1) return null;
  if (!s.cat || typeof s.cat.name !== 'string' || !BREEDS[s.cat.breed]) return null;
  if (!s.keys || !s.keys.stats || !Number.isInteger(s.keys.unlocked)) return null;
  const base = freshState(s.cat.name, s.cat.breed);
  const out = { ...base, ...s };
  out.cat = { ...base.cat, ...s.cat };
  out.inventory = { ...base.inventory, ...(s.inventory || {}) };
  out.hats = Array.isArray(s.hats) ? s.hats.filter(h => HATS[h]) : [];
  if (out.cat.hat && !out.hats.includes(out.cat.hat)) out.cat.hat = null;
  out.keys = { unlocked: Math.min(26, Math.max(START_KEYS, s.keys.unlocked)), stats: { ...base.keys.stats, ...s.keys.stats } };
  out.zones = { ...base.zones };
  for (const z of ZONES) if (s.zones && s.zones[z.id]) out.zones[z.id] = { ...base.zones[z.id], ...s.zones[z.id] };
  out.history = Array.isArray(s.history) ? s.history : [];
  out.totals = { ...base.totals, ...(s.totals || {}) };
  out.settings = { ...base.settings, ...(s.settings || {}) };
  return out;
}

function loadState() {
  try { return normalizeState(JSON.parse(localStorage.getItem(KEY))); } catch { return null; }
}

const CODE_PREFIX = 'TYPURR1:';

function exportCode(state) {
  const bytes = new TextEncoder().encode(JSON.stringify(state));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return CODE_PREFIX + btoa(bin);
}

// Accepts a save code or raw save JSON. Returns a checked save or null.
function parseSave(text) {
  try {
    text = String(text).trim();
    let json = text;
    if (text.startsWith(CODE_PREFIX)) {
      const bin = atob(text.slice(CODE_PREFIX.length).replace(/\s+/g, ''));
      json = new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
    }
    return normalizeState(JSON.parse(json));
  } catch { return null; }
}

function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}

function clearState() { localStorage.removeItem(KEY); }


// ---- audio.js ----
// Tiny synthesized sound effects (no audio files needed).
let ctx = null;
let enabled = true;

function setSound(on) { enabled = on; }

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, { type = 'square', vol = 0.05, to = null, delay = 0 } = {}) {
  const a = ac(), t = a.currentTime + delay;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.02);
}

function noise(dur, { vol = 0.08, filter = 'highpass', freq = 1500, delay = 0 } = {}) {
  const a = ac(), t = a.currentTime + delay;
  const buf = a.createBuffer(1, Math.floor(a.sampleRate * dur), a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource(); src.buffer = buf;
  const f = a.createBiquadFilter(); f.type = filter; f.frequency.value = freq;
  const g = a.createGain();
  g.gain.setValueAtTime(vol, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(a.destination);
  src.start(t);
}

function meow(pitch = 1, delay = 0) {
  const a = ac(), t = a.currentTime + delay;
  const o = a.createOscillator(), f = a.createBiquadFilter(), g = a.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(420 * pitch, t);
  o.frequency.linearRampToValueAtTime(720 * pitch, t + 0.12);
  o.frequency.linearRampToValueAtTime(480 * pitch, t + 0.42);
  f.type = 'bandpass'; f.Q.value = 3;
  f.frequency.setValueAtTime(700, t);
  f.frequency.linearRampToValueAtTime(1900, t + 0.14);
  f.frequency.linearRampToValueAtTime(800, t + 0.42);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.12, t + 0.05);
  g.gain.linearRampToValueAtTime(0.08, t + 0.3);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
  o.connect(f).connect(g).connect(a.destination);
  o.start(t); o.stop(t + 0.5);
}

const run = fn => (...args) => { if (!enabled) return; try { fn(...args); } catch { /* audio not available */ } };

const sfx = {
  key: run(() => tone(900 + Math.random() * 300, 0.025, { vol: 0.012 })),
  error: run(() => tone(160, 0.14, { type: 'sawtooth', vol: 0.04, to: 90 })),
  hit: run(() => { noise(0.07, { vol: 0.06 }); tone(320, 0.08, { vol: 0.03, to: 140 }); }),
  crit: run(() => { noise(0.1, { vol: 0.08 }); tone(660, 0.12, { vol: 0.04, to: 1320 }); }),
  hurt: run(() => { noise(0.18, { vol: 0.07, freq: 3000 }); tone(220, 0.15, { type: 'triangle', vol: 0.05, to: 110 }); }),
  block: run(() => tone(1200, 0.08, { type: 'triangle', vol: 0.05 })),
  meow: run((p = 1) => meow(p)),
  coin: run(() => { tone(988, 0.08, { vol: 0.04 }); tone(1319, 0.18, { vol: 0.04, delay: 0.08 }); }),
  heal: run(() => [523, 659, 784].forEach((f, i) => tone(f, 0.15, { type: 'triangle', vol: 0.05, delay: i * 0.07 }))),
  victory: run(() => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.18, { vol: 0.045, delay: i * 0.1 })); meow(1.1, 0.5); }),
  levelup: run(() => [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.14, { type: 'triangle', vol: 0.06, delay: i * 0.07 }))),
  unlock: run(() => [784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.25, { type: 'sine', vol: 0.07, delay: i * 0.09 }))),
  defeat: run(() => { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.25, { type: 'triangle', vol: 0.05, delay: i * 0.15 })); }),
  click: run(() => tone(660, 0.04, { vol: 0.03 })),
};


// ---- sprites.js ----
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
function catCanvas(palette, hat, scale = 4, flip = false) {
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

function enemyCanvas(spriteId, palOverride = {}, scale = 4, crown = false) {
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

function hatCanvas(hat, scale = 4) {
  const key = `hat|${hat}|${scale}`;
  if (!cache.has(key)) {
    const c = document.createElement('canvas'); c.width = 18; c.height = 11;
    paint(c.getContext('2d'), pad(HAT_ART[hat], 16), HAT_PAL, 1, 1);
    cache.set(key, scaleUp(outline(c, OUTLINE), scale, false));
  }
  return cloneCanvas(cache.get(key));
}

function iconCanvas(id, scale = 3) {
  const key = `icon|${id}|${scale}`;
  if (!cache.has(key)) {
    const def = ICONS[id];
    const c = document.createElement('canvas'); c.width = 12; c.height = 10;
    paint(c.getContext('2d'), def.rows, def.pal, 1, 1);
    cache.set(key, scaleUp(outline(c, OUTLINE), scale, false));
  }
  return cloneCanvas(cache.get(key));
}


// ---- bg.js ----
// Procedural pixel backgrounds for each zone, drawn at low resolution.
const BG_W = 192, BG_H = 96;

function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x | 0, y | 0, w | 0, h | 0); }

function sky(c, top, bottom, h) {
  for (let y = 0; y < h; y++) {
    const t = y / h;
    const mix = (a, b) => Math.round(parseInt(a, 16) * (1 - t) + parseInt(b, 16) * t);
    const r = mix(top.slice(1, 3), bottom.slice(1, 3)), g = mix(top.slice(3, 5), bottom.slice(3, 5)), b = mix(top.slice(5, 7), bottom.slice(5, 7));
    rect(c, 0, y, BG_W, 1, `rgb(${r},${g},${b})`);
  }
}
function cloud(c, x, y) { rect(c, x, y, 18, 4, '#ffffff'); rect(c, x + 4, y - 3, 10, 3, '#ffffff'); rect(c, x + 2, y + 4, 14, 1, '#dfeefa'); }
function grass(c, y, base, dark, r) {
  rect(c, 0, y, BG_W, BG_H - y, base);
  for (let i = 0; i < 70; i++) { const x = r() * BG_W, yy = y + 2 + r() * (BG_H - y - 3); rect(c, x, yy, 1, 2, dark); rect(c, x + 1, yy + 1, 1, 1, dark); }
}
function stars(c, r, n, h) { for (let i = 0; i < n; i++) rect(c, r() * BG_W, r() * h, 1, 1, r() > 0.7 ? '#fff6c2' : '#ffffff'); }

const DRAW = {
  kitchen(c, r) {
    rect(c, 0, 0, BG_W, 62, '#fbe8c8');
    for (let x = 0; x < BG_W; x += 8) for (let y = 0; y < 40; y += 8) rect(c, x, y, 1, 1, '#f1d5a8');
    rect(c, 22, 8, 34, 24, '#8c5a3c'); rect(c, 24, 10, 30, 20, '#a9dcf5'); rect(c, 38, 10, 2, 20, '#8c5a3c'); rect(c, 24, 19, 30, 2, '#8c5a3c');
    rect(c, 20, 6, 38, 3, '#e86f6f'); for (let x = 20; x < 58; x += 4) rect(c, x, 9, 2, 3, '#e86f6f');
    rect(c, 110, 30, 82, 26, '#c48b5c'); rect(c, 108, 28, 84, 4, '#e7c9a0');
    rect(c, 120, 36, 18, 14, '#a96f45'); rect(c, 146, 36, 18, 14, '#a96f45'); rect(c, 172, 36, 16, 14, '#a96f45');
    rect(c, 128, 42, 3, 2, '#f7c948'); rect(c, 154, 42, 3, 2, '#f7c948');
    rect(c, 130, 20, 12, 8, '#9aa4b0'); rect(c, 128, 26, 16, 2, '#7d8792'); rect(c, 141, 22, 4, 2, '#9aa4b0');
    for (let x = 0; x < BG_W; x += 12) for (let y = 62; y < BG_H; y += 12) rect(c, x, y, 12, 12, ((x + y) / 12) % 2 ? '#f6d6a8' : '#e8b77f');
    rect(c, 0, 60, BG_W, 2, '#c48b5c');
  },
  living(c, r) {
    for (let x = 0; x < BG_W; x += 8) { rect(c, x, 0, 4, 62, '#f7dde6'); rect(c, x + 4, 0, 4, 62, '#f3cfdc'); }
    rect(c, 130, 10, 40, 26, '#6b4a3a'); rect(c, 132, 12, 36, 22, '#bfe3f2'); rect(c, 136, 18, 6, 4, '#ffffff');
    rect(c, 14, 34, 64, 22, '#7a8fd0'); rect(c, 10, 30, 8, 26, '#6577b8'); rect(c, 74, 30, 8, 26, '#6577b8'); rect(c, 18, 28, 56, 10, '#8fa2de');
    rect(c, 30, 30, 10, 6, '#f7c948'); rect(c, 52, 30, 10, 6, '#ff9eb5');
    rect(c, 0, 62, BG_W, BG_H - 62, '#c48a5a');
    for (let y = 66; y < BG_H; y += 6) rect(c, 0, y, BG_W, 1, '#a9703f');
    for (let i = 0; i < 18; i++) rect(c, r() * BG_W, 62 + r() * 34, 1, 5, '#a9703f');
    rect(c, 50, 74, 100, 16, '#d65f6f'); rect(c, 54, 77, 92, 10, '#e88c8c'); rect(c, 58, 80, 84, 4, '#d65f6f');
  },
  backyard(c, r) {
    sky(c, '#8fd0f5', '#d4effc', 60); cloud(c, 20, 12); cloud(c, 120, 20); cloud(c, 160, 8);
    rect(c, 0, 34, BG_W, 26, '#e8c48a');
    for (let x = 0; x < BG_W; x += 10) { rect(c, x, 30, 8, 30, '#f0d29e'); rect(c, x + 2, 28, 4, 2, '#f0d29e'); rect(c, x + 8, 30, 2, 30, '#c9a06a'); }
    rect(c, 0, 40, BG_W, 2, '#c9a06a'); rect(c, 0, 52, BG_W, 2, '#c9a06a');
    grass(c, 60, '#7bc67b', '#5aa85a', r);
    for (let i = 0; i < 8; i++) { const x = r() * BG_W, y = 64 + r() * 28; rect(c, x, y, 2, 2, r() > 0.5 ? '#ffffff' : '#f7c948'); }
  },
  pond(c, r) {
    sky(c, '#9ed9f2', '#e6f6fd', 56); cloud(c, 60, 14); cloud(c, 150, 10);
    rect(c, 0, 44, BG_W, 14, '#8bc98b'); for (let x = 0; x < BG_W; x += 14) rect(c, x, 38 + (x % 3), 10, 8, '#6fb36f');
    grass(c, 56, '#86cf7e', '#62ad5c', r);
    rect(c, 40, 66, 120, 22, '#5fa8d3'); rect(c, 34, 70, 132, 14, '#5fa8d3'); rect(c, 50, 70, 30, 1, '#a9dcf5'); rect(c, 100, 78, 40, 1, '#a9dcf5');
    rect(c, 70, 74, 10, 4, '#3f9a4f'); rect(c, 120, 70, 8, 3, '#3f9a4f'); rect(c, 74, 73, 2, 2, '#ff9eb5');
    for (let i = 0; i < 6; i++) { const x = 10 + r() * 20; rect(c, x, 50 + r() * 10, 1, 12, '#3f7a3f'); rect(c, x, 48, 2, 4, '#8a5a32'); }
  },
  alley(c, r) {
    rect(c, 0, 0, BG_W, 64, '#a85a4a');
    for (let y = 0; y < 64; y += 6) { rect(c, 0, y, BG_W, 1, '#7d3f35'); for (let x = (y / 6) % 2 ? 0 : 6; x < BG_W; x += 12) rect(c, x, y, 1, 6, '#7d3f35'); }
    rect(c, 30, 14, 26, 18, '#3a3550'); rect(c, 32, 16, 22, 14, '#f7d97a'); rect(c, 42, 16, 2, 14, '#3a3550');
    rect(c, 140, 8, 3, 56, '#5b5b6b');
    rect(c, 0, 64, BG_W, BG_H - 64, '#6b6b78');
    for (let i = 0; i < 30; i++) rect(c, r() * BG_W, 64 + r() * 32, 2, 1, '#5a5a66');
    rect(c, 150, 46, 22, 22, '#7d8a95'); rect(c, 148, 44, 26, 4, '#97a4ae'); rect(c, 156, 40, 10, 4, '#97a4ae');
    rect(c, 8, 54, 16, 12, '#c9a06a'); rect(c, 8, 54, 16, 2, '#a9803f');
  },
  rooftops(c, r) {
    sky(c, '#1d1f4d', '#46407a', 70); stars(c, r, 60, 50);
    rect(c, 150, 10, 14, 14, '#fff3c4'); rect(c, 148, 12, 2, 10, '#fff3c4'); rect(c, 164, 12, 2, 10, '#fff3c4'); rect(c, 154, 14, 3, 3, '#ebdca0');
    for (let i = 0; i < 6; i++) { const x = i * 34 + r() * 10, h = 20 + r() * 20; rect(c, x, 70 - h, 26, h, '#2b2a55'); rect(c, x + 6, 72 - h, 4, 4, '#f7d97a'); }
    rect(c, 0, 66, BG_W, BG_H - 66, '#8c4a3c');
    for (let y = 66; y < BG_H; y += 5) for (let x = (y % 2) * 4; x < BG_W; x += 8) rect(c, x, y, 7, 4, '#a35a48');
    rect(c, 20, 44, 14, 22, '#7a3f34'); rect(c, 18, 42, 18, 3, '#5e2f27');
  },
  dogpark(c, r) {
    sky(c, '#8fd0f5', '#e1f4fc', 58); cloud(c, 40, 16); cloud(c, 130, 8);
    for (let i = 0; i < 5; i++) { const x = 10 + i * 42; rect(c, x + 8, 34, 6, 24, '#8a5a32'); rect(c, x, 18, 22, 18, '#4fa65a'); rect(c, x + 4, 12, 14, 8, '#5fbf6a'); }
    grass(c, 58, '#7fcf7a', '#5aa85a', r);
    rect(c, 160, 64, 8, 14, '#e94b5b'); rect(c, 158, 66, 12, 3, '#c43a49'); rect(c, 161, 61, 6, 3, '#e94b5b');
    rect(c, 20, 80, 6, 6, '#f7c948'); rect(c, 21, 79, 4, 1, '#f7c948');
  },
  bath(c, r) {
    rect(c, 0, 0, BG_W, 66, '#dff1f7');
    for (let x = 0; x < BG_W; x += 10) rect(c, x, 0, 1, 66, '#b9dde9');
    for (let y = 0; y < 66; y += 10) rect(c, 0, y, BG_W, 1, '#b9dde9');
    rect(c, 20, 10, 24, 30, '#c9ced6'); rect(c, 22, 12, 20, 26, '#eef7fb');
    rect(c, 0, 66, BG_W, BG_H - 66, '#bfe3ee');
    rect(c, 60, 76, 70, 14, '#ff9eb5'); for (let x = 62; x < 128; x += 4) rect(c, x, 90, 2, 2, '#ff9eb5');
    for (let i = 0; i < 14; i++) { const x = r() * BG_W, y = r() * 60, s = 2 + r() * 4; rect(c, x, y, s, s, 'rgba(255,255,255,0.8)'); }
    rect(c, 160, 54, 14, 10, '#f7c948'); rect(c, 170, 50, 6, 6, '#f7c948'); rect(c, 175, 52, 3, 2, '#f39c38');
  },
  laser(c, r) {
    sky(c, '#120a2a', '#3a1760', 60); stars(c, r, 40, 56);
    rect(c, 0, 56, BG_W, 4, '#ff4d9a');
    rect(c, 0, 60, BG_W, BG_H - 60, '#1a0d33');
    for (let x = -BG_W; x < BG_W * 2; x += 16) for (let y = 60; y < BG_H; y++) rect(c, BG_W / 2 + (x - BG_W / 2) * ((y - 56) / 40), y, 1, 1, '#7b3fd1');
    for (let y = 62, s = 2; y < BG_H; y += s, s += 2) rect(c, 0, y, BG_W, 1, '#7b3fd1');
    rect(c, 80, 30, 30, 26, '#ff4d9a'); rect(c, 84, 26, 22, 4, '#ff4d9a'); rect(c, 88, 22, 14, 4, '#ff4d9a');
    for (let y = 36; y < 56; y += 4) rect(c, 80, y, 30, 1, '#120a2a');
  },
};

function drawBackground(canvas, id) {
  canvas.width = BG_W; canvas.height = BG_H;
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  const seed = [...id].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7);
  (DRAW[id] || DRAW.kitchen)(c, rng(seed));
  return canvas;
}


// ---- game.js ----
// Shared game state and UI helpers.





const G = { state: null, screen: null, screens: {}, cleanup: null, hp: null };

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function save() { if (G.state) saveState(G.state); }

function maxHp() { return catMaxHp(G.state.cat.level, G.state.cat.breed); }
function heal() { G.hp = maxHp(); }

function go(name, arg) {
  if (G.cleanup) { G.cleanup(); G.cleanup = null; }
  closeModal();
  G.screen = name;
  G.screens[name](arg);
  renderHud();
  window.scrollTo(0, 0);
}

function toast(msg, ms = 2600) {
  const t = document.createElement('div');
  t.className = 'toast'; t.innerHTML = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), ms);
}

function modal(html) {
  const m = $('#modal');
  m.innerHTML = `<div class="panel">${html}</div>`;
  m.hidden = false;
  placeSprites(m);
  return m.firstElementChild;
}
function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; }

function catSprite(scale = 4, breed = G.state?.cat.breed, hat = G.state?.cat.hat) {
  return catCanvas(BREEDS[breed].palette, hat, scale);
}

function enemySprite(id, scale = 4) {
  const e = ENEMIES[id];
  return enemyCanvas(e.sprite, e.pal || {}, scale, !!e.crown);
}

// Replace placeholder elements with sprites: <i data-cat="breed" data-hat="x" data-scale="4">
function placeSprites(root) {
  for (const n of $$('[data-cat]', root)) {
    const c = catSprite(+n.dataset.scale || 4, n.dataset.cat || G.state.cat.breed, n.dataset.hat === undefined ? G.state?.cat.hat : (n.dataset.hat || null));
    n.replaceWith(c);
  }
  for (const n of $$('[data-enemy]', root)) n.replaceWith(Object.assign(enemySprite(n.dataset.enemy, +n.dataset.scale || 4), { className: n.className }));
  for (const n of $$('[data-icon]', root)) n.replaceWith(iconCanvas(n.dataset.icon, +n.dataset.scale || 3));
  for (const n of $$('[data-hatonly]', root)) n.replaceWith(hatCanvas(n.dataset.hatonly, +n.dataset.scale || 4));
  for (const n of $$('[data-bg]', root)) { const c = document.createElement('canvas'); c.className = n.className; drawBackground(c, n.dataset.bg); n.replaceWith(c); }
}

// Returns number of levels gained.
function gainXp(amount) {
  const cat = G.state.cat;
  cat.xp += amount;
  let ups = 0;
  while (cat.xp >= xpToNext(cat.level)) { cat.xp -= xpToNext(cat.level); cat.level++; ups++; }
  if (ups) G.hp = maxHp();
  return ups;
}

const NAV = [['map', 'Map'], ['bag', 'Bag'], ['shop', 'Shop'], ['wardrobe', 'Hats'], ['stats', 'Stats'], ['settings', 'Settings']];

function renderHud() {
  const hud = $('#hud');
  const s = G.state;
  if (!s || G.screen === 'title' || G.screen === 'create') { hud.hidden = true; return; }
  hud.hidden = false;
  if (G.hp == null) G.hp = maxHp();
  const mh = maxHp(), need = xpToNext(s.cat.level);
  hud.innerHTML = `
    <div class="who"><i data-cat="${s.cat.breed}" data-scale="3"></i>
      <div><div class="name">${esc(s.cat.name)}</div><div class="sub">Lv ${s.cat.level} ${BREEDS[s.cat.breed].name} ${BREEDS[s.cat.breed].cls}</div></div></div>
    <div class="bars">
      <div class="bar hp"><i style="width:${(100 * G.hp / mh).toFixed(1)}%"></i><span>HP ${Math.ceil(G.hp)} / ${mh}</span></div>
      <div class="bar xp"><i style="width:${(100 * s.cat.xp / need).toFixed(1)}%"></i><span>XP ${s.cat.xp} / ${need}</span></div>
    </div>
    <div class="gold"><i data-icon="coin" data-scale="3"></i>${s.cat.gold}</div>
    <nav>${NAV.map(([id, label]) => `<button class="btn ${G.screen === id ? 'on' : ''}" data-nav="${id}">${label}</button>`).join('')}
      <button class="btn" data-nav="sound" title="Toggle sound">${s.settings.sound ? 'Sound on' : 'Sound off'}</button></nav>`;
  placeSprites(hud);
  for (const b of $$('[data-nav]', hud)) b.onclick = () => {
    b.blur();
    if (b.dataset.nav === 'sound') { G.onSoundToggle(); return; }
    sfx.click();
    go(b.dataset.nav);
  };
}


// ---- battle.js ----
// The battle screen: typing drives combat.






const rand = (a, b) => a + Math.random() * (b - a);

function bossReady(zoneId) { return G.state.zones[zoneId].kills >= KILLS_FOR_BOSS; }

function startBattle({ zoneId, boss = false }) {
  const s = G.state;
  const zi = ZONES.findIndex(z => z.id === zoneId);
  const zone = ZONES[zi];
  s.currentZone = zoneId;
  if (G.hp == null || G.hp <= 0) G.hp = maxHp();
  const enemyId = boss ? zone.boss : zone.enemies[Math.floor(Math.random() * zone.enemies.length)];
  const feat = zone.feature || [];
  const textOpts = {
    letters: unlockedLetters(s),
    focus: focusKey(s),
    caps: feat.includes('caps') || s.settings.caps,
    punct: feat.includes('punct') || s.settings.punct,
    nums: feat.includes('nums') || s.settings.nums,
    length: 46,
  };
  const B = {
    zone, zi, boss, enemyId, textOpts,
    enemy: enemyStats(zi, boss),
    lines: [generateLine(textOpts), generateLine(textOpts)],
    pos: 0, wordStart: 0, wordT: null, wordErr: false,
    errAt: new Set(), badNow: false,
    started: null, lastT: null, correct: 0, errors: 0,
    samples: {}, hits: {}, misses: {},
    dmgMult: 1, shield: 0, xpMult: 1, over: false, dealt: 0,
  };
  const breed = BREEDS[s.cat.breed];
  const app = $('#app');
  app.innerHTML = `
    <div class="battle">
      <div class="scene" id="scene">
        <i data-bg="${zone.bg}" class="bg"></i>
        <div class="plate cat"><b>${esc(s.cat.name)}</b> <span class="muted">Lv ${s.cat.level}</span>
          <div class="bar hp"><i id="cat-hp"></i><span id="cat-hp-t"></span></div><div class="buffs" id="buffs"></div></div>
        <div class="plate enemy"><b>${esc(ENEMIES[enemyId].name)}</b>${boss ? ' <span class="muted">BOSS</span>' : ''}
          <div class="bar"><i id="en-hp" style="background:var(--red)"></i><span id="en-hp-t"></span></div>
          <div class="buffs">${esc(zone.name)}</div></div>
        <div class="fighter cat" id="f-cat"></div>
        <div class="fighter enemy ${boss ? 'boss' : ''} ${ENEMIES[enemyId].glow ? 'glow' : ''}" id="f-enemy"></div>
      </div>
      <div class="panel typing" id="typing">
        <div class="focus-hint" id="focus-hint"></div>
        <div class="line" id="line"></div>
        <div class="line next" id="line2"></div>
        <div class="start-hint" id="start-hint">Start typing to attack!</div>
      </div>
      <div class="bottom-row">
        <div class="panel">
          <div class="live"><div>Speed <b id="wpm">0</b> wpm</div><div>Accuracy <b id="acc">100</b>%</div><div>Words <b id="words">0</b></div></div>
          <div class="muted" style="font-size:14px;margin-top:6px">Each word you finish is an attack. Faster words hit harder, and every typo lets the enemy strike back. Words with your weak key deal bonus damage.</div>
        </div>
        <div class="panel">
          <div class="items" id="items"></div>
          <div class="row" style="margin-top:8px"><button class="btn small plain" id="flee">Run home (Esc)</button></div>
        </div>
      </div>
    </div>`;
  placeSprites(app);
  $('#f-cat').appendChild(catSprite(5));
  $('#f-enemy').appendChild(enemySprite(enemyId, boss ? 8 : 6));
  B.words = 0;

  const focusEl = $('#focus-hint');
  focusEl.innerHTML = textOpts.focus ? `Weak spot: <b style="font-family:var(--mono);font-size:20px">${textOpts.focus.toUpperCase()}</b>` : 'All keys at target speed!';

  function renderBars() {
    const mh = maxHp();
    $('#cat-hp').style.width = `${Math.max(0, 100 * G.hp / mh)}%`;
    $('#cat-hp-t').textContent = `${Math.max(0, Math.ceil(G.hp))} / ${mh}`;
    $('#en-hp').style.width = `${Math.max(0, 100 * B.enemy.hp / B.enemy.maxHp)}%`;
    $('#en-hp-t').textContent = `${Math.max(0, Math.ceil(B.enemy.hp))} / ${B.enemy.maxHp}`;
    const buffs = [];
    if (B.dmgMult > 1) buffs.push('Catnip x2');
    if (B.shield) buffs.push(`Yarn shield ${B.shield}`);
    if (B.xpMult > 1) buffs.push('Feather +50% XP');
    $('#buffs').textContent = buffs.join(' · ');
  }

  function renderText() {
    const line = B.lines[0];
    let h = '';
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      let cls = 'c';
      if (ch === ' ') cls += ' sp';
      if (i < B.pos) cls += B.errAt.has(i) ? ' err-done' : ' done';
      else if (i === B.pos) cls += ' cur' + (B.badNow ? ' bad' : '');
      h += `<span class="${cls}">${ch === ' ' ? ' ' : esc(ch)}</span>`;
    }
    $('#line').innerHTML = h;
    $('#line2').textContent = B.lines[1];
  }

  function renderItems() {
    const inv = s.inventory;
    $('#items').innerHTML = Object.keys(ITEMS).map(id =>
      `<button class="btn small plain item-btn" data-item="${id}" ${inv[id] ? '' : 'disabled'} title="${esc(ITEMS[id].name)}: ${esc(ITEMS[id].desc)}"><i data-icon="${ITEMS[id].icon}"></i>x${inv[id] || 0}</button>`).join('');
    placeSprites($('#items'));
    for (const b of $$('[data-item]')) b.onclick = () => { b.blur(); useItem(b.dataset.item); };
  }

  function useItem(id) {
    if (B.over || !s.inventory[id]) return;
    const mh = maxHp();
    if ((id === 'fish' || id === 'salmon') && G.hp >= mh) { toast('Already at full HP'); return; }
    if (id === 'catnip' && B.dmgMult > 1) { toast('Catnip is already active'); return; }
    if (id === 'feather' && B.xpMult > 1) { toast('Feather is already active'); return; }
    s.inventory[id]--;
    if (id === 'fish') { G.hp = Math.min(mh, G.hp + mh * 0.35); sfx.heal(); }
    if (id === 'salmon') { G.hp = mh; sfx.heal(); }
    if (id === 'catnip') { B.dmgMult = 2; sfx.meow(1.3); }
    if (id === 'yarn') { B.shield += 3; sfx.block(); }
    if (id === 'feather') { B.xpMult = 1.5; sfx.coin(); }
    popAt('f-cat', ITEMS[id].name, 'weak');
    save(); renderItems(); renderBars(); renderHud();
  }

  function popAt(fid, text, cls = '') {
    const f = document.getElementById(fid), scene = $('#scene');
    if (!f || !scene) return;
    const fr = f.getBoundingClientRect(), sr = scene.getBoundingClientRect();
    const p = document.createElement('div');
    p.className = `pop ${cls}`;
    p.textContent = text;
    p.style.left = `${fr.left - sr.left + fr.width / 2 - 20 + rand(-20, 20)}px`;
    p.style.top = `${fr.top - sr.top - 10 + rand(-10, 10)}px`;
    scene.appendChild(p);
    setTimeout(() => p.remove(), 900);
  }

  function anim(fid, cls, ms = 140) {
    const f = document.getElementById(fid);
    if (!f) return;
    f.classList.add(cls);
    setTimeout(() => f.classList.remove(cls), ms);
  }

  function completeWord(now) {
    const line = B.lines[0];
    const end = line[B.pos - 1] === ' ' ? B.pos - 1 : B.pos;
    const word = line.slice(B.wordStart, end);
    const t0 = B.wordT ?? B.started;
    const ms = Math.max(120, now - t0);
    B.wordStart = B.pos; B.wordT = now;
    if (!word) return;
    B.words++;
    const chars = Math.max(1, word.length + (end < B.pos ? 1 : 0) - (t0 === B.started ? 1 : 0));
    const wpm = (chars / 5) / (ms / 60000);
    const target = s.settings.targetWpm;
    const speed = Math.min(2, Math.max(0.4, wpm / target));
    const len = Math.min(1.6, Math.max(0.6, word.length / 5));
    let dmg = catAtk(s.cat.level) * (0.5 + 0.5 * speed) * len * (breed.mods.dmg || 1) * B.dmgMult;
    const perfect = !B.wordErr;
    if (perfect) dmg *= 1.2;
    const weak = textOpts.focus && word.toLowerCase().includes(textOpts.focus);
    if (weak) dmg *= 1.2;
    const crit = perfect && Math.random() < 0.08 + (breed.mods.crit || 0);
    if (crit) dmg *= 2;
    dmg = Math.max(1, Math.round(dmg * rand(0.9, 1.1)));
    B.wordErr = false;
    B.enemy.hp -= dmg; B.dealt += dmg;
    anim('f-cat', 'lunge-r');
    setTimeout(() => anim('f-enemy', 'flash', 300), 90);
    popAt('f-enemy', crit ? `${dmg}!` : `${dmg}`, crit ? 'crit' : '');
    if (weak) setTimeout(() => popAt('f-enemy', 'weak spot', 'weak'), 120);
    crit ? sfx.crit() : sfx.hit();
    renderBars();
    if (B.enemy.hp <= 0) finish(true);
  }

  function enemyStrike() {
    anim('f-enemy', 'lunge-l');
    if (B.shield > 0) {
      B.shield--; sfx.block(); popAt('f-cat', 'blocked', 'block'); renderBars(); return;
    }
    const dmg = Math.max(1, Math.round(B.enemy.atk * (breed.mods.def || 1) * rand(0.85, 1.15)));
    G.hp -= dmg;
    sfx.hurt();
    setTimeout(() => anim('f-cat', 'flash', 300), 90);
    popAt('f-cat', `-${dmg}`, 'hurt');
    $('#scene').classList.remove('shake'); void $('#scene').offsetWidth; $('#scene').classList.add('shake');
    renderBars(); renderHud();
    if (G.hp <= 0) finish(false);
  }

  function onKey(e) {
    if (B.over) return;
    if (!$('#modal').hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); finish(null); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length !== 1) return;
    e.preventDefault();
    const now = performance.now();
    if (B.started == null) { B.started = now; $('#start-hint')?.remove(); }
    const line = B.lines[0];
    const expected = line[B.pos];
    const lower = expected.toLowerCase();
    const tracked = LETTER_ORDER.includes(lower);
    if (e.key === expected) {
      if (B.lastT != null && !B.errAt.has(B.pos) && tracked) {
        const dt = now - B.lastT;
        if (dt < 2500) (B.samples[lower] ||= []).push(dt);
      }
      if (tracked) B.hits[lower] = (B.hits[lower] || 0) + 1;
      B.lastT = now; B.correct++; B.pos++; B.badNow = false;
      sfx.key();
      if (expected === ' ' || B.pos === line.length) completeWord(now);
      if (B.over) return;
      if (B.pos >= line.length) {
        B.lines.shift(); B.lines.push(generateLine(textOpts));
        B.pos = 0; B.wordStart = 0; B.errAt = new Set();
      }
    } else {
      B.errors++; B.badNow = true; B.wordErr = true;
      sfx.error();
      if (!B.errAt.has(B.pos)) {
        B.errAt.add(B.pos);
        if (tracked) B.misses[lower] = (B.misses[lower] || 0) + 1;
        enemyStrike();
      }
    }
    if (!B.over) renderText();
  }

  function liveStats() {
    if (B.started == null || B.over) return;
    const min = (performance.now() - B.started) / 60000;
    $('#wpm').textContent = min > 0.03 ? Math.round(B.correct / 5 / min) : 0;
    $('#acc').textContent = Math.round(100 * B.correct / Math.max(1, B.correct + B.errors));
    $('#words').textContent = B.words;
  }

  function finish(win) {
    if (B.over) return;
    B.over = true;
    const dur = B.started == null ? 0 : (B.lastT ?? B.started) - B.started;
    const wpm = dur > 0 ? Math.round(B.correct / 5 / (dur / 60000)) : 0;
    const acc = B.correct + B.errors ? B.correct / (B.correct + B.errors) : 1;
    let newly = [];
    if (B.correct >= 10) {
      newly = applyLesson(s, B.samples, B.hits, B.misses);
      s.history.push({ t: Date.now(), wpm, acc: +acc.toFixed(3), zone: zone.id, chars: B.correct });
      if (s.history.length > 1000) s.history.shift();
      s.totals.lessons++;
    }
    s.totals.chars += B.correct; s.totals.errors += B.errors; s.totals.timeMs += Math.max(0, dur);
    const zs = s.zones[zone.id];
    const res = { win, wpm, acc, newly, loot: [], gold: 0, xp: 0, ups: 0, hat: null };
    if (win) {
      const e = B.enemy;
      res.xp = Math.round(e.xp * B.xpMult * (breed.mods.xp || 1) * (acc >= 0.97 ? 1.25 : acc >= 0.9 ? 1 : 0.8));
      res.gold = Math.round(e.gold * (breed.mods.gold || 1) * rand(0.8, 1.25));
      s.cat.gold += res.gold;
      const lootChance = 0.25 + (breed.mods.loot || 0);
      const pool = ['fish', 'fish', 'fish', 'yarn', 'catnip', 'feather', 'salmon'];
      const drops = boss ? 2 : (Math.random() < lootChance ? 1 : 0);
      for (let i = 0; i < drops; i++) { const it = pool[Math.floor(Math.random() * pool.length)]; s.inventory[it] = (s.inventory[it] || 0) + 1; res.loot.push(it); }
      zs.kills++; s.totals.kills++;
      if (boss) {
        if (!zs.bossBeaten) s.totals.bosses++;
        zs.bossBeaten = true;
        if (zone.reward && !s.hats.includes(zone.reward)) { s.hats.push(zone.reward); res.hat = zone.reward; }
      }
      res.ups = gainXp(res.xp);
      G.hp = Math.min(maxHp(), G.hp + maxHp() * 0.15);
      anim('f-enemy', 'dead', 5000);
      sfx.victory();
    } else if (win === false) {
      res.lostGold = Math.floor(s.cat.gold * 0.1);
      s.cat.gold -= res.lostGold;
      G.hp = maxHp();
      anim('f-cat', 'dead', 5000);
      sfx.defeat();
    } else {
      G.hp = maxHp();
    }
    save();
    renderHud();
    if (newly.length) setTimeout(() => sfx.unlock(), 700);
    if (res.ups) setTimeout(() => sfx.levelup(), newly.length ? 1400 : 700);
    if (win === null && B.correct < 10) { go('map'); return; }
    setTimeout(() => showResult(res), win ? 700 : 500);
  }

  function showResult(res) {
    const z = zone.id;
    const zs = s.zones[z];
    const canBoss = bossReady(z);
    const title = res.win ? (boss ? `${esc(ENEMIES[enemyId].name)} defeated!` : 'Victory!') : res.win === false ? 'Knocked out!' : 'Back home';
    const sub = res.win ? (boss ? `${esc(zone.name)} is cleared. A new path opens on the map.` : `${esc(ENEMIES[enemyId].name)} scurries away.`)
      : res.win === false ? `${esc(s.cat.name)} limps home for a nap and drops ${res.lostGold} gold on the way.` : 'You ran home for a nap. Your practice still counts.';
    let html = `<h2>${title}</h2><p>${sub}</p>
      <div class="result-stats"><div><b>${res.wpm}</b>wpm</div><div><b>${Math.round(res.acc * 100)}%</b>accuracy</div><div><b>${res.win ? '+' + res.xp : '-'}</b>XP</div></div>`;
    if (res.win) {
      html += `<div class="loot"><span><i data-icon="coin"></i>+${res.gold}</span>${res.loot.map(it => `<span><i data-icon="${ITEMS[it].icon}"></i>${esc(ITEMS[it].name)}</span>`).join('')}</div>`;
      if (res.hat) html += `<div class="new-key">New hat: <b>${esc(HATS[res.hat].name)}</b> <i data-hatonly="${res.hat}" data-scale="3"></i><br><span style="font-size:15px">Wear it from the Hats menu.</span></div>`;
    }
    if (res.ups) html += `<div class="levelup">Level up! ${esc(s.cat.name)} is now level ${s.cat.level}.</div>`;
    for (const k of res.newly) html += `<div class="new-key">New paw technique learned!<br><span class="kbig">${k.toUpperCase()}</span><br><span style="font-size:15px">Every key reached your ${s.settings.targetWpm} wpm target, so <b>${k.toUpperCase()}</b> joins your practice.</span></div>`;
    if (!res.newly.length && s.keys.unlocked < 26 && B.correct >= 10) {
      const nk = LETTER_ORDER[s.keys.unlocked].toUpperCase();
      const f = focusKey(s);
      html += `<p class="muted" style="font-size:15px">Next key: <b>${nk}</b>. ${f ? `Bring <b>${f.toUpperCase()}</b> and your other slow keys up to ${s.settings.targetWpm} wpm to learn it.` : ''}</p>`;
    }
    if (!boss && !zs.bossBeaten) html += `<p class="muted" style="font-size:15px">${canBoss ? 'The boss of this zone is ready for you.' : `Defeat ${KILLS_FOR_BOSS - zs.kills} more to draw out the boss.`}</p>`;
    html += `<div class="row" style="justify-content:center;margin-top:10px">
      <button class="btn mint" id="r-next">${res.win === false ? 'Try again' : 'Next fight'}</button>
      ${canBoss && !boss && !zs.bossBeaten ? '<button class="btn pink" id="r-boss">Fight the boss</button>' : ''}
      <button class="btn plain" id="r-map">Map</button></div>
      <div class="hint-enter">Press Enter for the next fight</div>`;
    modal(html);
    $('#r-next').onclick = () => go('battle', { zoneId: z, boss: false });
    $('#r-map').onclick = () => go('map');
    if ($('#r-boss')) $('#r-boss').onclick = () => go('battle', { zoneId: z, boss: true });
    if (res.newly.length) setTimeout(() => toast(`Learned ${res.newly[0].toUpperCase()}!`), 400);
  }

  function onModalKey(e) {
    if ($('#modal').hidden || !B.over) return;
    if (e.key === 'Enter') { e.preventDefault(); $('#r-next')?.click(); }
  }

  renderText(); renderBars(); renderItems();
  $('#flee').onclick = e => { e.currentTarget.blur(); finish(null); };
  window.addEventListener('keydown', onKey);
  window.addEventListener('keydown', onModalKey);
  const iv = setInterval(liveStats, 400);
  G.battle = B;
  G.cleanup = () => {
    window.removeEventListener('keydown', onKey);
    window.removeEventListener('keydown', onModalKey);
    clearInterval(iv);
    G.battle = null;
  };
  if (boss) setTimeout(() => sfx.meow(0.8), 200);
}


// ---- stats.js ----



function fmtTime(ms) {
  const m = Math.round(ms / 60000);
  return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h ${m % 60} min`;
}

function drawChart(canvas, hist, target) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  const c = canvas.getContext('2d');
  c.scale(dpr, dpr);
  const pad = { l: 40, r: 12, t: 12, b: 26 };
  const data = hist.slice(-100);
  c.font = '13px "Pixelify Sans", sans-serif';
  c.fillStyle = '#7a5a48';
  if (data.length < 2) { c.fillText('Finish a few fights to see your speed over time.', pad.l, h / 2); return; }
  const max = Math.max(target * 1.2, ...data.map(d => d.wpm)) * 1.05;
  const x = i => pad.l + (i / (data.length - 1)) * (w - pad.l - pad.r);
  const y = v => pad.t + (1 - v / max) * (h - pad.t - pad.b);
  c.strokeStyle = '#eadcc6'; c.lineWidth = 1;
  const step = max > 80 ? 20 : 10;
  for (let v = 0; v <= max; v += step) {
    c.beginPath(); c.moveTo(pad.l, y(v)); c.lineTo(w - pad.r, y(v)); c.stroke();
    c.fillText(String(v), 6, y(v) + 4);
  }
  c.setLineDash([6, 4]); c.strokeStyle = '#4fae84'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(pad.l, y(target)); c.lineTo(w - pad.r, y(target)); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#4fae84'; c.fillText(`target ${target}`, w - pad.r - 70, y(target) - 6);
  // raw points
  c.fillStyle = 'rgba(224,96,127,.35)';
  data.forEach((d, i) => c.fillRect(x(i) - 2, y(d.wpm) - 2, 4, 4));
  // smoothed line
  c.strokeStyle = '#e0607f'; c.lineWidth = 3; c.beginPath();
  let avg = data[0].wpm;
  data.forEach((d, i) => { avg = avg * 0.75 + d.wpm * 0.25; i ? c.lineTo(x(i), y(avg)) : c.moveTo(x(i), y(avg)); });
  c.stroke();
  c.fillStyle = '#7a5a48';
  c.fillText(`last ${data.length} fights`, pad.l, h - 6);
}

function renderStats(app, keyboardHtml) {
  const s = G.state, t = s.totals, hist = s.history;
  const last10 = hist.slice(-10);
  const avg = last10.length ? Math.round(last10.reduce((a, d) => a + d.wpm, 0) / last10.length) : 0;
  const best = hist.length ? Math.max(...hist.map(d => d.wpm)) : 0;
  const acc = t.chars + t.errors ? (100 * t.chars / (t.chars + t.errors)).toFixed(1) : '100';
  const cleared = ZONES.filter(z => s.zones[z.id].bossBeaten).length;
  const target = s.settings.targetWpm;
  const rows = LETTER_ORDER.slice(0, s.keys.unlocked).map(k => {
    const st = s.keys.stats[k];
    const a = st.hits + st.misses ? (100 * st.hits / (st.hits + st.misses)).toFixed(0) + '%' : '-';
    const w = st.samples ? Math.round(keyWpm(st)) : '-';
    const ok = st.samples && keyWpm(st) >= target;
    return `<tr><td>${k}</td><td>${w}</td><td>${st.best ? Math.round(st.best) : '-'}</td><td>${a}</td><td>${st.samples}</td><td>${ok ? 'at target' : ''}</td></tr>`;
  }).join('');
  app.innerHTML = `<div class="section-title"><h2>${esc(s.cat.name)}'s training log</h2></div>
    <div class="tiles">
      <div class="tile"><b>${avg}</b><span>wpm, last 10 fights</span></div>
      <div class="tile"><b>${best}</b><span>best wpm</span></div>
      <div class="tile"><b>${acc}%</b><span>accuracy</span></div>
      <div class="tile"><b>${s.keys.unlocked}/26</b><span>keys learned</span></div>
      <div class="tile"><b>${fmtTime(t.timeMs)}</b><span>time typing</span></div>
      <div class="tile"><b>${t.kills}</b><span>enemies defeated</span></div>
      <div class="tile"><b>${cleared}/${ZONES.length}</b><span>zones cleared</span></div>
    </div>
    <div class="panel" style="margin-bottom:16px"><h3>Speed over time</h3><canvas class="chart" id="chart"></canvas></div>
    <div class="panel" style="margin-bottom:16px"><h3>Key speeds</h3>${keyboardHtml(true)}</div>
    <div class="panel"><h3>Every learned key</h3>
      <table class="keytable"><thead><tr><th>Key</th><th>wpm</th><th>best</th><th>accuracy</th><th>samples</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
  placeSprites(app);
  requestAnimationFrame(() => drawChart(document.getElementById('chart'), hist, target));
}


// ---- saves.js ----
// Save manager: export to a file or a copyable code, import from either.




function summary(s) {
  const cleared = ZONES.filter(z => s.zones[z.id]?.bossBeaten).length;
  return `<b>${esc(s.cat.name)}</b>, level ${s.cat.level} ${esc(BREEDS[s.cat.breed].name)}, ${s.keys.unlocked}/26 keys, ${cleared}/${ZONES.length} zones cleared`;
}

function download(s) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(s, null, 1)], { type: 'application/json' }));
  const day = new Date().toISOString().slice(0, 10);
  a.download = `typurr-quest-${s.cat.name.replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'save'}-${day}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

async function copyText(text, ta) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back below */ }
  try { ta.focus(); ta.select(); return document.execCommand('copy'); } catch { return false; }
}

function confirmImport(data, back) {
  const cur = G.state;
  modal(`<h2>Load this save?</h2>
    <p>${summary(data)}</p>
    ${cur ? `<p>This replaces ${summary(cur)} in this browser. Export it first if you want to keep it.</p>` : ''}
    <div class="row" style="justify-content:center">
      <button class="btn pink" id="sv-yes">Load save</button>
      <button class="btn plain" id="sv-no">Cancel</button></div>`);
  $('#sv-yes').onclick = () => {
    G.state = data; G.hp = null; heal(); save(); setSound(data.settings.sound);
    sfx.meow(); go('map'); toast(`Welcome back, ${esc(data.cat.name)}!`);
  };
  $('#sv-no').onclick = back;
}

function openSaveManager() {
  const s = G.state;
  const code = s ? exportCode(s) : '';
  modal(`<h2>Save files</h2>
    <p class="muted" style="font-size:15px">Each browser and each copy of the game (website, offline file) keeps its own save. Export here and import there to move your cat.</p>
    ${s ? `<div style="text-align:left;margin:12px 0">
      <h3>Export</h3>
      <p style="margin:0 0 8px;font-size:15px">${summary(s)}</p>
      <div class="row"><button class="btn mint small" id="sv-dl">Download save file</button><button class="btn small" id="sv-copy">Copy save code</button></div>
      <textarea id="sv-code" readonly rows="2" class="codebox">${code}</textarea></div>` : ''}
    <div style="text-align:left;margin:12px 0">
      <h3>Import</h3>
      <div class="row"><label class="btn small mint">Choose save file<input type="file" id="sv-file" accept=".json,application/json,text/plain" hidden></label></div>
      <p style="margin:10px 0 4px;font-size:15px">Or paste a save code:</p>
      <textarea id="sv-paste" rows="2" class="codebox" placeholder="TYPURR1:..."></textarea>
      <div class="row" style="margin-top:6px"><button class="btn small" id="sv-load">Load code</button><span id="sv-err" style="color:var(--red);font-size:15px"></span></div>
    </div>
    <button class="btn plain" id="sv-close">Close</button>`);
  const fail = msg => { $('#sv-err').textContent = msg; sfx.error(); };
  if (s) {
    $('#sv-dl').onclick = () => { download(s); toast('Save file downloaded'); };
    $('#sv-copy').onclick = async () => toast(await copyText(code, $('#sv-code')) ? 'Save code copied' : 'Could not copy. Select the code and copy it by hand.');
    $('#sv-code').onclick = e => e.target.select();
  }
  $('#sv-file').onchange = async e => {
    const f = e.target.files[0];
    if (!f) return;
    const data = parseSave(await f.text());
    if (!data) { fail('That file is not a Typurr Quest save.'); return; }
    confirmImport(data, openSaveManager);
  };
  $('#sv-load').onclick = () => {
    const data = parseSave($('#sv-paste').value);
    if (!data) { fail($('#sv-paste').value.trim() ? 'That code is not a valid save. Check it was copied in full.' : 'Paste a save code first.'); return; }
    confirmImport(data, openSaveManager);
  };
  $('#sv-close').onclick = closeModal;
}


// ---- main.js ----








G.onSoundToggle = () => {
  G.state.settings.sound = !G.state.settings.sound;
  setSound(G.state.settings.sound);
  save(); renderHud();
  if (G.state.settings.sound) sfx.meow();
};

function zoneOpen(i) {
  const s = G.state;
  if (i === 0) return true;
  return s.zones[ZONES[i - 1].id].bossBeaten && s.keys.unlocked >= ZONES[i].keys;
}
function zoneLockReason(i) {
  const s = G.state, z = ZONES[i];
  const prev = ZONES[i - 1];
  const parts = [];
  if (!s.zones[prev.id].bossBeaten) parts.push(`Defeat the boss of ${prev.name}`);
  if (s.keys.unlocked < z.keys) parts.push(`learn ${z.keys - s.keys.unlocked} more key${z.keys - s.keys.unlocked > 1 ? 's' : ''}`);
  const t = parts.join(' and ');
  return t.charAt(0).toUpperCase() + t.slice(1) + '.';
}

const QWERTY = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
function keyboardHtml(big = false) {
  const s = G.state, target = s.settings.targetWpm;
  const focus = focusKey(s);
  const next = LETTER_ORDER[s.keys.unlocked];
  return `<div class="kb ${big ? 'big' : ''}">${QWERTY.map(r => `<div class="krow">${[...r].map(k => {
    const idx = LETTER_ORDER.indexOf(k), on = idx < s.keys.unlocked;
    const st = s.keys.stats[k];
    let bg = '';
    if (on) {
      const c = Math.min(1, confidence(st, target));
      const hue = Math.round(c * 120);
      bg = st.samples ? `background:hsl(${hue} 70% ${70 + c * 6}%)` : 'background:#fff';
    }
    const title = on ? `${k.toUpperCase()}: ${st.samples ? Math.round(keyWpm(st)) + ' wpm' : 'no data yet'}` : (k === next ? 'Next key to learn' : 'Not learned yet');
    return `<div class="key ${on ? 'on' : ''} ${k === focus ? 'focus' : ''} ${k === next ? 'next' : ''}" style="${bg}" title="${title}">${k}${big && on && st.samples ? `<small>${Math.round(keyWpm(st))}</small>` : ''}</div>`;
  }).join('')}</div>`).join('')}</div>
  <div class="legend"><span><i style="background:hsl(0 70% 70%)"></i>slow</span><span><i style="background:hsl(120 70% 76%)"></i>at target</span><span><i style="background:var(--lock)"></i>locked</span><span><i style="outline:2px dashed var(--pink-dark);background:#fff"></i>weak spot</span></div>`;
}

/* ---------- Title ---------- */
G.screens.title = () => {
  const has = !!G.state;
  $('#app').innerHTML = `<div class="title-screen">
    <h1 class="logo">Typurr Quest</h1>
    <div class="tagline">A cozy cat adventure where every word you type is a pounce.</div>
    <div class="title-cats">${Object.keys(BREEDS).map(b => `<i data-cat="${b}" data-hat="" data-scale="5"></i>`).join('')}</div>
    <div class="row" style="justify-content:center">
      ${has ? `<button class="btn mint" id="continue">Continue as ${esc(G.state.cat.name)}</button>` : ''}
      <button class="btn ${has ? 'plain' : 'pink'}" id="new">New adventure</button>
      <button class="btn plain" id="saves">${has ? 'Import / export save' : 'Import a save'}</button>
    </div>
    <div class="panel" style="max-width:640px;margin:30px auto 0;text-align:left">
      <h3>How it works</h3>
      <p style="margin:0 0 6px">You start with six keys. The game invents practice words from the keys you know, and leans on whichever key is slowest. When every key reaches your target speed, a new key unlocks.</p>
      <p style="margin:0">Each finished word attacks the enemy, and faster words hit harder. Typos let the enemy strike back. Clear zones, beat bosses, collect loot and hats.</p>
    </div>
    <footer class="credit">Progress is saved in this browser.</footer>
  </div>`;
  placeSprites($('#app'));
  if (has) $('#continue').onclick = () => { sfx.meow(); go('map'); };
  $('#saves').onclick = openSaveManager;
  $('#new').onclick = () => {
    if (has) {
      modal(`<h2>Start over?</h2><p>This replaces ${esc(G.state.cat.name)} and all saved progress.</p>
        <div class="row" style="justify-content:center"><button class="btn pink" id="yes">Start over</button><button class="btn plain" id="no">Keep my cat</button></div>`);
      $('#yes').onclick = () => go('create');
      $('#no').onclick = closeModal;
    } else go('create');
  };
};

/* ---------- Create ---------- */
G.screens.create = () => {
  let breed = 'tabby';
  const names = ['Whiskers', 'Mochi', 'Biscuit', 'Pixel', 'Noodle', 'Pumpkin', 'Miso', 'Tofu', 'Clover', 'Waffles'];
  $('#app').innerHTML = `<div class="panel">
    <h2>Choose your cat</h2>
    <div class="breeds">${Object.entries(BREEDS).map(([id, b]) => `<div class="breed ${id === breed ? 'sel' : ''}" data-b="${id}">
      <i data-cat="${id}" data-hat="" data-scale="4"></i><div style="font-size:20px;font-weight:700">${b.name}</div><div class="cls">${b.cls}</div><p>${b.blurb}</p></div>`).join('')}</div>
    <div class="row"><label for="cname" style="font-size:20px">Name</label><input type="text" id="cname" maxlength="16" value="${names[Math.floor(Math.random() * names.length)]}">
      <button class="btn pink" id="go">Begin the quest</button></div></div>`;
  placeSprites($('#app'));
  for (const el of $$('.breed')) el.onclick = () => {
    breed = el.dataset.b;
    $$('.breed').forEach(x => x.classList.toggle('sel', x === el));
    sfx.meow(breed === 'mainecoon' ? 0.8 : breed === 'siamese' ? 1.2 : 1);
  };
  const begin = () => {
    const name = $('#cname').value.trim() || 'Whiskers';
    const keepSettings = G.state?.settings;
    G.state = freshState(name, breed);
    if (keepSettings) G.state.settings = keepSettings;
    heal(); save();
    sfx.victory();
    go('map');
    toast(`Welcome, ${esc(name)}! Pick the Kitchen to start.`);
  };
  $('#go').onclick = begin;
  $('#cname').onkeydown = e => { if (e.key === 'Enter') begin(); };
};

/* ---------- Map ---------- */
G.screens.map = (selId) => {
  const s = G.state;
  heal();
  let sel = selId || s.currentZone || 'kitchen';
  if (!zoneOpen(ZONES.findIndex(z => z.id === sel))) sel = 'kitchen';
  const render = () => {
    const zi = ZONES.findIndex(z => z.id === sel), zone = ZONES[zi], zs = s.zones[zone.id];
    const canBoss = bossReady(zone.id);
    $('#app').innerHTML = `<div class="map-wrap">
      <div>
        <div class="section-title"><h2>World map</h2><span class="muted">Napping at home restored your HP.</span></div>
        <div class="zones">${ZONES.map((z, i) => {
          const open = zoneOpen(i), st = s.zones[z.id];
          return `<button class="zone ${open ? '' : 'locked'} ${z.id === sel ? 'sel' : ''}" data-z="${z.id}" ${open ? '' : `title="${esc(zoneLockReason(i))}"`}>
            <i data-bg="${z.bg}" class="bg"></i><i data-enemy="${z.boss}" data-scale="3" class="boss"></i>
            ${st.bossBeaten ? '<span class="badge">CLEARED</span>' : ''}<span class="num">${i + 1}</span>
            <div class="zinfo"><div class="zname">${esc(z.name)}</div><div class="zmeta">${open ? (z.feature ? z.feature.map(f => ({ caps: 'Capitals', punct: 'Punctuation', nums: 'Numbers' }[f])).join(', ') : `${z.keys}+ keys`) : 'Locked'}</div></div></button>`;
        }).join('')}</div>
      </div>
      <div class="side">
        <div class="panel zone-detail">
          <h2>${esc(zone.name)}</h2>
          <p>${esc(zone.desc)}</p>
          <div class="muted" style="font-size:14px">Enemies: ${zone.enemies.map(e => esc(ENEMIES[e].name)).join(', ')}</div>
          <div class="muted" style="font-size:14px">Boss: ${esc(ENEMIES[zone.boss].name)}</div>
          <div class="kills">${Array.from({ length: KILLS_FOR_BOSS }, (_, i) => `<i class="${i < zs.kills ? 'on' : ''}"></i>`).join('')}</div>
          <div class="row">
            <button class="btn mint" id="explore">Explore (Enter)</button>
            <button class="btn pink" id="boss" ${canBoss ? '' : 'disabled'} title="${canBoss ? '' : `Defeat ${KILLS_FOR_BOSS} enemies here first`}">${zs.bossBeaten ? 'Rematch boss' : 'Fight boss'}</button>
          </div>
        </div>
        <div class="panel">
          <h3>Paw techniques <span class="muted" style="font-size:16px">${s.keys.unlocked} / 26</span></h3>
          ${keyboardHtml()}
          <p class="muted" style="font-size:14px;margin:10px 0 0">${s.keys.unlocked < 26 ? `Get every learned key to ${s.settings.targetWpm} wpm to learn <b>${LETTER_ORDER[s.keys.unlocked].toUpperCase()}</b>.` : 'You know every letter! Later zones add capitals, punctuation and numbers.'}</p>
        </div>
      </div></div>`;
    placeSprites($('#app'));
    for (const b of $$('[data-z]')) b.onclick = () => {
      b.blur();
      const i = ZONES.findIndex(z => z.id === b.dataset.z);
      if (!zoneOpen(i)) { toast(zoneLockReason(i)); return; }
      sel = b.dataset.z; sfx.click(); render();
    };
    $('#explore').onclick = () => go('battle', { zoneId: sel });
    $('#boss').onclick = () => go('battle', { zoneId: sel, boss: true });
  };
  render();
  const onKey = e => { if (e.key === 'Enter' && $('#modal').hidden && document.activeElement?.tagName !== 'INPUT') { e.preventDefault(); go('battle', { zoneId: sel }); } };
  window.addEventListener('keydown', onKey);
  G.cleanup = () => window.removeEventListener('keydown', onKey);
};

G.screens.battle = arg => startBattle(arg);

/* ---------- Bag ---------- */
G.screens.bag = () => {
  const s = G.state;
  $('#app').innerHTML = `<div class="section-title"><h2>Bag</h2><span class="muted">Use items during a fight from the item bar.</span></div>
    <div class="grid-cards">${Object.entries(ITEMS).map(([id, it]) => `<div class="card"><i data-icon="${it.icon}" data-scale="5"></i>
      <div class="nm">${esc(it.name)}</div><div class="ds">${esc(it.desc)}</div><div style="font-size:22px;font-weight:700">x${s.inventory[id] || 0}</div></div>`).join('')}</div>`;
  placeSprites($('#app'));
};

/* ---------- Shop ---------- */
G.screens.shop = () => {
  const s = G.state;
  const render = () => {
    const hatsForSale = Object.entries(HATS).filter(([, h]) => h.price);
    $('#app').innerHTML = `<div class="section-title"><h2>Whisker's Wares</h2><span class="muted">A sleepy shopkeeper cat blinks at you.</span></div>
      <h3>Supplies</h3>
      <div class="grid-cards">${Object.entries(ITEMS).map(([id, it]) => `<div class="card"><i data-icon="${it.icon}" data-scale="5"></i>
        <div class="nm">${esc(it.name)}</div><div class="ds">${esc(it.desc)}</div><div class="muted">You have ${s.inventory[id] || 0}</div>
        <button class="btn small" data-buy="${id}" ${s.cat.gold < it.price ? 'disabled' : ''}>Buy for ${it.price} gold</button></div>`).join('')}</div>
      <h3 style="margin-top:20px">Hats</h3>
      <div class="grid-cards">${hatsForSale.map(([id, h]) => {
        const owned = s.hats.includes(id);
        return `<div class="card"><i data-cat="${s.cat.breed}" data-hat="${id}" data-scale="4"></i><div class="nm">${esc(h.name)}</div>
          ${owned ? '<div class="muted">Owned</div>' : `<button class="btn small" data-hat="${id}" ${s.cat.gold < h.price ? 'disabled' : ''}>Buy for ${h.price} gold</button>`}</div>`;
      }).join('')}</div>
      <p class="muted">Some hats can only be won from bosses.</p>`;
    placeSprites($('#app'));
    for (const b of $$('[data-buy]')) b.onclick = () => {
      const it = ITEMS[b.dataset.buy];
      if (s.cat.gold < it.price) return;
      s.cat.gold -= it.price; s.inventory[b.dataset.buy] = (s.inventory[b.dataset.buy] || 0) + 1;
      sfx.coin(); save(); renderHud(); render(); toast(`Bought ${esc(it.name)}`);
    };
    for (const b of $$('button[data-hat]')) b.onclick = () => {
      const id = b.dataset.hat, h = HATS[id];
      if (s.cat.gold < h.price) return;
      s.cat.gold -= h.price; s.hats.push(id); s.cat.hat = id;
      sfx.coin(); sfx.meow(1.2); save(); renderHud(); render(); toast(`Bought and put on the ${esc(h.name)}`);
    };
  };
  render();
};

/* ---------- Wardrobe ---------- */
G.screens.wardrobe = () => {
  const s = G.state;
  const render = () => {
    const list = [null, ...Object.keys(HATS).filter(h => s.hats.includes(h))];
    $('#app').innerHTML = `<div class="section-title"><h2>Hats</h2><span class="muted">${s.hats.length} of ${Object.keys(HATS).length} collected</span></div>
      <div class="grid-cards">${list.map(h => `<div class="card ${s.cat.hat === h ? 'equipped' : ''}"><i data-cat="${s.cat.breed}" data-hat="${h || ''}" data-scale="5"></i>
        <div class="nm">${h ? esc(HATS[h].name) : 'No hat'}</div>
        <button class="btn small ${s.cat.hat === h ? 'plain' : ''}" data-wear="${h || ''}">${s.cat.hat === h ? 'Wearing' : 'Wear'}</button></div>`).join('')}</div>
      ${s.hats.length ? '' : '<p class="muted">No hats yet. Beat bosses or visit the shop.</p>'}`;
    placeSprites($('#app'));
    for (const b of $$('[data-wear]')) b.onclick = () => { s.cat.hat = b.dataset.wear || null; sfx.meow(1.1); save(); renderHud(); render(); };
  };
  render();
};

/* ---------- Stats ---------- */
G.screens.stats = () => renderStats($('#app'), keyboardHtml);

/* ---------- Settings ---------- */
G.screens.settings = () => {
  const s = G.state, st = s.settings;
  $('#app').innerHTML = `<div class="panel" style="max-width:700px;margin:0 auto">
    <h2>Settings</h2>
    <div class="setting"><div><b>Sound effects</b><p>Meows, hisses and pounces.</p></div><input type="checkbox" id="s-sound" ${st.sound ? 'checked' : ''}></div>
    <div class="setting"><div><b>Target speed: <span id="tv">${st.targetWpm}</span> wpm</b><p>A new key unlocks once every learned key reaches this speed. Lower it if unlocks feel slow.</p></div>
      <input type="range" id="s-target" min="15" max="90" step="5" value="${st.targetWpm}"></div>
    <div class="setting"><div><b>Always include capitals</b><p>Normally they start in the Dog Park.</p></div><input type="checkbox" id="s-caps" ${st.caps ? 'checked' : ''}></div>
    <div class="setting"><div><b>Always include punctuation</b><p>Normally it starts on Bath Day.</p></div><input type="checkbox" id="s-punct" ${st.punct ? 'checked' : ''}></div>
    <div class="setting"><div><b>Always include numbers</b><p>Normally they start in the Laser Dimension.</p></div><input type="checkbox" id="s-nums" ${st.nums ? 'checked' : ''}></div>
    <div class="setting"><div><b>Save files</b><p>Export your cat to a file or a code, or import one from another browser or copy of the game.</p></div>
      <button class="btn small mint" id="saves">Import / export</button></div>
    <div class="setting"><div><b>Reset everything</b><p>Deletes your cat and all progress in this browser.</p></div><button class="btn small pink" id="reset">Reset</button></div>
  </div>`;
  $('#s-sound').onchange = e => { st.sound = e.target.checked; setSound(st.sound); save(); renderHud(); };
  $('#s-target').oninput = e => { st.targetWpm = +e.target.value; $('#tv').textContent = st.targetWpm; save(); };
  for (const k of ['caps', 'punct', 'nums']) $(`#s-${k}`).onchange = e => { st[k] = e.target.checked; save(); };
  $('#saves').onclick = openSaveManager;
  $('#reset').onclick = () => {
    modal(`<h2>Reset everything?</h2><p>${esc(s.cat.name)} and all progress will be gone for good.</p>
      <div class="row" style="justify-content:center"><button class="btn pink" id="yes">Delete my save</button><button class="btn plain" id="no">Cancel</button></div>`);
    $('#yes').onclick = () => { clearState(); G.state = null; G.hp = null; go('title'); };
    $('#no').onclick = closeModal;
  };
};

/* ---------- Boot ---------- */
G.state = loadState();
if (G.state) { setSound(G.state.settings.sound); heal(); }
go('title');

})();
