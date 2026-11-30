#!/usr/bin/env python3
"""
Universal SVG Studio: render_preview.py
Headless SVG-to-PNG renderer with automatic backend discovery (Inkscape CLI, CairoSVG, Resvg, or Python fallback).
"""

import sys
import os
import argparse
import subprocess
import shutil

def render_svg_to_png(svg_path, output_png_path, width=1024, height=1024, background=None):
    if not os.path.exists(svg_path):
        print(f"Error: SVG file not found at '{svg_path}'", file=sys.stderr)
        return False

    out_dir = os.path.dirname(os.path.abspath(output_png_path))
    if out_dir and not os.path.exists(out_dir):
        os.makedirs(out_dir, exist_ok=True)

    # 1. Try Inkscape CLI
    inkscape_bin = shutil.which("inkscape")
    if inkscape_bin:
        cmd = [
            inkscape_bin,
            svg_path,
            f"--export-filename={output_png_path}",
            f"--export-width={width}",
            f"--export-height={height}"
        ]
        if background:
            cmd.append(f"--export-background={background}")
        try:
            res = subprocess.run(cmd, capture_output=True, text=True, check=True)
            print(f"[Renderer: Inkscape CLI] Successfully rendered to '{output_png_path}'")
            return True
        except Exception as e:
            print(f"[Renderer: Inkscape CLI failed] {e}. Trying next backend...")

    # 2. Try CairoSVG
    try:
        import cairosvg
        cairosvg.svg2png(
            url=svg_path,
            write_to=output_png_path,
            output_width=width,
            output_height=height,
            background_color=background
        )
        print(f"[Renderer: CairoSVG] Successfully rendered to '{output_png_path}'")
        return True
    except ImportError:
        pass
    except Exception as e:
        print(f"[Renderer: CairoSVG failed] {e}. Trying next backend...")

    # 3. Try Resvg Python / CLI
    try:
        import resvg_py
        with open(svg_path, "r", encoding="utf-8") as f:
            svg_code = f.read()
        resvg_py.svg_to_png(svg_code, output_png_path, width=width, height=height)
        print(f"[Renderer: Resvg-Py] Successfully rendered to '{output_png_path}'")
        return True
    except ImportError:
        pass
    except Exception as e:
        print(f"[Renderer: Resvg failed] {e}. Trying next backend...")

    # 4. Check for Inkscape MCP in Antigravity
    print("[Discovery Notice] Neither Inkscape CLI, CairoSVG, nor Resvg found in active Python environment.")
    print("If running within Antigravity with Inkscape MCP enabled, invoke MCP tool: inkscape:export")
    print(f"Document: {svg_path} -> PNG: {output_png_path}")
    
    return False

def main():
    parser = argparse.ArgumentParser(description="Universal SVG Studio: Render SVG to PNG Preview")
    parser.add_argument("--input", "-i", required=True, help="Input SVG file path")
    parser.add_argument("--output", "-o", required=True, help="Output PNG file path")
    parser.add_argument("--width", "-w", type=int, default=1024, help="Render width in pixels (default: 1024)")
    parser.add_argument("--height", "-H", type=int, default=1024, help="Render height in pixels (default: 1024)")
    parser.add_argument("--bg", "-b", default="#10141b", help="Background hex color (default: #10141b)")
    args = parser.parse_args()

    success = render_svg_to_png(args.input, args.output, args.width, args.height, args.bg)
    sys.exit(0 if success else 1)

if __name__ == "__main__":
    main()
