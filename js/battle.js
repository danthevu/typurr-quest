// The battle screen: typing drives combat.
import { G, $, $$, esc, save, go, modal, maxHp, gainXp, placeSprites, renderHud, catSprite, enemySprite, toast } from './game.js';
import { ZONES, ENEMIES, ITEMS, HATS, BREEDS, KILLS_FOR_BOSS, enemyStats, catAtk } from './data.js';
import { unlockedLetters, focusKey, applyLesson, LETTER_ORDER } from './keys.js';
import { generateLine } from './textgen.js';
import { drawBackground } from './bg.js';
import { sfx } from './audio.js';

const rand = (a, b) => a + Math.random() * (b - a);

export function bossReady(zoneId) { return G.state.zones[zoneId].kills >= KILLS_FOR_BOSS; }

export function startBattle({ zoneId, boss = false }) {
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
