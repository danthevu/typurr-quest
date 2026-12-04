// Static game data: breeds, zones, enemies, items, hats.

export const BREEDS = {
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

export const ITEMS = {
  fish:    { name: 'Fish Snack', desc: 'Restores 35% HP.', price: 15, icon: 'fish' },
  salmon:  { name: 'Grand Salmon', desc: 'Restores all HP.', price: 45, icon: 'salmon' },
  catnip:  { name: 'Catnip', desc: 'Double damage for the rest of this fight.', price: 40, icon: 'catnip' },
  yarn:    { name: 'Yarn Ball', desc: 'Blocks the next 3 enemy hits.', price: 30, icon: 'yarn' },
  feather: { name: 'Lucky Feather', desc: '+50% XP from this fight.', price: 35, icon: 'feather' },
};

export const HATS = {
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
export const ENEMIES = {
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
export const ZONES = [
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

export const KILLS_FOR_BOSS = 5;

export function zoneIndex(id) { return ZONES.findIndex(z => z.id === id); }

// Enemy stats scale with the zone.
export function enemyStats(zoneIdx, isBoss) {
  const z = zoneIdx;
  const expectedAtk = 5 + 1.5 * (3 * z);
  let hp = Math.round(expectedAtk * 14 * (0.9 + Math.random() * 0.2));
  let atk = 3 + 2 * z;
  let xp = 14 + 10 * z;
  let gold = 6 + 5 * z;
  if (isBoss) { hp = Math.round(hp * 2.6); atk = Math.round(atk * 1.3); xp *= 5; gold *= 6; }
  return { hp, maxHp: hp, atk, xp, gold };
}

export function xpToNext(level) { return 50 + 30 * (level - 1) + 6 * (level - 1) ** 2; }
export function catMaxHp(level, breed) { return Math.round((50 + 8 * (level - 1)) * (BREEDS[breed]?.mods.hp || 1)); }
export function catAtk(level) { return 5 + 1.5 * (level - 1); }
