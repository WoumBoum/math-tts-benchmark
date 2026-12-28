// Success per app from the listeners' answers and the human correction. node interfaces/score.mjs
import { readFileSync, writeFileSync } from 'node:fs'
const json = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url)))
const key = json('listening-key.json'), a = json('responses/answers.json'), c = json('responses/corrections.json')
const wilson = (k, n, z = 1.96) => { const p = k / n, d = 1 + z * z / n, m = (p + z * z / 2 / n) / d, h = z * Math.sqrt(p * (1 - p) / n + z * z / 4 / n / n) / d; return [Math.max(0, m - h), Math.min(1, m + h)].map((x) => +(100 * x).toFixed(1)) }
const ok = {}, out = {}
for (const app of ['chatgpt', 'claude', 'syllo']) {
  const rows = Object.entries(key).flatMap(([v, l]) => l.filter((x) => x.app === app).map((x) => ({ v, ...x, said: a[v][x.n], verdict: c[v][x.n] })))
  if (rows.some((r) => (r.said < 2) !== !!r.verdict)) throw new Error('correction does not match answers')
  ok[app] = Object.fromEntries(rows.map((r) => [r.id, r.verdict === 'juste']))
  const k = rows.filter((r) => r.verdict === 'juste').length, s = rows.filter((r) => r.verdict === 'juste' && r.said === 0).length
  const strict = rows.filter((r) => r.verdict === 'juste' && !c.audioConflicts[r.v]?.[r.n]).length
  out[app] = { strictCorrect: strict, strictWilson95: wilson(strict, rows.length), n: rows.length, correct: k, percent: +(100 * k / rows.length).toFixed(1), wilson95: wilson(k, rows.length), correctWithoutHesitation: s, guessedCorrect: rows.filter((r) => r.said === 1 && r.verdict === 'juste').map((r) => `${r.v} #${r.n} ${r.id}`) }
}
for (const o of ['chatgpt', 'claude']) { const ids = Object.keys(ok.syllo); out[`syllo-vs-${o}`] = { onlySyllo: ids.filter((i) => ok.syllo[i] && !ok[o][i]).length, onlyOther: ids.filter((i) => !ok.syllo[i] && ok[o][i]).length } }
writeFileSync(new URL('results.json', import.meta.url), JSON.stringify(out, null, 2) + '\n'); console.log(JSON.stringify(out, null, 1))
// Sensitivity: give the other apps every reading the transcript audit finds clear, then borderline too.
const audit = json('responses/transcript-audit.json')
const strictIds = Object.entries(key).flatMap(([v, l]) => l.filter((x) => x.app === 'syllo' && c[v][x.n] === 'juste' && !c.audioConflicts[v]?.[x.n]).map((x) => x.id))
const binom = (n, k) => { let r = 1; for (let i = 0; i < k; i++) r = r * (n - i) / (i + 1); return r }
const mcnemar = (b, d) => { const n = b + d; let s = 0; for (let i = 0; i <= Math.min(b, d); i++) s += binom(n, i); return Math.min(1, 2 * s / 2 ** n) }
out.sensitivity = {}
for (const o of ['chatgpt', 'claude']) for (const level of ['listeners', 'clear', 'borderline']) {
  const add = level === 'listeners' ? [] : level === 'clear' ? audit[o].clear : [...audit[o].clear, ...audit[o].borderline]
  if (add.some((i) => ok[o][i] !== false)) throw new Error('audit item is not a failure')
  const good = new Set([...Object.keys(ok[o]).filter((i) => ok[o][i]), ...add])
  const only = strictIds.filter((i) => !good.has(i)).length, other = [...good].filter((i) => !strictIds.includes(i)).length
  out.sensitivity[`${o}-${level}`] = { correct: good.size, wilson95: wilson(good.size, 30), onlySylloStrict: only, onlyOther: other, mcnemarP: mcnemar(only, other) }
}
writeFileSync(new URL('results.json', import.meta.url), JSON.stringify(out, null, 2) + '\n'); console.log(JSON.stringify(out.sensitivity, null, 1))
