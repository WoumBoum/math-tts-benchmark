# Can you write it down? 30 formulas read aloud by ChatGPT, Claude and Syllo

**Preliminary results, version 1, 28 December 2026.** By Syllo Edu, which makes Syllo, one of the three products tested.

We drew 30 formulas at random from French course documents written by people unconnected with us, displayed each one in ChatGPT, Claude and Syllo (interfaces in French), and recorded what each product read aloud by default. Three students then tried to write each formula down from the sound alone, without being told which product was speaking.

| Formulas recovered, out of 30 | ChatGPT | Claude | Syllo |
|---|---|---|---|
| Score given by the listeners | 1 | 2 | 29 |
| Without two faulty Syllo readings | 1 | 2 | **27** |
| Adding readings whose transcript looks clear | 1 | 7 | 27 |
| Adding borderline ones too | 2 | 12 | 27 |

Please do not quote "2 out of 30" for Claude alone: our later check suggests the listeners were hard on it.

**Main limits.** Three listeners, one per recording, all classmates of Syllo's founder. Their answer sheets were not kept, so the scoring rests on what they remembered. One day, one language, one voice per product. ChatGPT and Claude were on free plans, Syllo on a paid one. No other tool was tested. A second listening with new listeners and photographed sheets is planned; its result will be published whatever it shows.

## Files

- [`paper/formulas-read-aloud.pdf`](paper/formulas-read-aloud.pdf): the paper, with every departure from the protocol. French and English pages with all recordings: [French](https://syllo-edu.app/etude-formules-a-voix-haute), [English](https://syllo-edu.app/en/formulas-read-aloud-study).
- [`PROTOCOL.md`](PROTOCOL.md): written before any of the 30 formulas was played.
- `recordings/`: the 90 recordings, and the first attempts that were repeated. [`RECORDING-LOG.md`](RECORDING-LOG.md) lists every incident.
- `listening/`: the three pages the listeners used. `listening-key.json` says which product speaks where. **If you plan to take part in the second listening, do not open these files.**
- `responses/`: answers, corrections and our transcript audit. The three listeners agreed to publication without their names.
- `transcripts.json`: automatic transcripts, unreliable on formulas.
- `score.mjs`: run `node score.mjs` to recompute every score.
- [`../corpus-v2/`](../corpus-v2/): the 30 formulas, their sources and how they were drawn. The course PDFs are not redistributed.

Our own data and text are under CC-BY-4.0. The formulas come from the course documents credited in `corpus-v2/sources.json`. Product names belong to their owners; we are not affiliated with OpenAI or Anthropic.
