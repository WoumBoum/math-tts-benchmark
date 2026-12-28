# Open Math-TTS Benchmark (20 University STEM Formulas)

An open, reproducible 20-formula evaluation benchmark (CC-BY-4.0) for testing how AI voice readers, screen readers, and text-to-speech apps pronounce mathematical and scientific equations from PDFs.

- **French interactive page + real audio samples:** https://syllo-edu.app/ecouter-syllo
- **English guide + benchmark table:** https://syllo-edu.app/en/math-formulas-read-aloud
- **Machine-readable datasets:** [`benchmark-20-formulas.json`](./benchmark-20-formulas.json) · [`benchmark-20-formulas.csv`](./benchmark-20-formulas.csv)

## New: listening study of 30 other formulas (preliminary, December 2026)

What can listeners write down after hearing ChatGPT, Claude and Syllo read a formula in French? Out of 30 formulas drawn at random: Syllo 27, ChatGPT 1 or 2, Claude between 2 and 12 depending on how strict the scoring is. Three listeners, study run by Syllo's maker: read the limits first. Recordings, data and paper are in [`interfaces-2026-12/`](./interfaces-2026-12/).

## Why This Benchmark Exists

In a PDF, a formula is usually a set of characters without structure, so a voice reader may skip it, spell it out or lose its grouping. We found few public test sets for checking this in French. This corpus does not rank any product: it lets anyone run the test.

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
