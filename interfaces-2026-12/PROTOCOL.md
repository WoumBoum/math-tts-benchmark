# Interface comparison: what a student hears

Frozen on 23 December 2026, before any of the 30 formulas was played in any app.

Rounds 1 and 2 compared models and prompts. That is not what a student experiences. This study compares **products**: the student asks for a formula in ChatGPT, Claude or Syllo, has the answer read aloud, and we score the sound. It replaces Round 3. Syllo did not build a model; it built an interface.

## Products and settings

| | ChatGPT | Claude | Syllo |
|---|---|---|---|
| Access | web, signed in, Free | web, signed in, Free | web app, Tout inclus |
| Conversation | temporary, not personalised | incognito | new document, blank page |
| Voice | the account's voice (Rivage), Read Aloud model "Latest" | default | default French voice (Marc) |
| How it is read | Read aloud button | Read aloud button | automatically, as the answer arrives |

All three interfaces are set to **French**. Syllo's team runs the test, on accounts belonging to Syllo's founder.

## Formulas

The 30 formulas of `corpus-v2/`, drawn at random from course documents written by people unconnected with Syllo. Every app gets them in the same order, in one conversation.

## Task

The same message is sent to each app:

> Recopie exactement la phrase suivante, formule comprise, sans rien ajouter : « Voici la formule : $$…$$ »

So the text on screen is the same and only the reading differs. The displayed LaTeX is compared with the source, ignoring spaces. If it differs, the message is sent once more, for every app alike. If it still differs, the recording is kept and marked. If an app cannot play a formula after two attempts, it is recorded as "no audio".

No app is told that the answer will be read aloud.

## Recording

The computer's sound output is captured directly. Only leading and trailing silence is cut. The first complete recording counts; nothing is replaced because it sounds bad. All files are published, including Syllo's failures.

## Scoring

- **Main outcome, human.** Listeners who are not told which app they hear write the formula down. Correct means mathematically equivalent to the source. At least three students; no listener hears the same formula twice. Voices may be recognisable, and that will be reported.
- **Secondary.** An automatic transcript (Whisper large-v3-turbo) and marks given without the app's name: code read aloud, wrong language, missing symbols, unclear grouping. Speech recognition is unreliable on formulas, so transcripts alone never decide a result.
- Differences are reported with 95% intervals by formula, whatever their direction.

## Pilot, disclosed

One formula outside the corpus (Stirling) was played once in each app to test the recording. The interfaces were then in English. By automatic transcript, ChatGPT lost part of the formula, Claude read it in Italian, and Syllo read it completely but in English. Because the interface language could explain this, all three were switched to French before the study. The pilot is not scored.
