# Character Rigging, Joint Hierarchies & Inverse Kinematics

> "A good rig makes good poses effortless and bad poses impossible."

---

## 1. Cutout Rig Hierarchy & Pivot Placement
- **Explanation**: Nesting body parts in parent-child groups (`root/hips -> torso -> neck -> head`, `torso -> upperArm -> lowerArm -> hand`, `hips -> thigh -> shin -> foot`) with rotation pivots placed at exact anatomical joint centers.
- **Why it matters**: Misplaced pivots cause limbs to detach or swing wildly when rotated.
- **Practical use cases**: Importing custom SVG characters via `SVGCharacterImporter` or building procedural characters.
- **Examples**: Overlapping circular "joint caps" at elbows and knees so bending `120°` never reveals a seam gap.
- **Common mistakes**: Placing `<g>` transform origin at `(0,0)` instead of the joint pivot; forgetting joint overlap caps.
- **Quality criteria**: Rotating any limb through its full range of motion preserves clean silhouette continuity.
- **Implementation in pro-motion**: Follow `workflows/character-rigging.md` and validate with `RigEditorPreview` and `node scripts/import-svg-character.js`.

## 2. Inverse Kinematics (IK) & Joint Constraints
- **Explanation**: Computing shoulder/elbow or hip/knee angles automatically from a desired hand/foot target position (`solveTwoBoneIK`), clamped within anatomical `JointConstraints`.
- **Why it matters**: Keeps feet planted on the ground during squats/walks and lets hands reach exact prop coordinates.
- **Practical use cases**: Grounded foot placement, picking up `AnimatedProp` items, pointing at exact screen coordinates.
- **Examples**: Locking foot IK targets to `y = groundY` while the hip rig bobs up and down.
- **Common mistakes**: Hyper-extending knees/elbows backwards (wrong pole vector sign) or reaching past `L1 + L2` causing sudden snap.
- **Quality criteria**: Limbs bend in anatomically valid directions and clamp smoothly at max reach.
- **Implementation in pro-motion**: Use `IKController` (`runtime/character/ik.ts`) and `JointConstraints` in `runtime/character/types.ts`.

---

## References
- Pro-Motion `runtime/character/ik.ts`, `runtime/character/svgImporter.tsx`
- Pro-Motion `workflows/character-rigging.md`
