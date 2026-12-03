# Character Animation, Facial & Lip-Sync Workflow

## 1. Deterministic Frame-Based Animation
All character motion in `pro-motion` is a pure function of `useCurrentFrame()` and `useVideoConfig()`. Seeking directly to any frame produces the exact same pose.

---

## 2. Composable Character Actions
`<Character>` supports 17 built-in deterministic action presets that can be layered and blended simultaneously (e.g., `walk` + `wave` + `talk`):
- Locomotion: `idle`, `walk`, `run`, `jump`, `fall`, `turnAround`
- Gestures & Poses: `wave`, `point`, `think`, `sit`, `stand`
- Expressions & Head: `talk`, `laugh`, `cry`, `nod`, `shakeHead`, `lookAround`

```tsx
<Character
  archetype="cartoon"
  animationStyle="cartoon"
  actions={[
    { action: 'walk', startFrame: 0, endFrame: 110, speed: 1.1 },
    { action: 'wave', startFrame: 105, endFrame: 165, intensity: 1.0 },
    { action: 'talk', startFrame: 155, endFrame: 290, intensity: 0.9 },
  ]}
/>
```

---

## 3. Separating Style from Rig
Pass `animationStyle` (`'anime' | 'cartoon' | 'educational' | 'cutout' | 'motion-comic' | 'hybrid'`) independently of the character rig:
- `anime`: 2-frame quantization ("animate on 2s"), smear/speed-line threshold, snappy overshoot.
- `cartoon`: Exaggerated squash-and-stretch and anticipation/follow-through.
- `educational`: Clean readable gestures with minimal distortion.

---

## 4. Facial Expressions, Blinking & Lip-Sync
- **Auto-Blinking**: `computeDeterministicBlink(frame)` triggers natural blinks every ~110 frames without wall-clock timers.
- **Expressions**: `<FacialAnimator>` switches between `neutral`, `happy`, `sad`, `angry`, `surprised`, and `confused` plus `eyeDirection`.
- **Lip-Sync**: `<LipSyncAnimator>` evaluates timed `LipSyncCue[]` visemes (`A`, `E`, `I`, `O`, `U`, `M`, `F`, `L`, `rest`) or procedural talk syllables.
