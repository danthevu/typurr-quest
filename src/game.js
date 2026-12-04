// Shared game state and UI helpers.
import { saveState } from './save.js';
import { BREEDS, ENEMIES, xpToNext, catMaxHp } from './data.js';
import { catCanvas, enemyCanvas, iconCanvas, hatCanvas } from './sprites.js';
import { drawBackground } from './bg.js';
import { sfx } from './audio.js';

export const G = { state: null, screen: null, screens: {}, cleanup: null, hp: null };

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function save() { if (G.state) saveState(G.state); }

export function maxHp() { return catMaxHp(G.state.cat.level, G.state.cat.breed); }
export function heal() { G.hp = maxHp(); }

export function go(name, arg) {
  if (G.cleanup) { G.cleanup(); G.cleanup = null; }
  closeModal();
  G.screen = name;
  G.screens[name](arg);
  renderHud();
  window.scrollTo(0, 0);
}

export function toast(msg, ms = 2600) {
  const t = document.createElement('div');
  t.className = 'toast'; t.innerHTML = msg;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), ms);
}

export function modal(html) {
  const m = $('#modal');
  m.innerHTML = `<div class="panel">${html}</div>`;
  m.hidden = false;
  placeSprites(m);
  return m.firstElementChild;
}
export function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; }

export function catSprite(scale = 4, breed = G.state?.cat.breed, hat = G.state?.cat.hat) {
  return catCanvas(BREEDS[breed].palette, hat, scale);
}

export function enemySprite(id, scale = 4) {
  const e = ENEMIES[id];
  return enemyCanvas(e.sprite, e.pal || {}, scale, !!e.crown);
}

// Replace placeholder elements with sprites: <i data-cat="breed" data-hat="x" data-scale="4">
export function placeSprites(root) {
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
export function gainXp(amount) {
  const cat = G.state.cat;
  cat.xp += amount;
  let ups = 0;
  while (cat.xp >= xpToNext(cat.level)) { cat.xp -= xpToNext(cat.level); cat.level++; ups++; }
  if (ups) G.hp = maxHp();
  return ups;
}

const NAV = [['map', 'Map'], ['bag', 'Bag'], ['shop', 'Shop'], ['wardrobe', 'Hats'], ['stats', 'Stats'], ['settings', 'Settings']];

export function renderHud() {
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
