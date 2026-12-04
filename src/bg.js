// Procedural pixel backgrounds for each zone, drawn at low resolution.
export const BG_W = 192, BG_H = 96;

function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x | 0, y | 0, w | 0, h | 0); }

function sky(c, top, bottom, h) {
  for (let y = 0; y < h; y++) {
    const t = y / h;
    const mix = (a, b) => Math.round(parseInt(a, 16) * (1 - t) + parseInt(b, 16) * t);
    const r = mix(top.slice(1, 3), bottom.slice(1, 3)), g = mix(top.slice(3, 5), bottom.slice(3, 5)), b = mix(top.slice(5, 7), bottom.slice(5, 7));
    rect(c, 0, y, BG_W, 1, `rgb(${r},${g},${b})`);
  }
}
function cloud(c, x, y) { rect(c, x, y, 18, 4, '#ffffff'); rect(c, x + 4, y - 3, 10, 3, '#ffffff'); rect(c, x + 2, y + 4, 14, 1, '#dfeefa'); }
function grass(c, y, base, dark, r) {
  rect(c, 0, y, BG_W, BG_H - y, base);
  for (let i = 0; i < 70; i++) { const x = r() * BG_W, yy = y + 2 + r() * (BG_H - y - 3); rect(c, x, yy, 1, 2, dark); rect(c, x + 1, yy + 1, 1, 1, dark); }
}
function stars(c, r, n, h) { for (let i = 0; i < n; i++) rect(c, r() * BG_W, r() * h, 1, 1, r() > 0.7 ? '#fff6c2' : '#ffffff'); }

const DRAW = {
  kitchen(c, r) {
    rect(c, 0, 0, BG_W, 62, '#fbe8c8');
    for (let x = 0; x < BG_W; x += 8) for (let y = 0; y < 40; y += 8) rect(c, x, y, 1, 1, '#f1d5a8');
    rect(c, 22, 8, 34, 24, '#8c5a3c'); rect(c, 24, 10, 30, 20, '#a9dcf5'); rect(c, 38, 10, 2, 20, '#8c5a3c'); rect(c, 24, 19, 30, 2, '#8c5a3c');
    rect(c, 20, 6, 38, 3, '#e86f6f'); for (let x = 20; x < 58; x += 4) rect(c, x, 9, 2, 3, '#e86f6f');
    rect(c, 110, 30, 82, 26, '#c48b5c'); rect(c, 108, 28, 84, 4, '#e7c9a0');
    rect(c, 120, 36, 18, 14, '#a96f45'); rect(c, 146, 36, 18, 14, '#a96f45'); rect(c, 172, 36, 16, 14, '#a96f45');
    rect(c, 128, 42, 3, 2, '#f7c948'); rect(c, 154, 42, 3, 2, '#f7c948');
    rect(c, 130, 20, 12, 8, '#9aa4b0'); rect(c, 128, 26, 16, 2, '#7d8792'); rect(c, 141, 22, 4, 2, '#9aa4b0');
    for (let x = 0; x < BG_W; x += 12) for (let y = 62; y < BG_H; y += 12) rect(c, x, y, 12, 12, ((x + y) / 12) % 2 ? '#f6d6a8' : '#e8b77f');
    rect(c, 0, 60, BG_W, 2, '#c48b5c');
  },
  living(c, r) {
    for (let x = 0; x < BG_W; x += 8) { rect(c, x, 0, 4, 62, '#f7dde6'); rect(c, x + 4, 0, 4, 62, '#f3cfdc'); }
    rect(c, 130, 10, 40, 26, '#6b4a3a'); rect(c, 132, 12, 36, 22, '#bfe3f2'); rect(c, 136, 18, 6, 4, '#ffffff');
    rect(c, 14, 34, 64, 22, '#7a8fd0'); rect(c, 10, 30, 8, 26, '#6577b8'); rect(c, 74, 30, 8, 26, '#6577b8'); rect(c, 18, 28, 56, 10, '#8fa2de');
    rect(c, 30, 30, 10, 6, '#f7c948'); rect(c, 52, 30, 10, 6, '#ff9eb5');
    rect(c, 0, 62, BG_W, BG_H - 62, '#c48a5a');
    for (let y = 66; y < BG_H; y += 6) rect(c, 0, y, BG_W, 1, '#a9703f');
    for (let i = 0; i < 18; i++) rect(c, r() * BG_W, 62 + r() * 34, 1, 5, '#a9703f');
    rect(c, 50, 74, 100, 16, '#d65f6f'); rect(c, 54, 77, 92, 10, '#e88c8c'); rect(c, 58, 80, 84, 4, '#d65f6f');
  },
  backyard(c, r) {
    sky(c, '#8fd0f5', '#d4effc', 60); cloud(c, 20, 12); cloud(c, 120, 20); cloud(c, 160, 8);
    rect(c, 0, 34, BG_W, 26, '#e8c48a');
    for (let x = 0; x < BG_W; x += 10) { rect(c, x, 30, 8, 30, '#f0d29e'); rect(c, x + 2, 28, 4, 2, '#f0d29e'); rect(c, x + 8, 30, 2, 30, '#c9a06a'); }
    rect(c, 0, 40, BG_W, 2, '#c9a06a'); rect(c, 0, 52, BG_W, 2, '#c9a06a');
    grass(c, 60, '#7bc67b', '#5aa85a', r);
    for (let i = 0; i < 8; i++) { const x = r() * BG_W, y = 64 + r() * 28; rect(c, x, y, 2, 2, r() > 0.5 ? '#ffffff' : '#f7c948'); }
  },
  pond(c, r) {
    sky(c, '#9ed9f2', '#e6f6fd', 56); cloud(c, 60, 14); cloud(c, 150, 10);
    rect(c, 0, 44, BG_W, 14, '#8bc98b'); for (let x = 0; x < BG_W; x += 14) rect(c, x, 38 + (x % 3), 10, 8, '#6fb36f');
    grass(c, 56, '#86cf7e', '#62ad5c', r);
    rect(c, 40, 66, 120, 22, '#5fa8d3'); rect(c, 34, 70, 132, 14, '#5fa8d3'); rect(c, 50, 70, 30, 1, '#a9dcf5'); rect(c, 100, 78, 40, 1, '#a9dcf5');
    rect(c, 70, 74, 10, 4, '#3f9a4f'); rect(c, 120, 70, 8, 3, '#3f9a4f'); rect(c, 74, 73, 2, 2, '#ff9eb5');
    for (let i = 0; i < 6; i++) { const x = 10 + r() * 20; rect(c, x, 50 + r() * 10, 1, 12, '#3f7a3f'); rect(c, x, 48, 2, 4, '#8a5a32'); }
  },
  alley(c, r) {
    rect(c, 0, 0, BG_W, 64, '#a85a4a');
    for (let y = 0; y < 64; y += 6) { rect(c, 0, y, BG_W, 1, '#7d3f35'); for (let x = (y / 6) % 2 ? 0 : 6; x < BG_W; x += 12) rect(c, x, y, 1, 6, '#7d3f35'); }
    rect(c, 30, 14, 26, 18, '#3a3550'); rect(c, 32, 16, 22, 14, '#f7d97a'); rect(c, 42, 16, 2, 14, '#3a3550');
    rect(c, 140, 8, 3, 56, '#5b5b6b');
    rect(c, 0, 64, BG_W, BG_H - 64, '#6b6b78');
    for (let i = 0; i < 30; i++) rect(c, r() * BG_W, 64 + r() * 32, 2, 1, '#5a5a66');
    rect(c, 150, 46, 22, 22, '#7d8a95'); rect(c, 148, 44, 26, 4, '#97a4ae'); rect(c, 156, 40, 10, 4, '#97a4ae');
    rect(c, 8, 54, 16, 12, '#c9a06a'); rect(c, 8, 54, 16, 2, '#a9803f');
  },
  rooftops(c, r) {
    sky(c, '#1d1f4d', '#46407a', 70); stars(c, r, 60, 50);
    rect(c, 150, 10, 14, 14, '#fff3c4'); rect(c, 148, 12, 2, 10, '#fff3c4'); rect(c, 164, 12, 2, 10, '#fff3c4'); rect(c, 154, 14, 3, 3, '#ebdca0');
    for (let i = 0; i < 6; i++) { const x = i * 34 + r() * 10, h = 20 + r() * 20; rect(c, x, 70 - h, 26, h, '#2b2a55'); rect(c, x + 6, 72 - h, 4, 4, '#f7d97a'); }
    rect(c, 0, 66, BG_W, BG_H - 66, '#8c4a3c');
    for (let y = 66; y < BG_H; y += 5) for (let x = (y % 2) * 4; x < BG_W; x += 8) rect(c, x, y, 7, 4, '#a35a48');
    rect(c, 20, 44, 14, 22, '#7a3f34'); rect(c, 18, 42, 18, 3, '#5e2f27');
  },
  dogpark(c, r) {
    sky(c, '#8fd0f5', '#e1f4fc', 58); cloud(c, 40, 16); cloud(c, 130, 8);
    for (let i = 0; i < 5; i++) { const x = 10 + i * 42; rect(c, x + 8, 34, 6, 24, '#8a5a32'); rect(c, x, 18, 22, 18, '#4fa65a'); rect(c, x + 4, 12, 14, 8, '#5fbf6a'); }
    grass(c, 58, '#7fcf7a', '#5aa85a', r);
    rect(c, 160, 64, 8, 14, '#e94b5b'); rect(c, 158, 66, 12, 3, '#c43a49'); rect(c, 161, 61, 6, 3, '#e94b5b');
    rect(c, 20, 80, 6, 6, '#f7c948'); rect(c, 21, 79, 4, 1, '#f7c948');
  },
  bath(c, r) {
    rect(c, 0, 0, BG_W, 66, '#dff1f7');
    for (let x = 0; x < BG_W; x += 10) rect(c, x, 0, 1, 66, '#b9dde9');
    for (let y = 0; y < 66; y += 10) rect(c, 0, y, BG_W, 1, '#b9dde9');
    rect(c, 20, 10, 24, 30, '#c9ced6'); rect(c, 22, 12, 20, 26, '#eef7fb');
    rect(c, 0, 66, BG_W, BG_H - 66, '#bfe3ee');
    rect(c, 60, 76, 70, 14, '#ff9eb5'); for (let x = 62; x < 128; x += 4) rect(c, x, 90, 2, 2, '#ff9eb5');
    for (let i = 0; i < 14; i++) { const x = r() * BG_W, y = r() * 60, s = 2 + r() * 4; rect(c, x, y, s, s, 'rgba(255,255,255,0.8)'); }
    rect(c, 160, 54, 14, 10, '#f7c948'); rect(c, 170, 50, 6, 6, '#f7c948'); rect(c, 175, 52, 3, 2, '#f39c38');
  },
  laser(c, r) {
    sky(c, '#120a2a', '#3a1760', 60); stars(c, r, 40, 56);
    rect(c, 0, 56, BG_W, 4, '#ff4d9a');
    rect(c, 0, 60, BG_W, BG_H - 60, '#1a0d33');
    for (let x = -BG_W; x < BG_W * 2; x += 16) for (let y = 60; y < BG_H; y++) rect(c, BG_W / 2 + (x - BG_W / 2) * ((y - 56) / 40), y, 1, 1, '#7b3fd1');
    for (let y = 62, s = 2; y < BG_H; y += s, s += 2) rect(c, 0, y, BG_W, 1, '#7b3fd1');
    rect(c, 80, 30, 30, 26, '#ff4d9a'); rect(c, 84, 26, 22, 4, '#ff4d9a'); rect(c, 88, 22, 14, 4, '#ff4d9a');
    for (let y = 36; y < 56; y += 4) rect(c, 80, y, 30, 1, '#120a2a');
  },
};

export function drawBackground(canvas, id) {
  canvas.width = BG_W; canvas.height = BG_H;
  const c = canvas.getContext('2d');
  c.imageSmoothingEnabled = false;
  const seed = [...id].reduce((a, ch) => a + ch.charCodeAt(0) * 31, 7);
  (DRAW[id] || DRAW.kitchen)(c, rng(seed));
  return canvas;
}
