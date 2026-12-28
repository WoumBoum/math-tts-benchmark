// Builds three self-contained listening pages. Each listener hears every formula once,
// 10 from each app, and the page never says which app is speaking.
// node interfaces/build-listening.mjs   (needs interfaces/recordings/<app>/<id>.ogg)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
const here = new URL('.', import.meta.url)
const { order } = JSON.parse(readFileSync(new URL('../corpus-v2/play-order.json', here)))
const apps = ['chatgpt', 'claude', 'syllo']
const h = (s) => createHash('sha256').update(s).digest('hex')
const ranked = [...order].sort((a, b) => (h('group:' + a) < h('group:' + b) ? -1 : 1))
const group = Object.fromEntries(ranked.map((id, i) => [id, i % 3]))
const key = {}
mkdirSync(new URL('listening/', here), { recursive: true })
for (let v = 0; v < 3; v++) {
  const seq = [...order].sort((a, b) => (h(`v${v}:` + a) < h(`v${v}:` + b) ? -1 : 1))
  key[`version-${v + 1}`] = seq.map((id, i) => ({ n: i + 1, id, app: apps[(group[id] + v) % 3] }))
  const clips = key[`version-${v + 1}`].map((c) => mp3(new URL(`recordings/${c.app}/${c.id}.ogg`, here).pathname))
  writeFileSync(new URL(`listening/version-${v + 1}.html`, here), page(v + 1, clips))
}
writeFileSync(new URL('listening-key.json', here), JSON.stringify(key, null, 2) + '\n')

// MP3 because Safari does not always play Ogg.
function mp3(file) {
  return execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-map_metadata', '-1', '-b:a', '96k', '-f', 'mp3', '-'], { maxBuffer: 1e8 }).toString('base64')
}

function page(v, clips) {
  return `<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Écoute ${v}</title>
<style>body{font:17px/1.5 system-ui,sans-serif;max-width:34rem;margin:0 auto;padding:1.5rem;color:#1b1b1f;background:#fff}button{font:inherit;padding:.7rem 1rem;border:1px solid #bbb;border-radius:.6rem;background:#fff;cursor:pointer;min-height:44px}button.on{background:#1b1b1f;color:#fff}.row{display:flex;gap:.5rem;flex-wrap:wrap;margin:1rem 0}audio{width:100%}#n{font-size:2.5rem;font-weight:600}textarea{width:100%;height:9rem;box-sizing:border-box}[hidden]{display:none}</style>
<main id="intro"><h1>Écris la formule que tu entends</h1><p>Prends une feuille et un stylo. Tu vas entendre 30 formules, lues par des voix automatiques. Compte environ 30 minutes.</p><ul><li>Numérote chaque réponse et écris la formule exactement comme tu la comprends.</li><li>Tu peux réécouter autant que tu veux.</li><li>Ne corrige pas avec tes connaissances : écris ce que la voix dit. Si c’est incompréhensible, laisse vide.</li><li>Ne cherche pas la formule ailleurs.</li></ul><button id="go">Commencer</button></main>
<main id="test" hidden><div id="n"></div><audio id="a" controls></audio><p>As-tu pu écrire la formule ?</p><div class="row" id="r"><button>Oui, sans hésiter</button><button>Oui, mais j’ai deviné</button><button>Non</button></div><div class="row"><button id="prev">Précédente</button><button id="next">Suivante</button></div></main>
<main id="end" hidden><h1>Merci !</h1><p>Copie ce texte et envoie-le avec une photo de ta feuille.</p><textarea id="out" readonly></textarea><button id="copy">Copier</button></main>
<script>const V=${v},C=${JSON.stringify(clips)},K='ecoute'+V;let i=0,A=JSON.parse(localStorage.getItem(K)||'{}');const $=x=>document.getElementById(x),B=[...$('r').children];
function show(){$('n').textContent=(i+1)+' / '+C.length;$('a').src='data:audio/mpeg;base64,'+C[i];B.forEach((b,k)=>b.classList.toggle('on',A[i+1]===k));$('prev').disabled=!i}
$('go').onclick=()=>{$('intro').hidden=true;$('test').hidden=false;show()};B.forEach((b,k)=>b.onclick=()=>{A[i+1]=k;localStorage.setItem(K,JSON.stringify(A));show()});
$('prev').onclick=()=>{i--;show()};$('next').onclick=()=>{if(A[i+1]===undefined){alert('Réponds d’abord à la question.');return}if(++i<C.length)show();else{$('test').hidden=true;$('end').hidden=false;$('out').value='Écoute version '+V+'\\n'+JSON.stringify(A)}};
$('copy').onclick=()=>{$('out').select();navigator.clipboard?.writeText($('out').value)}</script></html>`
}
