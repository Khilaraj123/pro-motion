# Workflow: Sound Design & Audio Synchronization

> "Audio anchors timing, communicates physical weight, and guides emotional pacing."

---

## 1. Define Sound Identity (Pre-Production)
Match audio timbre to your `CreativeProfile.soundIdentity`:
- **Technical / HUD**: Crisp micro-clicks, soft filtered whooshes, clean harmonic pings.
- **Cartoon / Character**: Tactile foley footsteps, playful pops, clear VO dialogue.
- **Anime / Action**: Layered sub + mid + air impacts, sharp whooshes, intentional silence before strikes.
- **3D Product / Space**: Deep mechanical latches, sub-bass drones, subtle telemetry ticks.

---

## 2. Synchronizing Sound to Animation
1. Calculate beat frames if music-driven: `framesPerBeat = (60 / bpm) * fps`.
2. Align SFX transients within **±1–2 frames** of visual impact/contact (`from={impactFrame - 1}` for sounds with a short attack).
3. Sync `LipSyncAnimator` visemes to voiceover syllable timestamps.

---

## 3. Layering, Ducking & Mixing in Remotion
- **Voiceover Priority**: Keep VO centered at `-14` to `-16 LUFS`. Duck background music by `-6` to `-12 dB` during speech using `<Audio volume={(f) => ...} />`.
- **Avoid SFX Spam**: Reserve whooshes and impacts for primary focal movements and scene transitions; leave secondary staggers silent.
- **Silence & Contrast**: Drop music/ambience briefly (`0.3–1.0s`) before key reveals or impacts.
- **Continuity**: Crossfade ambient beds (`6–12 frames`) across scene cuts (J/L-cuts).

---

## References
- `knowledge/sound-design/fundamentals.md`
- `knowledge/sound-design/audio-layering.md`
- `knowledge/sound-design/mixing.md`
- `knowledge/sound-design/synchronization.md`
