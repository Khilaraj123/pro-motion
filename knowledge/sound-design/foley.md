# Foley, Ambience, Environmental & UI Sounds

> "Foley anchors visuals in physical reality; ambience anchors them in space."

---

## 1. Foley & Environmental Ambience
- **Foley**: Subtle physical sounds synced to character/object actions—footsteps on pavement vs. grass, cloth rustle, prop pickup, mechanical latch.
- **Ambience**: Continuous low-level room tone, wind, distant city hum, or datacenter fan bed (`-28 dB` to `-36 dB`) that glues cuts together so scenes don't feel sterile.
- **Why it matters**: Eliminates the "dead vacuum" between dialogue lines or transitions.
- **Practical use cases**: `CartoonParkDemo` (park breeze + footsteps), `TechnicalInfrastructure` (subtle server hum).
- **Common mistakes**: Ambience mixed too loud (competing with voiceover); abruptly cutting ambience at scene boundaries without a 6–12 frame crossfade.

## 2. UI & Interaction Sounds
- **Explanation**: Clean micro-clicks, soft ticks, subtle pops, and confirmation chimes for software demos, counters, and node activations.
- **Why it matters**: Makes digital interfaces feel responsive and tactile.
- **Common mistakes**: Placing a loud click on every single frame of a fast `Counter` tick-up (creates harsh buzzing—trigger every 3–5 frames or use a soft rising sweep instead).
- **Implementation in pro-motion**: Store/reference SFX in `assets/sound-effects/` and trigger via Remotion `<Audio>` inside `<Sequence from={...}>`.

---

## References
- Ament, V. T. (2014). *The Foley Grail*. Focal Press.
- Pro-Motion `assets/sound-effects/`
