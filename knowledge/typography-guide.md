# Motion Typography Guide: Type Hierarchy, Cadence, & Readability

> "Words in video are not static documents; they are performed voices."

---

## 1. Type Hierarchy for Motion Graphics

Video resolutions (1920x1080 or 1080x1920) demand stronger typographic contrast than print or web. Subtle size differences vanish on compressed video streams.

| Level | Role | Size Range (1080p) | Font Weight | Animation Treatment |
| :--- | :--- | :--- | :--- | :--- |
| **L1: Display / Hero** | Scene hooks, big numbers, core keywords | 72px – 140px | Black (800-900) / Bold | Kinetic masks, letter stagger, spring scale |
| **L2: Section Header** | Pipeline step, component title, concept | 40px – 56px | SemiBold (600) | Slide + fade, clip path reveal |
| **L3: Supporting Body** | Short explanatory sentence (max 2 lines) | 24px – 32px | Medium (500) / Regular | Line wipe, opacity fade, soft slide |
| **L4: Technical / Monospace** | Code, HTTP routes, metrics, timestamps | 18px – 24px | Mono (400-500) | Typewriter, terminal cursor, glitch flick |
| **L5: Badges & Labels** | Status tags, protocols (`GET`, `200 OK`) | 14px – 18px | Bold (700) Upper | Pop-in scale, pill container spring |

---

## 2. Reading Cadence & Duration Formulas

Viewers read animated text slower than static text because their eyes must first track the entrance animation before processing glyphs.

### The Display Time Formula:
$$\text{Display Frames} = (\text{Word Count} \times 9) + 30 \text{ frames (at 30fps)}$$

- **1 Word Hero ("PIPELINE")**: Minimum 40 frames (~1.3s).
- **3-4 Word Headline ("REQUEST TRAVELS THROUGH KESTREL")**: Minimum 60-70 frames (~2.3s).
- **Sentence (8-10 words)**: Minimum 110-120 frames (~4.0s).

If text disappears before the viewer can read it twice at comfortable conversational speed, it is too fast.

---

## 3. Typographic Animation Techniques

### 1. Masked Clip-Path Slide
The cleanest editorial entrance. Text slides up from behind an invisible rectangular boundary:
```css
clip-path: inset(0 0 0 0); /* Visible */
transform: translateY(0%);
/* Revealed from: */
transform: translateY(105%);
```

### 2. Letter-by-Letter Stagger
High-energy kinetic reveal. Each character delayed by 1 or 2 frames:
```typescript
const charDelay = index * 2; // frames
const charSpring = spring({
  frame: frame - charDelay,
  fps,
  config: { mass: 0.4, stiffness: 200, damping: 15 }
});
```

### 3. Tracking / Letter-Spacing Expansion
Editorial cinematic breathing. As text fades in, `letter-spacing` collapses from `0.25em` down to `0.02em`, conveying focus and crisp precision.

---

## 4. Curated Font Pairings for Video

1. **Modern High-Tech / Infrastructure**:
   - Primary: `Space Grotesk` or `Syne` (Geometric, distinctive)
   - Code/Technical: `JetBrains Mono` or `Fira Code`
2. **Swiss Minimal / Editorial**:
   - Primary: `Inter` or `Helvetica Neue` (Clean, hyper-legible)
   - Accent: `Playfair Display` or `DM Serif`
3. **Futuristic HUD / Cyber**:
   - Display: `Orbitron` or `Chakra Petch`
   - Monospace: `Share Tech Mono`
4. **Clean Product SaaS**:
   - Primary: `Outfit` or `Plus Jakarta Sans`
   - Secondary: `Inter`
