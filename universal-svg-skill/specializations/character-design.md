# Specialization: 2D Character Design & Multi-View Consistency

Character design in vector requires strong anatomical landmarks, dynamic silhouettes, and rigorous multi-view consistency.

---

## 1. Landmark Height Budgeting ($1024 \times 1024$ Canvas)

To maintain consistent proportions between Front, 3/4, and Side Profile views, anchor anatomy to strict vertical landmark bands:

```
Y = 0    ───────────────────────────────────────────────────
Y = 75   ── Dhaka Topi Crest / Crown Peak
Y = 160  ── Forehead & Glowing Eye Line
Y = 240  ── Chin & Throat Collar Knot
Y = 380  ── Chest Core & Daura Crossover
Y = 460  ── Waist Line & Patuka Belt Sash
Y = 560  ── Kachhad Skirt Hem
Y = 710  ── Knee Articulation Points
Y = 880  ── Ankle Collars / Shin Ties
Y = 934  ── Foot Ground Contact Plane
Y = 1024 ───────────────────────────────────────────────────
```

---

## 2. Multi-View Anatomical Coherence

When authoring a character suite across multiple camera perspectives:

### A. Front View (Ready Stance)
- Symmetrical or slight contrapposto stance.
- Shoulders broad, arms angled outward for readable silhouette separation.
- Weapon held diagonally across chest or downward at side.
- Ground shadow centered symmetrically at $(X=512, Y=940)$.

### B. Side Profile / Combat Lunge View
- Athletic forward drive: front knee bent over lead foot, rear leg braced back.
- Torso leaning forward aggressively ($10^\circ\text{--}15^\circ$ forward incline).
- Primary weapon held extended forward in lead arm.
- Trailing fluid elements (scarf tails, coat drapes, hair) extend backwards to preserve compositional balance and kinetic inertia.
- Ground shadow elongated horizontally into an elliptical streak ($rx=360, ry=24$).

---

## 3. Cultural Authenticity: "Gurkha Arashi" Suite

When generating traditional or martial characters, treat iconic cultural elements with authentic geometric precision:

| Element | Cultural Origin | Technical Vector Construction |
| :--- | :--- | :--- |
| **Dhaka Topi** | Traditional Nepali Headwear | Angular origami peak with raked rear slope; faceted diamond creases; electric rim accent along front brow. |
| **Kukri Blade** | Traditional Nepali Knife | Downward-angled heavy spine; *Cho / Kauda* (cow-hoof notch) at bolster; broad recurved belly with emissive glow. |
| **Daura / Bhoto**| Traditional Wrap Garment | Asymmetrical crossover lapel with fabric tie cords; charcoal crease shadows. |
| **Patuka Belt** | Wide Cloth Sash | Multi-layer cloth wrap around waist securing weapon scabbard; specular blue creases. |
| **Kachhad Skirt**| Pleated Martial Kilt | Pleated fabric wrap draping over thighs, concealing hip joints during animation. |
| **Tabi Boots** | Shinobi Martial Footwear | Split-toe silhouette with flat ground tread and cyan glowing sole rim. |
