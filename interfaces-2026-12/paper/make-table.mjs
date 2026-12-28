// Writes formulas-table.tex from the data, so the appendix cannot drift from the results.
import { readFileSync, writeFileSync } from 'node:fs'
const j = (p) => JSON.parse(readFileSync(new URL('../' + p, import.meta.url)))
const F = j('../corpus-v2/formulas.json'), K = j('listening-key.json'), A = j('responses/answers.json'), C = j('responses/corrections.json'), T = j('responses/transcript-audit.json')
const name = { 'maths-lesbre': 'Maths A', 'maths-conduche': 'Maths B', 'physics-lesbre': 'Physics A', 'physics-thibierge': 'Physics B', 'paces-ruiz': 'PACES A', 'paces-wisniewski': 'PACES B' }
const cell = (id, app) => { for (const v in K) for (const x of K[v]) if (x.id === id && x.app === app) {
  const said = A[v][x.n], good = C[v][x.n] === 'juste'
  if (good) return (said ? '\\guess' : '\\sure') + (C.audioConflicts[v]?.[x.n] && app === 'syllo' ? '$^{\\dagger}$' : '')
  return '\\fail' + (T[app]?.clear.includes(id) ? '$^{\\ast}$' : T[app]?.borderline.includes(id) ? '$^{\\circ}$' : '') } }
writeFileSync(new URL('formulas-table.tex', import.meta.url), F.map((f) => `${name[f.source]} & \\fit{$${f.latex}$} & ${['chatgpt', 'claude', 'syllo'].map((a) => cell(f.id, a)).join(' & ')} \\\\[${f.latex.includes('oiint') ? 9 : 3}pt]`).join('\n') + '\n')
