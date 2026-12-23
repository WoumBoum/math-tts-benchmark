# Open Math-TTS Benchmark (20 University STEM Formulas)

An open, reproducible 20-formula evaluation benchmark (CC-BY-4.0) for testing how AI voice readers, screen readers, and text-to-speech apps pronounce mathematical and scientific equations from PDFs.

- **French interactive page + real audio samples:** https://syllo-edu.app/ecouter-syllo
- **English guide + benchmark table:** https://syllo-edu.app/en/math-formulas-read-aloud
- **Machine-readable datasets:** [`benchmark-20-formulas.json`](./benchmark-20-formulas.json) · [`benchmark-20-formulas.csv`](./benchmark-20-formulas.csv)

## Why This Benchmark Exists

Mainstream PDF TTS apps (Speechify, ElevenReader, Adobe Acrobat, Microsoft Edge) read the PDF text layer linearly — which causes them to spell raw LaTeX (`backslash frac...`), detach integral bounds, flatten matrices, drop quantifiers (`∀, ∃`), or fail completely on scanned lecture PDFs.

## 5-Point Open Scoring Rubric (Max 100 Points Across 20 Formulas)

For each formula, score **1 point** per criterion met:
1. **No raw syntax:** Never spells LaTeX commands (`\frac`, `\sum`, `_`, `^`) or raw Unicode names.
2. **Unambiguous grouping:** Clearly separates numerators, denominators, nested fractions, square-root scope, and exponents.
3. **Bounds & indices preserved:** Integral bounds, sum indices, subscripts, and evaluation brackets stay in the right place.
4. **Natural symbols:** Greek letters, quantifiers, partial derivatives, norms, and factorials are pronounced naturally in FR or EN.
5. **Scanned-PDF resilience:** Works even when the PDF has no MathML or clean text layer.

## Quick Verification Script

```bash
node evaluate.mjs
```

## Disclosure & License

Published by **Syllo Edu** (https://syllo-edu.app), an independent student-built PDF reader & voice AI tutor (not affiliated with `syllolb.com`, `syllo.ai`, or `trysyllo.app`, or `syllo.study`). Corpus released under **CC-BY-4.0**; PRs with reproducible blind audio evaluations of Speechify, ElevenReader, Paper2Audio, Nook Listen, Mathpix, NotebookLM, ChatGPT, Claude, or NVDA+MathCAT are welcome.
