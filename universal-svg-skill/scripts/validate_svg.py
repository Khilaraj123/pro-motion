#!/usr/bin/env python3
"""
Universal SVG Studio: validate_svg.py
Validates XML well-formedness, SVG namespaces, viewBox, security rules, and structural integrity.
"""

import sys
import os
import re
import argparse
import json
import xml.etree.ElementTree as ET

FORBIDDEN_TAGS = {"script", "foreignobject"}
FORBIDDEN_ATTRIBUTES = {"onload", "onclick", "onerror", "onmouseover", "onmouseout"}
SVG_NS = "http://www.w3.org/2000/svg"

def validate_svg(file_path):
    issues = []
    warnings = []
    
    if not os.path.exists(file_path):
        return {
            "status": "FAIL",
            "file": file_path,
            "errors": [f"File not found: {file_path}"],
            "warnings": []
        }

    # 1. Read raw content & check basic security checks (external entities)
    with open(file_path, "r", encoding="utf-8", errors="replace") as f:
        raw_content = f.read()

    if "<!DOCTYPE" in raw_content and ("SYSTEM" in raw_content or "PUBLIC" in raw_content):
        issues.append("Security Warning: External DTD/Entity reference detected in <!DOCTYPE>.")

    # 2. Check for base64 embedded raster images
    if re.search(r'<image[^>]+(?:data:image\/(?:png|jpeg|jpg|webp);base64)', raw_content, re.IGNORECASE):
        issues.append("Production Rule Violation: Embedded raster image detected. Vector deliverables must use pure vector geometry.")

    # 3. XML Parsing Check
    try:
        # Use safe parser
        parser = ET.XMLParser()
        tree = ET.parse(file_path, parser=parser)
        root = tree.getroot()
    except ET.ParseError as e:
        return {
            "status": "FAIL",
            "file": file_path,
            "errors": [f"XML Parse Error: {str(e)}"],
            "warnings": []
        }

    # 4. Check Root Element & Namespace
    tag_clean = root.tag.split("}")[-1] if "}" in root.tag else root.tag
    if tag_clean.lower() != "svg":
        issues.append(f"Root element must be <svg>, got <{tag_clean}>")

    if not root.tag.startswith(f"{{{SVG_NS}}}") and root.attrib.get("xmlns") != SVG_NS:
        warnings.append(f"Root <svg> should declare standard namespace xmlns='{SVG_NS}'")

    # 5. Check ViewBox
    viewbox = root.attrib.get("viewBox")
    if not viewbox:
        issues.append("Missing 'viewBox' attribute on root <svg>")
    else:
        parts = viewbox.strip().split()
        if len(parts) != 4:
            issues.append(f"Invalid viewBox attribute format: '{viewbox}'. Expected 4 space-separated numbers.")
        else:
            try:
                min_x, min_y, w, h = map(float, parts)
                if w <= 0 or h <= 0:
                    issues.append(f"viewBox width and height must be positive, got width={w}, height={h}")
            except ValueError:
                issues.append(f"viewBox contains non-numeric values: '{viewbox}'")

    # 6. Walk tree for security violations and structural standards
    has_title = False
    for elem in root.iter():
        elem_tag = elem.tag.split("}")[-1].lower() if "}" in elem.tag else elem.tag.lower()

        if elem_tag == "title":
            has_title = True

        if elem_tag in FORBIDDEN_TAGS:
            issues.append(f"Security Violation: Forbidden tag <{elem_tag}> found.")

        for attr, val in elem.attrib.items():
            attr_lower = attr.lower()
            if attr_lower in FORBIDDEN_ATTRIBUTES or attr_lower.startswith("on"):
                issues.append(f"Security Violation: Disallowed event handler attribute '{attr}' on <{elem_tag}>")
            
            if ("href" in attr_lower or "src" in attr_lower) and re.match(r'^https?:\/\/', val.strip(), re.IGNORECASE):
                issues.append(f"Portability Violation: External URL '{val}' detected in attribute '{attr}'. Use local assets.")

    if not has_title:
        warnings.append("Accessibility Recommendation: Add <title> inside <svg> for screen reader support.")

    # 7. Check for coordinate float precision noise
    high_precision_coords = re.findall(r'\b\d+\.\d{5,}\b', raw_content)
    if len(high_precision_coords) > 20:
        warnings.append(f"Optimization Notice: Found {len(high_precision_coords)} coordinates with >4 decimal places. Truncating to 1-2 decimals is recommended.")

    status = "FAIL" if issues else "PASS"
    return {
        "status": status,
        "file": file_path,
        "errors": issues,
        "warnings": warnings
    }

def main():
    parser = argparse.ArgumentParser(description="Universal SVG Studio: Validate SVG file")
    parser.add_argument("svg_file", help="Path to the SVG file to validate")
    parser.add_argument("--json", action="store_true", help="Output results in JSON format")
    args = parser.parse_args()

    result = validate_svg(args.svg_file)
    
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print(f"=== SVG Validation Report: {result['file']} ===")
        print(f"Status: {result['status']}")
        if result["errors"]:
            print("\nErrors:")
            for err in result["errors"]:
                print(f"  [X] {err}")
        if result["warnings"]:
            print("\nWarnings:")
            for warn in result["warnings"]:
                print(f"  [!] {warn}")
        if not result["errors"] and not result["warnings"]:
            print("  All technical checks passed perfectly (Level 4 compliant).")

    sys.exit(0 if result["status"] == "PASS" else 1)

if __name__ == "__main__":
    main()
