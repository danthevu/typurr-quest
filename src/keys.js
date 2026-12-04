// Adaptive key learning: track per-key speed, pick a focus key, unlock new keys.
export const LETTER_ORDER = 'enitrlsauodychgmpbkvwfzxqj'.split('');
export const START_KEYS = 6;

export function newKeyStats() {
  const stats = {};
  for (const k of LETTER_ORDER) stats[k] = { time: null, samples: 0, hits: 0, misses: 0, best: 0 };
  return stats;
}

// ms per keystroke -> words per minute (5 chars per word)
export function keyWpm(st) { return st && st.time ? 12000 / st.time : 0; }
export function confidence(st, target) { return keyWpm(st) / target; }

export function unlockedLetters(state) { return LETTER_ORDER.slice(0, state.keys.unlocked); }

// The weakest learned key below target speed. New keys start at the bottom.
export function focusKey(state) {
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
export function applyLesson(state, samples, hits, misses) {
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
