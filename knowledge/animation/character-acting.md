# Character Acting, Pose Readability & Dynamic Posing

> "If the silhouette isn't readable, the pose isn't working."

---

## 1. Silhouette Readability
- **Explanation**: Filling a character or prop solid black against a white background and verifying that the pose, limbs, and intent remain instantly recognizable.
- **Why it matters**: Overlapping limbs inside the torso silhouette create confusing blobs.
- **When to use it**: Every key pose in character animation, mascot reveals, and 3D character staging.
- **When not to use it**: Extreme close-ups where only facial features are in frame.
- **Practical examples**: Separating the waving arm clear of the torso outline rather than holding it across the chest.
- **Implementation in Remotion**: Adjust shoulder/elbow angles in `CharacterPose` so limbs break the torso contour; inspect rendered PNGs at small scale.
- **Common mistakes**: Arms resting over the torso, symmetrical "T-pose" or "A-pose" stiffness.
- **Quality-check criteria**: Action and emotion are clear from silhouette alone.

## 2. Line of Action & Dynamic Posing
- **Explanation**: An imaginary curved spine line running from head through torso to trailing foot that unifies a pose with energy and direction.
- **Why it matters**: Breaks vertical/horizontal rigidity and gives poses thrust, weight, and asymmetry.
- **When to use it**: Action poses, jumps, leans, pointing, expressive reactions.
- **When not to use it**: Rigid military attention or static UI icons.
- **Practical examples**: A C-curve lean back during anticipation followed by an opposing S-curve thrust forward on impact.
- **Implementation in Remotion**: Coordinate `torso.rotation`, `head.rotation`, and `hip` offset together in `CharacterActionConfig` rather than rotating only one bone.
- **Common mistakes**: Keeping the torso bolt-upright while arms and legs flail.
- **Quality-check criteria**: Clear C-curve or S-curve flows through the body; shoulders and hips tilt in opposition (contrapposto).

## 3. Character Acting & Eye Lead
- **Explanation**: Conveying internal thought and emotion through timing, subtle head leads, blinks, and micro-gestures before body motion.
- **Why it matters**: Characters feel sentient rather than mechanical rigs.
- **When to use it**: Dialogue scenes, explainer hosts, reaction shots.
- **When not to use it**: Purely abstract motion graphics.
- **Practical examples**: Eyes dart toward a UI card 4 frames before the head turns and the hand points.
- **Implementation in Remotion**: Offset `FacialAnimator` expression/eye cues 3–6 frames ahead of `CharacterAnimator` body action cues.
- **Common mistakes**: Deadpan staring eyes; body moving before the character notices the target.
- **Quality-check criteria**: Audience can read what the character is thinking or feeling without audio.

---

## References
- Bancroft, T. (2012). *Character Mentor*. Focal Press.
- Williams, R. (2001). *The Animator's Survival Kit*.
