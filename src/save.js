import { newKeyStats, START_KEYS } from './keys.js';
import { ZONES } from './data.js';

const KEY = 'typurr-quest-save-v1';

export function freshState(name, breed) {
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

export function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY));
    if (!s || s.version !== 1) return null;
    for (const z of ZONES) if (!s.zones[z.id]) s.zones[z.id] = { kills: 0, bossBeaten: false };
    return s;
  } catch { return null; }
}

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}

export function clearState() { localStorage.removeItem(KEY); }
