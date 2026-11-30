# Workflow: Refine, Repair & Optimize Existing SVG Files

This workflow governs the auditing, repair, structural refactoring, and performance optimization of existing or third-party SVG files.

---

## 1. Common SVG Defects & Diagnostics

```
┌──────────────────────────────┬──────────────────────────────┬─────────────────────────────┐
│ Category                     │ Symptom                      │ Remediation Strategy        │
├──────────────────────────────┼──────────────────────────────┼─────────────────────────────┤
│ 1. Bloat & Cruft             │ 500KB+ size for simple icon; │ Strip editor metadata,      │
│                              │ unused namespaces, comments  │ empty groups, format XML    │
├──────────────────────────────┼──────────────────────────────┼─────────────────────────────┤
│ 2. Collision / Duplicate IDs │ Elements share "path1",      │ Namespace and rename IDs to │
│                              │ styles clash across assets   │ semantic kebab-case         │
├──────────────────────────────┼──────────────────────────────┼─────────────────────────────┤
│ 3. Broken References         │ Fills disappear or turn black│ Fix missing or misspelled   │
│                              │ (broken url(#grad_1))        │ IDs in <defs>               │
├──────────────────────────────┼──────────────────────────────┼─────────────────────────────┤
│ 4. Monolithic Single Path    │ Entire character is fused    │ Separate into semantic      │
│                              │ into one uneditable path     │ layers using clip/booleans  │
├──────────────────────────────┼──────────────────────────────┼─────────────────────────────┤
│ 5. Joint Tears & Gaps        │ Seams reveal white space     │ Reconstruct joint caps with │
│                              │ when limbs rotate            │ concentric overlap circles  │
├──────────────────────────────┼──────────────────────────────┼─────────────────────────────┤
│ 6. Coordinate Float Noise    │ Coordinates have 12 decimals │ Truncate and round to <= 2  │
│                              │ (e.g. 512.839201938472)      │ decimal places              │
└──────────────────────────────┴──────────────────────────────┴─────────────────────────────┤
```

---

## 2. Refactoring Step-by-Step

### Step 1: Structural Audit & Parse Test
Run the audit scripts to detect baseline issues:
```powershell
python scripts/validate_svg.py target.svg
python scripts/check_ids.py target.svg
python scripts/check_references.py target.svg
```

### Step 2: Namespace & Document Normalization
1. Ensure the root tag contains standard XML namespaces (`xmlns`, `xmlns:xlink`, `xmlns:inkscape`).
2. Add or correct `viewBox`. If only `width` and `height` exist without `viewBox`, compute bounding box and add `viewBox="0 0 W H"`.
3. Add accessibility `<title>` and `<desc>` tags.

### Step 3: ID Sanitization & Def Consolidation
1. Locate all elements inside `<defs>`.
2. Rename generic IDs (`linearGradient12`, `filter4`) to semantic IDs (`grad-blade-energy`, `filter-emissive-cyan`).
3. Update all consumer elements referencing those IDs (`fill="url(#grad-blade-energy)"`).
4. Eliminate redundant duplicate definitions.

### Step 4: Decomposing Monolithic Fused Paths
When refactoring a single massive path into articulated layers:
1. Identify natural anatomical or visual segment boundaries.
2. Rather than arbitrary string slicing (which corrupts curve continuity), duplicate the master geometry into separate layers and apply targeted geometric Boolean cuts or `<clipPath>` envelopes.
3. Add concentric overlap caps ($R=14\text{--}28\text{px}$) centered on joint pivots.
4. Decorate articulating groups with `data-pivot-x` and `data-pivot-y`.

### Step 5: Curve & Precision Optimization
1. Parse path strings and round all floating-point numbers to 1 or 2 decimal places.
2. Replace redundant `L` commands that are collinear with single vectors.
3. Remove zero-length segments (`l 0 0`).

### Step 6: Visual Inspection & Verification
1. Export high-res PNG before and after refactoring using `scripts/render_preview.py`.
2. Inspect visually to confirm zero visual regressions or coordinate displacement.
3. Deliver refined SVG with validation report.
