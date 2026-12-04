// Invents pronounceable practice words from a letter model, using only the
// keys the player has learned, and leaning on the focus key.
import { CORPUS } from './corpus.js';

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
export function generateLine(opts) {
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
