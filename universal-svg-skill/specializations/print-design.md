# Specialization: Print Prepress & Physical Media

Creating vector artwork for commercial print (merchandise, book covers, posters, packaging) requires strict color, bleed, and resolution management.

---

## 1. Prepress Physical Dimensions & Units

Unlike digital screens where units are pixels, print documents require physical measurement units and high-resolution bounding boxes:

```xml
<svg width="210mm" height="297mm" viewBox="0 0 2480 3508"
     xmlns="http://www.w3.org/2000/svg">
  <!-- A4 paper at 300 DPI: 2480 x 3508 pixels -->
</svg>
```

### DPI Calculation Formula:
$$\text{Pixels} = \frac{\text{Millimeters}}{25.4} \times \text{DPI}$$
For 300 DPI print quality:
- A4 ($210 \times 297\text{mm}$): $2480 \times 3508\text{px}$
- US Letter ($8.5 \times 11\text{in}$): $2550 \times 3300\text{px}$
- Standard Business Card ($3.5 \times 2\text{in}$): $1050 \times 600\text{px}$

---

## 2. Bleed Margins & Safe Cut Zones

When paper is trimmed by physical cutting blades in print shops, cutting shifts occur ($\pm 1.5\text{mm}$).

```
┌────────────────────────────────────────────────────────┐
│ Outer Bleed Box (+3mm / ~36px extra art on all edges)  │
│  ┌──────────────────────────────────────────────────┐  │
│  │ Trim Line (Actual physical cut boundary)         │  │
│  │  ┌────────────────────────────────────────────┐  │  │
│  │  │ Safe Zone (-3mm margin inside trim line)   │  │  │
│  │  │ All essential text & logos stay inside here│  │  │
│  │  └────────────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────┘
```

1. **Bleed Area**: Extend background colors and artwork $3\text{mm}$ ($36\text{px}$ at $300\text{DPI}$) outside the trim line.
2. **Safe Zone**: Keep all text, logos, and critical details at least $3\text{mm}$ inside the trim line.

---

## 3. Font Outlining & CMYK Color Space

1. **Convert All Text to Path Outlines**: Never deliver live `<text>` tags to commercial print shops. Missing font substitutions will ruin layouts. Convert all text to `<path>` elements.
2. **CMYK & Rich Black**:
   - Standard screen black `#000000` translates to $100\%$ Key (K) in print, which can appear dull charcoal.
   - For rich, deep black in large print fills, specify rich black equivalent: $C=60, M=40, Y=40, K=100$.
   - For fine body text, use pure $100\%$ K black ($C=0, M=0, Y=0, K=100$) to avoid blurry 4-color misregistration.
