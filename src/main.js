import { G, $, $$, esc, save, go, modal, closeModal, maxHp, heal, placeSprites, renderHud, toast } from './game.js';
import { BREEDS, ZONES, ENEMIES, ITEMS, HATS, KILLS_FOR_BOSS } from './data.js';
import { loadState, freshState, clearState } from './save.js';
import { LETTER_ORDER, keyWpm, confidence, focusKey } from './keys.js';
import { startBattle, bossReady } from './battle.js';
import { renderStats } from './stats.js';
import { sfx, setSound } from './audio.js';

G.onSoundToggle = () => {
  G.state.settings.sound = !G.state.settings.sound;
  setSound(G.state.settings.sound);
  save(); renderHud();
  if (G.state.settings.sound) sfx.meow();
};

export function zoneOpen(i) {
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
export function keyboardHtml(big = false) {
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
    <div class="setting"><div><b>Back up progress</b><p>Download your save, or load one from a file.</p></div>
      <div class="row"><button class="btn small plain" id="exp">Download</button><label class="btn small plain">Load<input type="file" id="imp" accept=".json,application/json" hidden></label></div></div>
    <div class="setting"><div><b>Reset everything</b><p>Deletes your cat and all progress in this browser.</p></div><button class="btn small pink" id="reset">Reset</button></div>
  </div>`;
  $('#s-sound').onchange = e => { st.sound = e.target.checked; setSound(st.sound); save(); renderHud(); };
  $('#s-target').oninput = e => { st.targetWpm = +e.target.value; $('#tv').textContent = st.targetWpm; save(); };
  for (const k of ['caps', 'punct', 'nums']) $(`#s-${k}`).onchange = e => { st[k] = e.target.checked; save(); };
  $('#exp').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(s)], { type: 'application/json' }));
    a.download = `typurr-quest-${s.cat.name}.json`; a.click();
  };
  $('#imp').onchange = async e => {
    try {
      const data = JSON.parse(await e.target.files[0].text());
      if (data.version !== 1 || !data.cat) throw new Error('bad');
      G.state = data; heal(); save(); setSound(data.settings.sound); toast('Save loaded'); go('map');
    } catch { toast('That file is not a Typurr Quest save'); }
  };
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
