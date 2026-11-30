# 09. Data Visualization Style

## Visual Characteristics
- **Dynamic Infographics**: Animated bar charts, smooth area curves, radial donut gauges, matrix heatmaps.
- **Precision Metrics**: Animated counters rolling from zero to exact benchmark numbers (`99.99%`, `450k req/s`).
- **Accent Lines & Callouts**: Floating metric pins pointing to data anomalies with tooltip badges.
- **Clarity of Axis**: Clear X/Y axis markings, subtle grid ticks, legible value scales.

## Suitable Use Cases
- Performance benchmarks, throughput comparisons (ASP.NET Core vs Node.js vs Go), latency metrics, financial reporting.

## Color Palettes
- **High-Contrast Telemetry**:
  - Background: Deep Dark `#0B0E14`
  - Axis/Grid: `#232D3F`
  - Series 1 (Hero): Emerald `#10B981` or Electric Blue `#00D2FF`
  - Series 2 (Baseline): Muted Slate `#64748B`
  - Highlight Marker: Neon Coral `#FF4D6D`

## Typography Recommendations
- Numbers & Values: `JetBrains Mono`, `Geist Mono` (Tabular numbers `font-feature-settings: "tnum"`)
- Axis & Titles: `Inter`

## Animation Characteristics
- **Motion Tone**: Quantitative, rigorous, smooth, accelerating.
- **Entrances**: Bar heights grow from bottom baseline (`scaleY(0 -> 1)`), line graphs draw via SVG `strokeDashoffset`.
- **Counter Ease**: Rapid initial spin slowing down gracefully as it hits the target integer.

## Transition Techniques
- Value interpolation morphing: Bar chart transforms seamlessly into a pie or line curve.
- Camera pan following an advancing data line.
