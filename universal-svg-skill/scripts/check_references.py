#!/usr/bin/env python3
"""
Universal SVG Studio: check_references.py
Validates URL references (url(#id), href="#id", xlink:href="#id") to ensure all referenced targets exist.
"""

import sys
import os
import argparse
import json
import re
import xml.etree.ElementTree as ET

URL_REF_PATTERN = re.compile(r'url\s*\(\s*["\']?#([a-zA-Z0-9_\-]+)["\']?\s*\)')
HREF_REF_PATTERN = re.compile(r'#([a-zA-Z0-9_\-]+)')

def check_references(file_path):
    if not os.path.exists(file_path):
        return {"status": "FAIL", "file": file_path, "errors": [f"File not found: {file_path}"]}

    try:
        tree = ET.parse(file_path)
        root = tree.getroot()
    except Exception as e:
        return {"status": "FAIL", "file": file_path, "errors": [f"XML Parse Error: {str(e)}"]}

    # Collect all defined IDs
    declared_ids = set()
    for elem in root.iter():
        elem_id = elem.attrib.get("id")
        if elem_id:
            declared_ids.add(elem_id)

    # Collect all referenced IDs
    referenced_ids = set()
    broken_references = []

    for elem in root.iter():
        tag = elem.tag.split("}")[-1]
        for attr, val in elem.attrib.items():
            if not isinstance(val, str):
                continue
            
            # 1. url(#id) in fill, stroke, filter, clip-path, mask, marker, style
            matches = URL_REF_PATTERN.findall(val)
            for ref_id in matches:
                referenced_ids.add(ref_id)
                if ref_id not in declared_ids:
                    broken_references.append({
                        "element": tag,
                        "attribute": attr,
                        "missing_id": ref_id
                    })

            # 2. href="#id" or xlink:href="#id" in <use>
            if attr.endswith("href") and val.startswith("#"):
                ref_id = val[1:]
                referenced_ids.add(ref_id)
                if ref_id not in declared_ids:
                    broken_references.append({
                        "element": tag,
                        "attribute": attr,
                        "missing_id": ref_id
                    })

    errors = []
    if broken_references:
        for b in broken_references:
            errors.append(f"Broken reference in <{b['element']} {b['attribute']}>: ID '#{b['missing_id']}' is not defined.")

    status = "FAIL" if errors else "PASS"
    return {
        "status": status,
        "file": file_path,
        "total_references": len(referenced_ids),
        "broken_count": len(broken_references),
        "broken_references": broken_references,
        "errors": errors
    }

def main():
    parser = argparse.ArgumentParser(description="Universal SVG Studio: Check SVG References")
    parser.add_argument("svg_file", help="Path to the SVG file")
    parser.add_argument("--json", action="store_true", help="Output results in JSON format")
    args = parser.parse_args()

    result = check_references(args.svg_file)
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print(f"=== SVG Reference Integrity Audit: {result['file']} ===")
        print(f"Status: {result['status']}")
        print(f"Total References Verified: {result.get('total_references', 0)}")
        if result["errors"]:
            print("\nBroken References Found:")
            for err in result["errors"]:
                print(f"  [X] {err}")
        else:
            print("  All internal references resolve successfully.")

    sys.exit(0 if result["status"] == "PASS" else 1)

if __name__ == "__main__":
    main()
