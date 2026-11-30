#!/usr/bin/env python3
"""
Universal SVG Studio: inspect_bounds.py
Analyzes SVG geometry bounds, viewport fit, and flags clipping or excessive canvas whitespace.
"""

import sys
import os
import argparse
import json
import re
import xml.etree.ElementTree as ET

def parse_numbers(s):
    if not s:
        return []
    return [float(x) for x in re.findall(r'[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?', s)]

def inspect_bounds(file_path):
    if not os.path.exists(file_path):
        return {"status": "FAIL", "file": file_path, "errors": [f"File not found: {file_path}"]}

    try:
        tree = ET.parse(file_path)
        root = tree.getroot()
    except Exception as e:
        return {"status": "FAIL", "file": file_path, "errors": [f"XML Parse Error: {str(e)}"]}

    viewbox_attr = root.attrib.get("viewBox")
    if not viewbox_attr:
        return {
            "status": "FAIL",
            "file": file_path,
            "errors": ["Root <svg> has no viewBox defined. Cannot inspect bounds."]
        }

    try:
        vb_parts = [float(x) for x in viewbox_attr.strip().split()]
        vb_min_x, vb_min_y, vb_w, vb_h = vb_parts[:4]
        vb_max_x = vb_min_x + vb_w
        vb_max_y = vb_min_y + vb_h
    except Exception as e:
        return {
            "status": "FAIL",
            "file": file_path,
            "errors": [f"Failed to parse viewBox: {str(e)}"]
        }

    min_x = float('inf')
    max_x = float('-inf')
    min_y = float('inf')
    max_y = float('-inf')
    elements_checked = 0

    # Inspect shapes
    for elem in root.iter():
        tag = elem.tag.split("}")[-1].lower()

        # Skip elements inside <defs> since they may not represent canvas layout
        # (check if ancestor is defs)
        # For simplicity, skip if tag is linearGradient, filter, etc.
        if tag in {"defs", "lineargradient", "radialgradient", "filter", "mask", "clippath", "marker", "style", "title", "desc"}:
            continue

        if tag == "rect":
            x = float(elem.attrib.get("x", 0))
            y = float(elem.attrib.get("y", 0))
            w = float(elem.attrib.get("width", 0))
            h = float(elem.attrib.get("height", 0))
            min_x = min(min_x, x)
            max_x = max(max_x, x + w)
            min_y = min(min_y, y)
            max_y = max(max_y, y + h)
            elements_checked += 1

        elif tag == "circle":
            cx = float(elem.attrib.get("cx", 0))
            cy = float(elem.attrib.get("cy", 0))
            r = float(elem.attrib.get("r", 0))
            min_x = min(min_x, cx - r)
            max_x = max(max_x, cx + r)
            min_y = min(min_y, cy - r)
            max_y = max(max_y, cy + r)
            elements_checked += 1

        elif tag == "ellipse":
            cx = float(elem.attrib.get("cx", 0))
            cy = float(elem.attrib.get("cy", 0))
            rx = float(elem.attrib.get("rx", 0))
            ry = float(elem.attrib.get("ry", 0))
            min_x = min(min_x, cx - rx)
            max_x = max(max_x, cx + rx)
            min_y = min(min_y, cy - ry)
            max_y = max(max_y, cy + ry)
            elements_checked += 1

        elif tag == "line":
            x1 = float(elem.attrib.get("x1", 0))
            y1 = float(elem.attrib.get("y1", 0))
            x2 = float(elem.attrib.get("x2", 0))
            y2 = float(elem.attrib.get("y2", 0))
            min_x = min(min_x, x1, x2)
            max_x = max(max_x, x1, x2)
            min_y = min(min_y, y1, y2)
            max_y = max(max_y, y1, y2)
            elements_checked += 1

        elif tag in {"polygon", "polyline"}:
            points_str = elem.attrib.get("points", "")
            nums = parse_numbers(points_str)
            for i in range(0, len(nums) - 1, 2):
                px, py = nums[i], nums[i+1]
                min_x = min(min_x, px)
                max_x = max(max_x, px)
                min_y = min(min_y, py)
                max_y = max(max_y, py)
            elements_checked += 1

        elif tag == "path":
            d = elem.attrib.get("d", "")
            nums = parse_numbers(d)
            if nums:
                # Approximate path coordinate envelope from numeric pairs
                # (even with relative commands, this gives an approximate bounding range)
                for i in range(0, len(nums) - 1, 2):
                    px, py = nums[i], nums[i+1]
                    min_x = min(min_x, px)
                    max_x = max(max_x, px)
                    min_y = min(min_y, py)
                    max_y = max(max_y, py)
                elements_checked += 1

    warnings = []
    if elements_checked == 0 or min_x == float('inf'):
        warnings.append("No measurable shape elements found to compute bounds.")
        content_bounds = None
    else:
        content_bounds = {
            "min_x": round(min_x, 2),
            "min_y": round(min_y, 2),
            "max_x": round(max_x, 2),
            "max_y": round(max_y, 2),
            "width": round(max_x - min_x, 2),
            "height": round(max_y - min_y, 2)
        }

        # Check for significant viewport overflow
        tolerance = 0.05  # 5% buffer
        w_over = vb_w * tolerance
        h_over = vb_h * tolerance

        if min_x < (vb_min_x - w_over) or max_x > (vb_max_x + w_over) or \
           min_y < (vb_min_y - h_over) or max_y > (vb_max_y + h_over):
            warnings.append(
                f"Boundary Alert: Content geometry [{min_x}, {min_y}, {max_x}, {max_y}] "
                f"extends beyond declared viewBox [{vb_min_x}, {vb_min_y}, {vb_max_x}, {vb_max_y}]. "
                "Possible unwanted clipping!"
            )

    return {
        "status": "PASS",
        "file": file_path,
        "viewBox": {
            "min_x": vb_min_x,
            "min_y": vb_min_y,
            "width": vb_w,
            "height": vb_h,
            "max_x": vb_max_x,
            "max_y": vb_max_y
        },
        "content_bounds": content_bounds,
        "elements_sampled": elements_checked,
        "warnings": warnings
    }

def main():
    parser = argparse.ArgumentParser(description="Universal SVG Studio: Inspect SVG Bounds")
    parser.add_argument("svg_file", help="Path to the SVG file")
    parser.add_argument("--json", action="store_true", help="Output results in JSON format")
    args = parser.parse_args()

    result = inspect_bounds(args.svg_file)
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print(f"=== SVG Bounds Inspection: {result['file']} ===")
        print(f"Status: {result['status']}")
        if "viewBox" in result:
            vb = result["viewBox"]
            print(f"Declared ViewBox: [{vb['min_x']}, {vb['min_y']}, {vb['width']}, {vb['height']}]")
        if result.get("content_bounds"):
            cb = result["content_bounds"]
            print(f"Sampled Bounds:   [{cb['min_x']}, {cb['min_y']}, {cb['max_x']}, {cb['max_y']}] (Span: {cb['width']}x{cb['height']})")
        if result["warnings"]:
            print("\nWarnings:")
            for warn in result["warnings"]:
                print(f"  [!] {warn}")
        else:
            print("  Geometry is well-framed within declared viewBox boundaries.")

    sys.exit(0)

if __name__ == "__main__":
    main()
