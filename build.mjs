// Bundles src/*.js into one classic script (typurr-quest.js) so the game
// also runs when index.html is opened straight from disk (file://).
// Run: node build.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const ORDER = ['data', 'corpus', 'keys', 'textgen', 'save', 'audio', 'sprites', 'bg', 'game', 'battle', 'stats', 'saves', 'main'];
let out = '// Built by build.mjs from src/. Edit the files in src/, then run: node build.mjs\n(function () {\n\'use strict\';\n';
for (const name of ORDER) {
  const src = readFileSync(new URL(`./src/${name}.js`, import.meta.url), 'utf8')
    .replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^export\s+(?=(const|let|function|async|class)\b)/gm, '');
  if (/^\s*(import|export)\b/m.test(src)) throw new Error(`Unhandled import/export in ${name}.js`);
  out += `\n// ---- ${name}.js ----\n${src}\n`;
}
out += '})();\n';
writeFileSync(new URL('./typurr-quest.js', import.meta.url), out);
console.log(`Wrote typurr-quest.js (${(out.length / 1024).toFixed(1)} KB)`);
