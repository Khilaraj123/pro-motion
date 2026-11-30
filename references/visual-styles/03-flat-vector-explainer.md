# 03. Flat Vector Explainer Style

## Visual Characteristics
- **Crisp Geometry**: Clean 2D SVG shapes, rounded corners, flat solid colors without noisy gradients.
- **Iconic Metaphor**: Abstract concepts turned into identifiable vector props (envelopes for packets, shields for firewalls, gears for workers).
- **Clear Flow Paths**: Curved SVG connector paths with animated stroke dashes indicating data direction.
- **Friendly Professionalism**: Approachable without looking childish.

## Suitable Use Cases
- Developer documentation explainers, API workflow overviews, customer onboarding, educational tech videos.

## Color Palettes
- **Modern SaaS Vector**:
  - Background: Soft Slate `#0F172A`
  - Cards / Containers: Dark Navy `#1E293B` with border `#334155`
  - Accents: Tailwind Sky `#38BDF8`, Indigo `#6366F1`, Emerald `#10B981`
- **Clean Light Explainer**:
  - Background: Cloud `#F8FAFC`, Surface `#FFFFFF`, Stroke `#E2E8F0`, Blue `#2563EB`, Coral `#F97316`

## Typography Recommendations
- Primary: `Plus Jakarta Sans`, `Inter`, `Outfit`
- Monospace: `Fira Code` for parameter tags

## Animation Characteristics
- **Motion Tone**: Bouncy, organic, smooth, sequential.
- **Entrances**: Pop-in scale with overshoot (scale 0 -> 1.08 -> 1.0), SVG path tracing (`strokeDashoffset`).
- **Spring Preset**: `mass: 0.8, stiffness: 160, damping: 12`.

## Transition Techniques
- Morphing shape transitions (e.g. circle expands to become the background of the next scene).
- Sliding conveyor belt: entire layout moves horizontally off-screen as next concept arrives.

## Composition Rules
- Clear left-to-right or top-to-bottom reading gravity.
- Maintain balanced margins around diagram containers.
