# Information Animation, Data Visualization & Motion Branding

> "Animation in explainers exists to reduce cognitive load, not to decorate data."

---

## 1. Data Visualization & Infographic Animation
- **Explanation**: Animating charts, counters, flows, and diagrams in the exact order a human explains them: axes/context first, baseline second, hero data/anomaly third.
- **Why it matters**: Drawing all data points at once hides the insight; progressive reveal tells the story of the data.
- **Practical use cases**: Metrics, latency comparisons, network pipelines, architecture walkthroughs.
- **Examples**: `ProgressBar` or bar chart columns growing from `0` to target value with `Counter` numbers ticking up synchronously, then highlighting the peak bar.
- **Common mistakes**: Spinning pie charts, bouncing data bars past their true value (misleading scale!), or unreadable axis labels.
- **Quality criteria**: Data values are never visually distorted by overshoot; insights are readable within 2 seconds.
- **Implementation in pro-motion**: Use `Counter`, `ProgressBar`, `LineConnector`, `NodeReveal`, `DrawSVG` (`presets/compositions/`).

## 2. Motion Branding & Interface Animation
- **Explanation**: Translating a brand's personality into signature motion behaviors (e.g., crisp snap vs. fluid morph) and realistic UI micro-interactions.
- **Why it matters**: Consistent motion makes a brand recognizable even without its logo.
- **Practical use cases**: Product demos, SaaS explainers, logo stings, UI walkthroughs.
- **Examples**: A developer-tool brand using `SPRING_SNAPPY` + terminal cursor reveals + crisp 1px border highlights.
- **Common mistakes**: Generic bouncy templates on serious enterprise software; pointless continuous floating on static UI screenshots.
- **Quality criteria**: Every UI interaction (hover, click, state change) has clear cause-and-effect feedback.
- **Implementation in pro-motion**: Store motion personality and easing defaults in `CreativeProfile` (`runtime/creative/creativeProfiles.ts`).

---

## References
- Tufte, E. (2001). *The Visual Display of Quantitative Information*. Graphics Press.
- Pro-Motion `presets/compositions/`
