// Save manager: export to a file or a copyable code, import from either.
import { G, $, esc, save, go, modal, closeModal, heal, toast } from './game.js';
import { BREEDS, ZONES } from './data.js';
import { exportCode, parseSave } from './save.js';
import { setSound, sfx } from './audio.js';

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

export function openSaveManager() {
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
