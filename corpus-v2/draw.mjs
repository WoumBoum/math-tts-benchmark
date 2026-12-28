// Prints the page order for each source. Usage: node draw.mjs <folder with the PDFs, named as in sources.json>
import fs from 'node:fs'; import path from 'node:path'; import crypto from 'node:crypto'; import { execFileSync } from 'node:child_process';
const sha = (x) => crypto.createHash('sha256').update(x).digest('hex'), S = JSON.parse(fs.readFileSync(new URL('./sources.json', import.meta.url))), out = {};
for (const [id, s] of Object.entries(S)) { const all = []; for (const d of s.documents) { const f = path.join(process.argv[2], d.file), h = sha(fs.readFileSync(f)); if (d.sha256 && d.sha256 !== h) throw new Error('changed: ' + d.file); d.sha256 = h;
  const n = +execFileSync('pdfinfo', [f]).toString().match(/Pages:\s+(\d+)/)[1]; for (let p = 1; p <= n; p++) all.push({ file: d.file, page: p, key: sha(`${id}:${h}:${p}`) }); } out[id] = all.sort((a, b) => (a.key < b.key ? -1 : 1)).map(({ file, page }) => ({ file, page })); }
fs.writeFileSync(new URL('./sources.json', import.meta.url), JSON.stringify(S, null, 2) + '\n'); fs.writeFileSync(new URL('./page-order.json', import.meta.url), JSON.stringify(out) + '\n');
for (const [k, v] of Object.entries(out)) console.log(k, v.length, v.slice(0, 8).map((x) => `${x.file}#${x.page}`).join(' '));
