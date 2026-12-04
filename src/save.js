import { newKeyStats, START_KEYS } from './keys.js';
import { ZONES, BREEDS, HATS } from './data.js';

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

// Checks a save object and fills in anything missing. Returns null if it is not a save.
export function normalizeState(s) {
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

export function loadState() {
  try { return normalizeState(JSON.parse(localStorage.getItem(KEY))); } catch { return null; }
}

const CODE_PREFIX = 'TYPURR1:';

export function exportCode(state) {
  const bytes = new TextEncoder().encode(JSON.stringify(state));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return CODE_PREFIX + btoa(bin);
}

// Accepts a save code or raw save JSON. Returns a checked save or null.
export function parseSave(text) {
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

export function saveState(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* storage full or blocked */ }
}

export function clearState() { localStorage.removeItem(KEY); }
