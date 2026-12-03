# Mouth Shapes & Lip Synchronization

> "Lip-sync is about hitting the key vowel and consonant shapes 1–2 frames *before* or *on* the sound, not animating every single letter."

---

## 1. Viseme Mapping & Syllable Rhythm
- **Explanation**: Grouping speech phonemes into standard visual mouth shapes (**visemes**): `closed` (M/B/P), `narrow` (E/I), `open` (A/AH), `wide` (AE/EH), `round` (O/OO), `fv` (F/V), `lth` (L/TH).
- **Why it matters**: Animating every alphabet letter creates frantic "chattering"; hitting key stressed syllables reads clearly and naturally.
- **Practical use cases**: Narrated mascots, character dialogue, `CartoonParkDemo`.
- **Examples**: Word `"Hello!"` -> `closed/neutral` -> `wide` (He-) -> `lth` (-ll-) -> `round` (-o!).
- **Common mistakes**: Mouth snapping directly from `open` to `closed` in 1 frame without holding `M/B/P` closures for at least 2 frames; syncing mouth 3 frames *late* (feels dubbed).
- **Quality criteria**: `M/B/P` closures visibly touch; vowels hold slightly; mouth aligns within ±1 frame of audio waveform peaks.
- **Implementation in pro-motion**: Pass `LipSyncCue[]` timelines to `LipSyncAnimator` (`runtime/character/facial.ts`).

---

## References
- Blair, P. (1994). *Cartoon Animation* (Dialogue / Preston Blair mouth chart).
- Pro-Motion `runtime/character/facial.ts`
