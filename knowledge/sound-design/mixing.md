# Audio Mixing: Frequency, Loudness, Stereo & Voiceover Clarity

> "If the viewer can't clearly hear the voiceover over the music, the mix has failed."

---

## 1. Frequency Management, Dynamics & Voiceover Mixing
- **Dialogue / Voiceover Priority**: Voiceover is king (`-14` to `-16 LUFS` integrated target for web video). Carve space in music (`1–4 kHz` presence band) or duck music volume (`-6 dB` to `-12 dB`) whenever voiceover is active.
- **Frequency Separation**: Keep sub-bass (`< 80 Hz`) clean for impacts/kick; keep midrange (`300 Hz – 3 kHz`) uncluttered for dialogue; keep crisp transients (`> 5 kHz`) for UI ticks and air.
- **Dynamics & Loudness**: Target `-14 LUFS` integrated (YouTube/Web) with true peak `<= -1.0 dBTP` so nothing clips or triggers harsh platform limiting.

## 2. Stereo Positioning & Continuity
- **Panning**: Keep voiceover, bass impacts, and primary dialogue dead-center (`pan = 0`). Pan off-center UI events or passing whooshes subtly (`±0.2` to `±0.5`) to match screen position.
- **Audio Continuity**: Extend ambient beds or music tails 4–10 frames across visual cuts (J-cuts and L-cuts) to smooth transitions.
- **Implementation in pro-motion**: Use Remotion `<Audio volume={(f) => ...} />` with `interpolate()` envelopes for deterministic music ducking and fade-ins/fade-outs.

---

## References
- Katz, B. (2014). *Mastering Audio: The Art and the Science*. Focal Press.
- Remotion `<Audio>` volume callbacks: [https://www.remotion.dev/docs/using-audio](https://www.remotion.dev/docs/using-audio)
