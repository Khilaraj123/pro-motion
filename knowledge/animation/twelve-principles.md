# The 12 Classical Principles of Animation

> Original reference adapted for Remotion 2D, 3D, and character pipelines. Inspired by *The Illusion of Life: Disney Animation* (Frank Thomas & Ollie Johnston, 1981).

---

## 1. Squash and Stretch
- **Explanation**: Deforming an object or character along its axis of motion or impact while preserving total volume (if height compresses to `0.8`, width expands to `1.25`).
- **Why it matters**: Conveys mass, flexibility, and physical impact; prevents rigid, robotic motion.
- **When to use it**: Bouncing props, character jumps/landings, snappy UI card pops, elastic icon reactions.
- **When not to use it**: Rigid architectural CAD, serious documentary data charts, metallic precision hardware.
- **Practical examples**: A mascot compressing `(scaleX: 1.2, scaleY: 0.8)` on landing for 3 frames before rebounding to `(1, 1)`.
- **Implementation in Remotion**: Use `interpolate()` or `spring()` to drive `scaleX` and `scaleY = 1 / scaleX` around `transformOrigin: 'bottom center'`.
- **Common mistakes**: Failing to preserve volume (shrinking both axes), applying it to rigid stone/metal, or leaving deformation active during rest.
- **Quality-check criteria**: Volume appears constant; deformation peaks at maximum velocity or contact frame and settles cleanly to `1.0`.

## 2. Anticipation
- **Explanation**: A small preparatory movement in the opposite direction before the primary action.
- **Why it matters**: Signals intent to the viewer's eye, builds kinetic energy, and makes fast actions readable.
- **When to use it**: Before dashes, jumps, throws, heavy UI slide-outs, or dramatic camera whip-pans.
- **When not to use it**: Instantaneous reactive UI feedback (button clicks), subtle ambient drift, or surprise shock cuts.
- **Practical examples**: Pulling a card `-18px` left over 5 frames before launching `+600px` right.
- **Implementation in Remotion**: Use `Easing.back(1.5)` or a two-segment `interpolate()` sequence (`[0, 5, 20]` -> `[0, -18, 600]`).
- **Common mistakes**: Making anticipation longer or larger than the main action, or adding it to continuous loops where it breaks flow.
- **Quality-check criteria**: Viewer can predict the direction of the upcoming action 3–6 frames before it fires.

## 3. Staging
- **Explanation**: Presenting an idea so it is unmistakably clear through composition, lighting, contrast, and motion isolation.
- **Why it matters**: Directs viewer attention to one focal point at a time; prevents visual overload.
- **When to use it**: Every scene—especially dense technical explainers, character acting, and 3D product reveals.
- **When not to use it**: Never skip staging; even chaotic crowd scenes need a clear focal anchor.
- **Practical examples**: Dimming inactive nodes to `opacity: 0.35` and desaturating the background while the active node scales to `1.05`.
- **Implementation in Remotion**: Combine `Camera2D` / `CameraDirector` framing with depth-of-field, vignette, or z-index/opacity separation.
- **Common mistakes**: Animating 5 elements simultaneously at equal visual weight; placing focal action near frame edges.
- **Quality-check criteria**: Squint test passes—the primary subject is identifiable within 0.5 seconds.

## 4. Straight-Ahead Action and Pose-to-Pose
- **Explanation**: *Straight-ahead* animates frame-by-frame sequentially (fluid, unpredictable); *Pose-to-pose* defines key storytelling poses first, then fills breakdowns and in-betweens (controlled, structured).
- **Why it matters**: Pose-to-pose guarantees timing, silhouette, and narrative beats hit exact frames; straight-ahead adds organic chaos.
- **When to use it**: Pose-to-pose for character acting, UI choreography, and synced explainers; straight-ahead for particles, fire, water, and cloth.
- **When not to use it**: Straight-ahead for lip-sync or music-synced cuts; pose-to-pose for procedural turbulence.
- **Practical examples**: Defining `idle -> crouch -> apex -> land` keyframes in `CharacterAction` (pose-to-pose) while driving background dust with deterministic noise (straight-ahead).
- **Implementation in Remotion**: Keyframe `interpolate()` arrays for pose-to-pose; deterministic trigonometric/noise functions of `useCurrentFrame()` for straight-ahead.
- **Common mistakes**: Using straight-ahead for timed voiceover cues and missing the beat.
- **Quality-check criteria**: Key poses land on exact story beats; organic effects never repeat stiffly.

## 5. Follow-Through and Overlapping Action
- **Explanation**: *Follow-through* is appendages/hair/cloth continuing to move after the main body stops; *overlapping action* is different parts moving at different rates and timings.
- **Why it matters**: Eliminates "puppet-on-a-stick" stiffness and conveys weight and material flexibility.
- **When to use it**: Character limbs, hair, capes, multi-part UI cards (container -> title -> badge).
- **When not to use it**: Single monolithic blocks or ultra-minimalist Swiss cuts where simultaneous snap is the aesthetic.
- **Practical examples**: Card container settles at frame 15; headline settles at frame 18; subtitle badge settles at frame 21.
- **Implementation in Remotion**: Stagger child `spring({ frame: frame - delay })` calls by 2–6 frames or use lower `stiffness` on secondary parts.
- **Common mistakes**: All parts starting and stopping on the exact same frame; excessive wobble that distracts from reading.
- **Quality-check criteria**: Motion cascades naturally from root/torso/container outward to extremities.

## 6. Slow In and Slow Out (Ease In / Ease Out)
- **Explanation**: Objects accelerate out of rest and decelerate into rest, spending more frames near extremes and fewer in the middle.
- **Why it matters**: Models physical inertia and friction; linear motion feels mechanical and dead.
- **When to use it**: Almost all camera moves, UI transitions, and character limb swings.
- **When not to use it**: Constant-velocity conveyor belts, infinite scrolling tickers, or mechanical clock ticks.
- **Practical examples**: Camera push-in using `Easing.bezier(0.16, 1, 0.3, 1)` for a decisive, smooth settle.
- **Implementation in Remotion**: Use `presets/easings.ts` (`easeOutExpo`, `easeInOutCubic`) or `spring()` physics.
- **Common mistakes**: Using `Easing.linear` for organic or editorial moves; over-easing so long that the motion feels sluggish.
- **Quality-check criteria**: No abrupt velocity snaps at start or end frames unless an intentional impact occurs.

## 7. Arcs
- **Explanation**: Living organisms and thrown objects travel along curved trajectories rather than straight Euclidean lines.
- **Why it matters**: Straight-line point-to-point interpolation looks artificial and rigid.
- **When to use it**: Arm/leg swings, head turns, flying data packets, camera orbits, jumping characters.
- **When not to use it**: Sliding drawer rails, architectural elevator shafts, or grid-locked HUD cursors.
- **Practical examples**: A data packet flying from Client to Server along a quadratic Bezier arc rather than a flat horizontal line.
- **Implementation in Remotion**: Compute `x = lerp(...)` and `y = lerp(...) - Math.sin(t * Math.PI) * arcHeight`, or use SVG `getPointAtLength()`.
- **Common mistakes**: Flat linear X/Y interpolation on organic characters or thrown props.
- **Quality-check criteria**: Limb tips and airborne objects trace smooth parabolic or circular paths.

## 8. Secondary Action
- **Explanation**: A subtle supporting action that enriches and reinforces the main action without competing with it.
- **Why it matters**: Adds life, personality, and context to a scene.
- **When to use it**: Character blinking/breathing while talking, shadow scaling under a jumping icon, subtle dust puff on landing.
- **When not to use it**: When the primary action is already dense or the viewer must read rapid text.
- **Practical examples**: While a character waves (primary), their eyes blink and torso breathes gently (secondary).
- **Implementation in Remotion**: Layer `FacialAnimator` (blink/expression) or particle puffs in a parallel `<Sequence>` offset by 2–4 frames.
- **Common mistakes**: Secondary action overpowering the primary focal point.
- **Quality-check criteria**: Removing the secondary action leaves the story intact; keeping it makes the scene feel alive.

## 9. Timing
- **Explanation**: The number of frames allocated to an action, defining perceived weight, scale, mood, and personality.
- **Why it matters**: Timing is the primary carrier of weight and emotion—2 frames vs 20 frames changes a feather into a boulder.
- **When to use it**: Every single keyframe decision.
- **When not to use it**: Always applicable.
- **Practical examples**: Light notification badge pops in `10 frames` (0.33s at 30fps); heavy 3D server rack doors open in `36 frames` (1.2s).
- **Implementation in Remotion**: Parameterize durations in frames relative to `fps` (`Math.round(0.35 * fps)`), never hardcode arbitrary seconds without frame awareness.
- **Common mistakes**: Giving heavy and light objects identical durations; making text entrances too slow for narration pace.
- **Quality-check criteria**: Perceived weight matches visual mass; pacing feels neither rushed nor sluggish.

## 10. Exaggeration
- **Explanation**: Pushing poses, proportions, timing, or scale past literal realism to make the emotional or functional intent unmistakable.
- **Why it matters**: Realism in animation often reads as stiff or underwhelming; controlled exaggeration clarifies intent.
- **When to use it**: Cartoon/anime action, impact frames, emphasis overshoots, comedic beats.
- **When not to use it**: Photorealistic medical/engineering simulations or solemn documentary sequences.
- **Practical examples**: A `1.08x` scale overshoot on an alert badge, or an anime wind-up tilting the torso `22°` before a dash.
- **Implementation in Remotion**: Tune `spring({ damping: 10 })` for playful overshoot or amplify joint angles in `CharacterActionConfig`.
- **Common mistakes**: Exaggerating everything equally (creating visual noise) instead of reserving it for key beats.
- **Quality-check criteria**: Exaggeration serves clarity and emotion without breaking character/style rules.

## 11. Solid Drawing
- **Explanation**: Maintaining consistent volume, weight, perspective, and anatomical structure in 2D/3D space.
- **Why it matters**: Prevents flat, "cardboard" shapes and keeps characters believable from any angle.
- **When to use it**: Custom SVG characters, 2D-in-3D compositing, isometric diagrams, 3D modeling.
- **When not to use it**: Deliberately flat 2D graphic icons or abstract Swiss shapes.
- **Practical examples**: Overlapping joint caps on elbows/knees (`CharacterRig`) so limbs never detach or pinch during rotation.
- **Implementation in Remotion**: Use `runtime/character/` joint hierarchies with pivot caps and consistent stroke weights; match 2D perspective to 3D `Camera3D` FOV.
- **Common mistakes**: Mirroring asymmetrical characters carelessly ("twins"), inconsistent stroke widths, or limbs detaching at extreme angles.
- **Quality-check criteria**: Character silhouettes remain structurally sound across all poses.

## 12. Appeal
- **Explanation**: Design clarity, charisma, and visual magnetism that makes the viewer want to watch—applies to heroes, villains, and UI cards alike.
- **Why it matters**: Even technically accurate animation fails if the design is cluttered, muddy, or generic.
- **When to use it**: Always—from character silhouettes to typography pairings and color palettes.
- **When not to use it**: Never.
- **Practical examples**: Clean asymmetrical silhouette, cohesive 3-color palette, generous negative space, crisp typographic hierarchy.
- **Implementation in Remotion**: Apply `CreativeProfile` design tokens, avoid generic "vibecoded" purple gradients, and validate silhouettes at thumbnail scale.
- **Common mistakes**: Over-detailing small elements, low contrast, cluttered frames.
- **Quality-check criteria**: A still frame looks like a deliberate poster or illustration.

---

## References
- Thomas, F., & Johnston, O. (1981). *The Illusion of Life: Disney Animation*. Hyperion.
- Williams, R. (2001). *The Animator's Survival Kit*. Faber & Faber.
- Remotion Documentation: [Spring & Interpolate](https://www.remotion.dev/docs/animating-properties)
