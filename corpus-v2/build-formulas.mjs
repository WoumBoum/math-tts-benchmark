// Formulas read off the drawn pages. rank = position in page-order.json (0 = first page drawn).
import { readFileSync, writeFileSync } from 'node:fs'
const order = JSON.parse(readFileSync(new URL('page-order.json', import.meta.url)))
const R = String.raw
const take = {
  'maths-lesbre': {
    0: R`\mathcal{M}_{b,b''}(u \circ v) = \mathcal{M}_{b',b''}(v) \times \mathcal{M}_{b,b'}(u)`,
    1: R`\mathrm{Vect}\left[u\big((x_i)_{i\in I}\big)\right] = u\left[\mathrm{Vect}\big((x_i)_{i\in I}\big)\right]`,
    2: R`\det{}_b = \left(\begin{array}{ccl} E^n & \to & \mathbb{K} \\ (x_1,\ldots,x_n) & \mapsto & \displaystyle\sum_{\sigma\in\mathscr{S}_n} \varepsilon(\sigma)\prod_{i=1}^{n} e^*_{\sigma(i)}(x_i) \end{array}\right)`,
    4: R`\exists \lambda \in \mathbb{R},\ H = \{m \in E \,/\, \langle \overrightarrow{am}, \overrightarrow{n}\rangle = \lambda\}`,
    5: R`(X^k)_{k\in\mathbb{N}} \vee \left(\frac{1}{(X-\lambda)^k}\right)_{\substack{\lambda\in\mathbb{C}\\ k\in\mathbb{N}}} \text{ est une base de } \mathbb{C}[X]\oplus\mathbb{C}_{-1}(X) = \mathbb{C}(X)`,
  },
  'maths-conduche': {
    0: R`\left\{\begin{array}{l} 3x_1 + 4x_2 + 2x_3 + x_4 + -x_5 = 0 \\ 6x_1 + 8x_2 + 5x_3 + 2x_4 + -2x_5 = 0 \\ 9x_1 + 12x_2 + 10x_3 + 3x_4 + 3x_5 = 0 \end{array}\right.`,
    4: R`f_A : \left\{\begin{array}{ccc} \mathbb{R}^n & \to & \mathbb{R}^n \\ X & \mapsto & AX \end{array}\right.`,
    5: R`(S_1) \Longleftrightarrow \left\{\begin{array}{r} 3x_1 + 4x_2 + 2x_3 + x_4 + -x_5 = 0 \\ x_3 = 0 \\ 6x_5 = 0 \end{array}\right.`,
    7: R`\mathrm{rg}\,(\lambda I_n - A) < \dim \mathbb{R}^n = n \implies \dim \mathrm{Ker}\,(\lambda I_n - A) > 0`,
    9: R`S = x_0 + \mathrm{Ker}\, f = \{x_0 + x \mid x \in \mathrm{Ker}\, f\}`,
  },
  'physics-lesbre': {
    0: R`I_{\text{après analyseur}} = I_{\text{après polariseur}} \cos^2\theta`,
    1: R`\Phi = \oiint_{S\text{ fermée}} \overrightarrow{G}\cdot \mathrm{d}s\,\overrightarrow{n} = -4\pi G M_{int}`,
    2: R`C_v = \frac{\mathbb{V}(\overline{E_\Sigma})}{k_B T^2}`,
    3: R`I = \iint_S \overrightarrow{j}\cdot \mathrm{d}S\,\overrightarrow{n}`,
    4: R`\frac{\partial \rho}{\partial t} + \mathrm{div}(\overrightarrow{j}) = 0`,
  },
  'physics-thibierge': {
    0: R`W_{\overset{\frown}{AB}}(\overrightarrow{P}) = \int_{\overset{\frown}{AB}} m\overrightarrow{g}\cdot\overrightarrow{\mathrm{d}M} = m\overrightarrow{g}\cdot\int_{\overset{\frown}{AB}} \overrightarrow{\mathrm{d}M}`,
    1: R`\mathrm{div}(\overrightarrow{\mathrm{rot}}\,\overrightarrow{B}) = \mu_0\,\mathrm{div}\,\overrightarrow{j} + \varepsilon_0\mu_0\,\mathrm{div}\left(\frac{\partial \overrightarrow{E}}{\partial t}\right)`,
    2: R`\overrightarrow{E}(M) = E_r(r,\theta,z)\,\overrightarrow{e}_r + E_\theta(r,\theta,z)\,\overrightarrow{e}_\theta + E_z(r,\theta,z)\,\overrightarrow{e}_z`,
    3: R`e = R_1 i_1 + L_1\frac{\mathrm{d}i_1}{\mathrm{d}t} + M\frac{\mathrm{d}i_2}{\mathrm{d}t}`,
    4: R`J\ddot{\theta}\times\dot{\theta} + \mu B\sin\theta\times\dot{\theta} = 0`,
  },
  'paces-ruiz': {
    0: R`\forall x \in \mathcal{R} \text{ et } n \in \mathcal{R} \quad f(x) = x^n`,
    3: R`\ln\left(\frac{x}{y}\right) = \ln(x) - \ln(y)`,
    5: R`\left(\frac{x}{a}\right)^2 - \left(\frac{y}{b}\right)^2 - z = 0`,
    7: R`G = f(T, P, n_1, \ldots, n_i)`,
    9: R`F_{AB} = K\frac{|q_A||q_B|}{r^2}`,
  },
  'paces-wisniewski': {
    5: R`\Delta T = T - T_0 = \frac{R\times T_0^2}{Q_{T_0}}\times\left(x_p^{I} - x_p^{II}\right)`,
    15: R`P_s = P_s^{sat}\times x_s`,
    16: R`\lambda_m = \frac{b}{T}`,
    25: R`c^0 = (\alpha\times(\gamma-1)+1)\times c_p = i\times c_p`,
    26: R`\Phi_{conv} = h\times S\times|T_A - T_B|`,
  },
}
const why = {
  'maths-lesbre': { 3: 'no displayed formula (lists and running text only)' },
  'maths-conduche': { 1: 'graphs only', 2: 'table only', 3: 'table only', 6: 'graphs, formulas left blank', 8: 'graphs, formulas left blank' },
  'paces-ruiz': { 1: 'only y = f(x), inside a sentence', 2: 'the only line-alone formula, f(x) = ln(x), has none of the required structures; the others share a line with prose', 4: 'no formula', 6: 'no formula', 8: 'no formula' },
  'paces-wisniewski': { 4: 'numerical calculations only', 13: 'formula shares its line with prose' },
}
const formulas = [], skipped = []
for (const [source, picks] of Object.entries(take)) {
  const last = Math.max(...Object.keys(picks).map(Number))
  let n = 0
  for (let rank = 0; rank <= last; rank++) {
    const { file, page } = order[source][rank]
    if (picks[rank]) formulas.push({ id: `${source}-${++n}`, source, file, page, rank, latex: picks[rank] })
    else skipped.push({ source, file, page, rank, reason: why[source]?.[rank] ?? 'no formula displayed on its own line' })
  }
  if (n !== 5) throw new Error(source + ' ' + n)
}
writeFileSync(new URL('formulas.json', import.meta.url), JSON.stringify(formulas, null, 2) + '\n')
writeFileSync(new URL('skipped.json', import.meta.url), JSON.stringify(skipped, null, 2) + '\n')
console.log(formulas.length, 'formulas,', skipped.length, 'skipped')
