import { G, esc, placeSprites } from './game.js';
import { LETTER_ORDER, keyWpm } from './keys.js';
import { ZONES } from './data.js';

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

export function renderStats(app, keyboardHtml) {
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
