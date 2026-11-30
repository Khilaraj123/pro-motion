# Specialization: Cutout 2D Animation & Skeletal Rigs

Authoring vector characters for skeletal cutout animation requires strict layer ordering, concentric overlap caps, and explicit pivot coordinates.

---

## 1. The 15 Standardized Rigging Layers

To support automated skeletal binding in Spine, Rigby2D, Defold, Godot, and Unity, order groups back-to-front with semantic layer declarations:

| Layer Index & ID | Label Name | Anatomical Function & Contents |
| :--- | :--- | :--- |
| `00_layer_ground` | `00_Ground_Shadow` | Dynamic contact shadow under feet (`rx=360, ry=26, opacity=0.65`) |
| `01_layer_scarf` | `01_Scarf_Back` | Flowing cloth physics, billowing cape or scarf tails behind body |
| `02_layer_back_weapon` | `02_Back_Weapon` | Holstered weapons, crossed blades, sheaths, or quivers on back |
| `03_layer_arm_l_far` | `03_Far_Arm_Left` | Left Upper Arm $\to$ Lower Arm $\to$ Hand Left (guard/balance pose) |
| `04_layer_leg_l_far` | `04_Far_Leg_Left` | Left Thigh $\to$ Left Shin/Gaiter $\to$ Left Boot (planted rear leg) |
| `05_layer_torso` | `05_Torso` | Chest, Daura/Bhoto wrap, Patuka belt sash, spine core |
| `06_layer_kachhad` | `06_Kachhad_Skirt` | Traditional pleated wrap, kilt, or belt flaps (covers hip joints) |
| `07_layer_leg_r_near` | `07_Near_Leg_Right` | Right Thigh $\to$ Right Shin/Gaiter $\to$ Right Boot (lead lunge leg) |
| `08_layer_head` | `08_Head` | Head silhouette, Dhaka Topi, cowl, and glowing eye group |
| `09_layer_scarf_collar`| `09_Scarf_Collar` | Front collar knot, throat cowl loop, neck drape |
| `10_layer_arm_r_near` | `10_Near_Arm_Right` | Right Upper Arm $\to$ Lower Arm $\to$ Hand $\to$ Held Weapon (Kukri) |

---

## 2. The Concentric Overlap Cap Architecture

When a character's arm or leg rotates during animation, a flat cut joint opens an unsightly gap:

```
[ BAD: Flat Cut Joint ]              [ PERFECT: Concentric Overlap Cap ]
   ┌──────────┐                             ┌──────────┐
   │  Torso   │                             │  Torso   │
   └──────────┘                             └────┬─────┘
        ▲ Gap! (when rotated)                    │ ╭───────╮
   ┌──────────┐                                  │ │(Pivot)│ Overlap Cap R=24
   │Upper Arm │                                  │ ╰───────╯ Seamless rotation!
   └──────────┘                             ┌────┴─────┐
                                            │Upper Arm │
```

### Standard Joint Overlap Radii
- **Shoulders**: $R = 24\text{ to }28\text{px}$ (Centered on shoulder rotation socket).
- **Elbows**: $R = 20\text{ to }22\text{px}$ (Centered on elbow crease).
- **Wrists**: $R = 14\text{ to }16\text{px}$ (Inside glove or bracer cuff).
- **Hips**: $R = 26\text{ to }30\text{px}$ (Concealed beneath Kachhad skirt or belt).
- **Knees**: $R = 22\text{ to }24\text{px}$ (Behind knee wrap fold).
- **Ankles**: $R = 16\text{ to }18\text{px}$ (Inside boot top collar).

> [!IMPORTANT]
> Joint overlap caps must stay **strictly within the limb contour** during default binding pose. Never let overlap caps protrude as visible bulbous circles on the exterior silhouette!

---

## 3. Explicit Pivot Attributes

Articulating limb groups must include `data-pivot-x` and `data-pivot-y` attributes:
```xml
<g id="bone_arm_r_upper" data-pivot-x="530" data-pivot-y="245">
  <!-- Concentric overlap cap -->
  <circle cx="530" cy="245" r="24" fill="#000000" />
  <!-- Upper arm contour -->
  <path d="M 506 245 C 506 310, 520 370, 532 410 L 565 400 C 555 350, 554 280, 554 245 Z" fill="#000000" />
</g>
```
