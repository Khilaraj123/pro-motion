# Anime-Inspired Animation Techniques

> **Creative Ethics Note**: Distinguish between *universal animation techniques* (limited animation, timing variation, speed lines, impact frames) and the *distinctive visual identities of individual studios or creators*. Use these techniques as general craft inspiration—never copy protected characters or reproduce a studio's exact visual identity.

---

## 1. Timing Variation & Limited Animation ("Animate on 2s / 3s")
- **Explanation**: Holding poses on 2s (15fps feel) or 3s (10fps feel) during dialogue/calm beats, then snapping to 1s (30fps) during rapid action bursts, creating stark rhythm contrast.
- **Why it matters**: Holding strong key poses lets the eye absorb dramatic framing and saves motion budget for explosive impacts.
- **Practical use cases**: Dramatic character turns, anime-inspired action beats, stylized explainers (`AnimeActionDemo`).
- **Examples**: Quantizing frame evaluation: `const steppedFrame = Math.floor(frame / 2) * 2;` for 2s, switching to `frame` during a dash.
- **Common mistakes**: Applying uniform 2s to smooth camera pans (causes judder! Keep camera moves on 1s while characters step on 2s).
- **Quality criteria**: Camera moves stay silky on 1s while character poses snap crisply on 2s/3s.
- **Implementation in pro-motion**: Set `style="anime"` and `stepFrames={2}` in `CharacterAnimator` (`runtime/character/`).

## 2. Dynamic Key Poses, Dramatic Composition & Exaggerated Perspective
- **Explanation**: Using low/high camera angles, off-center framing, foreshortening, and strong C/S-curve lines of action to amplify emotion and scale.
- **Why it matters**: Turns ordinary dialogue or movement into cinematic visual storytelling.
- **Practical use cases**: Hero reveals, emotional realizations, action wind-ups.
- **Examples**: Low-angle `Camera2D` tilt with foreshortened foreground hand reaching toward the lens.
- **Common mistakes**: Flat eye-level symmetrical framing for dramatic moments.
- **Quality criteria**: Each key pose reads like an intentional illustration panel.
- **Implementation in pro-motion**: Pair `CameraDirector` presets (`low-angle`, `push-in`) with `CharacterAction` key poses.

## 3. Speed Lines, Motion Streaks, Impact Frames & Atmospheric Effects
- **Explanation**:
  - **Speed lines / Motion streaks**: Radial or directional lines reinforcing velocity and focal point.
  - **Impact frames**: 1–2 frames of stark high-contrast black/white or silhouette inversion at the exact frame of collision/release.
  - **Atmospheric effects**: Drifting sakura/dust motes, light shafts, wind-blown hair/cloth, and background parallax blur.
- **Why it matters**: Conveys immense force, speed, and emotional atmosphere without needing photorealistic 3D simulation.
- **Practical use cases**: High-speed dashes, dramatic reveals, emotional monologues.
- **Examples**: Triggering a 2-frame high-contrast flash + radial speed lines on frame 42 of an action beat (`AnimeActionDemo`).
- **Common mistakes**: Leaving speed lines on static scenes or holding impact frames longer than 2 frames.
- **Quality criteria**: Effects peak for 1–3 frames on the exact action beat and reinforce focal direction.
- **Implementation in pro-motion**: Layer deterministic SVG speed-line overlays and atmospheric particles in `<Sequence>` blocks synced to `CharacterAnimator` cues.

---

## References
- *Sakuga* & Limited Animation craft references (public educational resources on Japanese animation timing, *tame/tsume* anticipation & release).
- Pro-Motion `AnimeActionDemo` composition in `src/Root.tsx`
