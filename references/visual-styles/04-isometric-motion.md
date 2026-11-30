# 04. Isometric Motion Graphics Style

## Visual Characteristics
- **True 30-Degree Axonometric Projection**: Simulates 3D space with zero perspective distortion (`rotateX(60deg) rotateZ(-45deg)` or SVG isometric paths).
- **Architectural Layering**: Multi-tier server racks, stacked network planes, transparent cutaway views.
- **Elevation & Depth**: Objects float and drop into place along the isometric Z-axis.
- **Engineering Precision**: Technical lines, coordinate points, bus channels.

## Suitable Use Cases
- Distributed systems (Kubernetes clusters, Kafka event streams, microservice meshes), ASP.NET Core request pipelines, cloud database replication.

## Color Palettes
- **Deep Isometric Server Room**:
  - Background: Obsidian Navy `#080B11`
  - Floor Grid: `#141D2D` with stroke `#1E293B`
  - Hardware Nodes: Dark Carbon `#182234` with edge highlights `#3B82F6`
  - Active Signals: Glowing Cyan `#06B6D4`, Neon Violet `#8B5CF6`, Pulse Amber `#F59E0B`

## Typography Recommendations
- Display: `Space Grotesk`, `Chakra Petch`
- Technical Labels: `JetBrains Mono`

## Animation Characteristics
- **Motion Tone**: Mechanical, spatial, layered, authoritative.
- **Entrances**: Vertical drop along isometric Z-axis (`translateY(-200px)` onto base plate with soft spring settle).
- **Data Flow**: Glowing isometric pulses gliding along 30-degree bus lines.

## Transition Techniques
- Isometric camera orbit or tilt.
- Slice expansion: Layers separate vertically like an exploded engineering diagram.

## Composition Rules
- Use a persistent 30-degree isometric grid base.
- Position incoming elements on the upper-left axis and outbound elements on the lower-right axis.
