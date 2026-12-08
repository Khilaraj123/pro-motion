# Workflow: Creative Direction, Principle Application & Production Profiles

> "Direct the scene before coding the frame. Every movement, cut, camera angle, and sound must have a narrative reason."

---

## 1. Context-Aware Knowledge Retrieval (Do Not Load Everything)
Before planning a video or scene, retrieve **only** the relevant disciplines:
```bash
node scripts/query-knowledge.js --query "<scene description>"
# or filter by discipline:
node scripts/query-knowledge.js --disciplines character-animation,cinematography,sound-design
```
Programmatically, use `queryKnowledge()` from `runtime/creative/knowledgeIndex.ts`.

---

## 2. Select Quality & Production Profile
Choose `fast`, `standard`, or `premium` via `resolveProductionProfile(level, constraints)`:
- **Fast**: Simpler templates, basic 2D pan/zoom, optional audio bed, 1 QA pass (`0.5x` preview).
- **Standard**: Thoughtful animation principles, motivated `CameraDirector` shots, synced SFX + ducked music, 2 QA passes.
- **Premium**: Full creative direction, character acting/breakdowns, multi-axis 2D/3D rigs, layered foley/SFX, 3 QA passes, and separate production docs:
  - `creative-brief.md`, `visual-direction.md`, `storyboard.md`, `shot-list.md`, `asset-list.md`, `animation-plan.md`, `camera-plan.md`, `sound-design-plan.md`, `production-checklist.md`.

---

## 3. Establish or Reuse a Creative Profile
Select a built-in profile (`technical-explainer`, `swiss-editorial`, `anime-action`, `cartoon-character`, `cinematic-3d-product`, `space-science`) or create a custom one:
```bash
node scripts/creative-profile.js list
node scripts/creative-profile.js create my-brand --base technical-explainer --name "My Brand"
```
Maintain strict consistency across the entire video unless a deliberate artistic shift is requested.

---

## 4. Per-Scene Principle Application Engine
For every scene, answer the 10-question `SceneCreativeBrief` (`runtime/creative/principleEngine.ts`):
1. What is the viewer supposed to understand?
2. What should the viewer feel?
3. What is the primary visual focus?
4. What should move?
5. Why should it move?
6. What animation principles are relevant? (Use `recommendPrinciples(context)`—never apply all 12 mechanically.)
7. What camera framing best communicates the idea? (Use `selectShotForIntent(intent)` in `runtime/creative/cinematography.ts`.)
8. What sound reinforces the action?
9. What should remain still?
10. How should the scene connect to the next scene?

---

## 5. The 13-Step Production Pipeline
1. Interpret creative brief -> 2. Identify audience & core takeaway -> 3. Develop concept & `CreativeProfile` -> 4. Storyboard -> 5. Shot list & scene structure -> 6. Plan characters/props/3D assets (use [`universal-svg-skill`](../universal-svg-skill/SKILL.md) via `workflows/svg-asset-creation.md` for custom SVG assets, and `/sculta` via `workflows/sculta-3d-modeling.md` for custom 3D or 2.5D `.glb` models) -> 7. Animation & camera direction -> 8. Sound design & music direction -> 9. Implement Remotion compositions -> 10. Render previews -> 11. Inspect rendered frames & playback -> 12. Structured Critique & refine -> 13. Final render.
