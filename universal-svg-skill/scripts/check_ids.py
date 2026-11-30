#!/usr/bin/env python3
"""
Universal SVG Studio: check_ids.py
Audits SVG IDs for uniqueness, naming conventions, and orphan definitions in <defs>.
"""

import sys
import os
import argparse
import json
import re
import xml.etree.ElementTree as ET

ID_PATTERN = re.compile(r'^[a-zA-Z0-9_\-]+$')

def check_ids(file_path):
    if not os.path.exists(file_path):
        return {"status": "FAIL", "file": file_path, "errors": [f"File not found: {file_path}"]}

    try:
        tree = ET.parse(file_path)
        root = tree.getroot()
    except Exception as e:
        return {"status": "FAIL", "file": file_path, "errors": [f"XML Parse Error: {str(e)}"]}

    seen_ids = {}
    duplicate_ids = []
    invalid_ids = []
    all_declared_ids = set()

    for elem in root.iter():
        elem_id = elem.attrib.get("id")
        if elem_id:
            tag = elem.tag.split("}")[-1]
            if elem_id in seen_ids:
                seen_ids[elem_id].append(tag)
                if elem_id not in duplicate_ids:
                    duplicate_ids.append(elem_id)
            else:
                seen_ids[elem_id] = [tag]
                all_declared_ids.add(elem_id)

            if not ID_PATTERN.match(elem_id):
                invalid_ids.append(elem_id)

    # Check for unreferenced definitions inside <defs>
    with open(file_path, "r", encoding="utf-8", errors="replace") as f:
        content = f.read()

    defs_ids = []
    defs_elem = None
    for child in root:
        if child.tag.split("}")[-1].lower() == "defs":
            defs_elem = child
            break

    unused_def_ids = []
    if defs_elem is not None:
        for child in defs_elem:
            for item in child.iter():
                cid = item.attrib.get("id")
                if cid:
                    defs_ids.append(cid)
                    ref_count = len(re.findall(re.escape(f"#{cid}"), content))
                    if ref_count == 0:
                        unused_def_ids.append(cid)

    errors = []
    warnings = []

    if duplicate_ids:
        errors.append(f"Duplicate IDs detected: {', '.join(duplicate_ids)}")
    if invalid_ids:
        warnings.append(f"Non-standard ID names (contain spaces or invalid characters): {', '.join(invalid_ids)}")
    if unused_def_ids:
        warnings.append(f"Unreferenced definition IDs in <defs>: {', '.join(unused_def_ids)}")

    status = "FAIL" if errors else "PASS"
    return {
        "status": status,
        "file": file_path,
        "total_ids": len(all_declared_ids),
        "duplicate_ids": duplicate_ids,
        "invalid_ids": invalid_ids,
        "unused_def_ids": unused_def_ids,
        "errors": errors,
        "warnings": warnings
    }

def main():
    parser = argparse.ArgumentParser(description="Universal SVG Studio: Check SVG IDs")
    parser.add_argument("svg_file", help="Path to the SVG file")
    parser.add_argument("--json", action="store_true", help="Output results in JSON format")
    args = parser.parse_args()

    result = check_ids(args.svg_file)
    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print(f"=== SVG ID Audit: {result['file']} ===")
        print(f"Status: {result['status']}")
        print(f"Total Unique IDs: {result.get('total_ids', 0)}")
        if result["errors"]:
            print("\nErrors:")
            for err in result["errors"]:
                print(f"  [X] {err}")
        if result["warnings"]:
            print("\nWarnings:")
            for warn in result["warnings"]:
                print(f"  [!] {warn}")
        if not result["errors"] and not result["warnings"]:
            print("  All IDs are unique, valid, and cleanly referenced.")

    sys.exit(0 if result["status"] == "PASS" else 1)

if __name__ == "__main__":
    main()
