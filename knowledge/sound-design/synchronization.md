# Audio-Visual Synchronization & Music Sync

> "The eye forgives an audio cue that is 1 frame early far more than one that is 3 frames late."

---

## 1. Frame-Accurate Sound Synchronization
- **Explanation**: Aligning transient peaks of impacts, UI clicks, and lip-sync closures within **±1–2 frames** of the visual contact or apex frame.
- **Why it matters**: Tight sync creates the illusion of physical cause-and-effect ("synchresis").
- **Practical use cases**: Syncing impact SFX to `squash-and-stretch` contact frames, whooshes to `SlideIn` peak velocity, and `LipSyncAnimator` visemes to narration timestamps.
- **Examples**: If a card lands at frame `45`, place the impact `<Sequence from={44}>` (1 frame lead for transient build) rather than frame `48`.
- **Common mistakes**: Starting an audio file with 150ms of leading silence at the exact impact frame (makes the sound feel 4–5 frames late!).

## 2. Music Synchronization & Beat-Aligned Editing
- **Explanation**: Calculating frame intervals from music BPM (`framesPerBeat = (60 / bpm) * fps`) so major scene cuts, camera pushes, and hero reveals land on downbeats.
- **Examples**: At `120 BPM` and `30 fps`, `framesPerBeat = 15` (4-beat bar = `60 frames` = 2.0s).
- **Implementation in pro-motion**: Define `bpm` and beat markers in the Sound Design Plan (`workflows/sound-design.md`) and align `<Sequence from={...}>` start frames to beat multiples.

---

## References
- Chion, M. (1994). *Audio-Vision: Sound on Screen*. Columbia University Press.
- Pro-Motion `workflows/sound-design.md`
