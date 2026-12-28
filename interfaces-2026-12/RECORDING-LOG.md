# Recording log, 23 December 2026

90 readings: 30 formulas, 3 apps, French interfaces. Cut from continuous captures of the computer output, compressed to Opus 64 kbit/s.

| | ChatGPT | Claude | Syllo |
|---|---|---|---|
| Readings obtained | 30 | 30 | 30 |
| Formula shown correctly at the first request | 30 | 29 | 28 |

Everything that did not go to plan:

- **Syllo refused twice.** For `physics-lesbre-4` and `maths-conduche-5` it first answered that the sentence was not in the open document (a blank page). The message was sent again, as the protocol allows for every app, and it then read the formula. Both refusals are in `recordings/first-attempts/`.
- **`physics-lesbre-4`, Syllo.** The recording script took the end of the interrupted refusal for the second answer. The second answer was recovered from the continuous capture. It says the sentence twice, possibly because the script closed the answer while it was playing; only the first reading is used, and the uncut file is in `recordings/first-attempts/`. On screen the final vector was set as a separate formula; nothing was missing.
- **`maths-lesbre-3`, Claude.** The formula appeared as raw LaTeX code, twice. The reading is kept and marked.
- **`physics-thibierge-5`, ChatGPT.** The operator stopped the recorder too early. The same answer was played again and recorded whole.
- ChatGPT and Claude had to be restarted once because of script errors, before any formula had been played. In Claude the first formula had already been answered, but not played.
- Syllo opens a new discussion for each question. ChatGPT and Claude got the 30 requests in one conversation.
- Whisper returned only "Voici la formule" for three readings (ChatGPT `maths-lesbre-3` and `maths-conduche-2`, Claude `physics-thibierge-3`) although the voice goes on. Another reason not to score from transcripts.

Results came later: see `results.json` and the paper.
