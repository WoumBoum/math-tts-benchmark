// Builds one self-contained correction page per listening version: the recording, what the
// listener declared, the source formula, and right / wrong / can't tell. Never names the app.
// KATEX=<path to katex/dist> node interfaces/build-correction.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
const here = new URL('.', import.meta.url), dist = process.env.KATEX
const katex = createRequire(import.meta.url)(dist + '/katex.js')
const json = (p) => JSON.parse(readFileSync(new URL(p, here)))
const key = json('listening-key.json'), answers = json('responses/answers.json')
const F = Object.fromEntries(json('../corpus-v2/formulas.json').map((f) => [f.id, f.latex]))
const css = readFileSync(dist + '/katex.min.css', 'utf8').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^;}]*/g, (_, f) => `src:url(data:font/woff2;base64,${readFileSync(`${dist}/${f}`).toString('base64')}) format("woff2")`)
const said = ['Oui, sans hésiter', 'Oui, mais j’ai deviné', 'Non']
mkdirSync(new URL('correction/', here), { recursive: true })
for (const v of [1, 2, 3]) {
  const listening = readFileSync(new URL(`listening/version-${v}.html`, here), 'utf8')
  const clips = JSON.parse(listening.match(/,C=(\[.*?\]),K=/s)[1])
  const card = (c) => {
    const a = answers[`version-${v}`][c.n]
    const math = katex.renderToString(F[c.id], { displayMode: true, output: 'html', throwOnError: true })
    return `<section data-n="${c.n}" data-a="${a}"><h2>N° ${c.n}</h2><p>Réponse donnée : <b>${said[a]}</b></p><div class="m">${math}</div><audio controls preload="none" src="data:audio/mpeg;base64,${clips[c.n - 1]}"></audio>${a < 2 ? '<div class="row"><button>Juste</button><button>Faux</button><button>On ne sait plus</button></div>' : ''}</section>`
  }
  const all = key[`version-${v}`], judge = all.filter((c) => answers[`version-${v}`][c.n] < 2), no = all.filter((c) => answers[`version-${v}`][c.n] === 2)
  writeFileSync(new URL(`correction/correction-${v}.html`, here), `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Correction ${v}</title>
<style>${css}
body{font:17px/1.5 system-ui,sans-serif;max-width:44rem;margin:0 auto;padding:1.5rem;color:#1b1b1f;background:#fff}section{border-top:1px solid #ccc;padding:.5rem 0 1.25rem}h2{font-size:1.3rem;margin:.5rem 0 0}p{margin:.4rem 0}.m{overflow-x:auto;overflow-y:hidden;padding:.3rem 0}button{font:inherit;padding:.6rem 1rem;border:1px solid #bbb;border-radius:.6rem;background:#fff;color:inherit;cursor:pointer;min-height:44px}button.on{background:#1b1b1f;color:#fff}.row{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.8rem}audio{width:100%}textarea{width:100%;height:8rem;box-sizing:border-box;font:inherit}summary{cursor:pointer;padding:1rem 0}</style>
<h1>Correction de l’écoute ${v}</h1><p>Compare chaque formule avec ce que la personne avait écrit ou compris.</p><ul><li><b>Juste</b> : même sens mathématique, même si l’écriture est différente.</li><li><b>Faux</b> : il manque quelque chose ou un symbole a changé (indice, exposant, signe, vecteur, parenthèses).</li><li><b>On ne sait plus</b> : la feuille est perdue et la personne ne s’en souvient pas.</li></ul><p>Le mieux est de corriger la feuille d’un autre. Réécoute si tu as un doute. Sur téléphone, fais glisser les longues formules vers la gauche pour voir la fin.</p>
${judge.map(card).join('\n')}
<h2 id="left"></h2><p>À la fin, copie ce texte et envoie-le.</p><textarea id="out" readonly></textarea><div class="row"><button id="copy">Copier</button></div>
<details><summary>Voir les ${no.length} formules notées « Non » (rien à corriger)</summary>${no.map(card).join('\n')}</details>
<script>const K='correction${v}',A=JSON.parse(localStorage.getItem(K)||'{}'),S=[...document.querySelectorAll('section')].filter(s=>s.dataset.a<2),L=['juste','faux','?'];
function up(){S.forEach(s=>[...s.querySelectorAll('button')].forEach((b,k)=>b.classList.toggle('on',A[s.dataset.n]===L[k])));const r=S.filter(s=>!A[s.dataset.n]).length;document.getElementById('left').textContent=r?'Encore '+r+' à corriger':'Correction terminée';document.getElementById('out').value='Correction version ${v}\\n'+JSON.stringify(A)}
S.forEach(s=>[...s.querySelectorAll('button')].forEach((b,k)=>b.onclick=()=>{A[s.dataset.n]=L[k];localStorage.setItem(K,JSON.stringify(A));up()}));
document.getElementById('copy').onclick=()=>{const o=document.getElementById('out');o.select();navigator.clipboard?.writeText(o.value)};up()</script></html>`)
  console.log(v, judge.length, no.length)
}
