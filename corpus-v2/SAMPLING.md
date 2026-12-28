# How the formulas are drawn (written before the draw)

The first corpus was chosen by Syllo's own team. This one is drawn at random from course documents written by other people, for their own students, with no link to Syllo.

| Group | Source A | Source B |
|---|---|---|
| Prépa maths | Dorian Lesbre, notes de cours MPSI | Denis Conduché, cours de PC (five course PDFs) |
| Prépa physics | Dorian Lesbre, notes de cours MP* | Étienne Thibierge, polycopiés (mechanics, thermodynamics, induction, electromagnetism) |
| PACES | Thierry Ruiz, UE3A 2019-2020, Montpellier | Christelle Wisniewski, UE3A 2019-2020, Montpellier |

Five formulas per source, 30 in all.

1. Every page of every document of a source gets the key SHA-256(`source:SHA-256 of the PDF:page`). Pages are visited in increasing order of key. Nobody picks the order.
2. On each visited page, take the **first** formula from the top that is displayed on its own line, contains a relation (=, <, ≤, ≈, →…), is mostly symbols rather than a numerical calculation, and contains at least one fraction, root, sum, product, integral, limit, derivative, vector, index or exponent.
3. If the page has none, or the formula is already in the corpus, move to the next page. Every skipped page is logged with its reason.
4. The formula is copied as printed, including the author's notation. No formula is dropped because a product reads it badly.

Only the formulas are republished, with their source and page. The PDFs are not redistributed.

## Reading decisions made while looking at the pages

The rule left four points open. They were settled after seeing the pages and before any app was recorded, and applied to every source:

- "On its own line" means no prose on that line. Bulleted lists, tables and formulas introduced by a label on the same line do not count.
- When a line holds several formulas separated by a word or a wide space, each one is judged separately and the first eligible one is taken.
- When a calculation runs over several aligned lines, only its first line is taken. A system held by one brace is one formula.
- Obvious printing slips are not corrected in the mathematics. One subscript word is respelled ("femée" → "fermée").

`formulas.json` holds the 30 formulas, `skipped.json` every page passed over and why. The transcription was made by an AI model (Claude) from page images; a person should check it against the PDFs before publication.
