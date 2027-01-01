"""Automated verification for the Roblox-inspired GitHub Profile README and assets/roblox/."""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
ROBLOX_DIR = ROOT / "assets" / "roblox"
README = ROOT / "README.md"

REQUIRED_LINKS = [
    "https://github.com/mirzaabuzarbaig",
    "https://github.com/mirzaabuzarbaig/VOYA-AI",
    "https://voya-ai-black.vercel.app",
    "https://github.com/mirzaabuzarbaig/agentic-rag-schedule-assistant",
    "https://github.com/mirzaabuzarbaig/FoodForAll",
    "https://food-for-all-two.vercel.app",
    "https://github.com/mirzaabuzarbaig/KindHarvest",
    "https://kindharvest.netlify.app/",
]

FORBIDDEN_README_TOKENS = ["<script", "<iframe", "grimoire", "black clover", "assets/grimoire/"]


def main() -> int:
    errors: list[str] = []

    # 1. Config JSONs
    for cfg_name in ("roblox.json", "telemetry-snapshot.json"):
        p = ROOT / "config" / cfg_name
        if not p.exists():
            errors.append(f"Missing config/{cfg_name}")
            continue
        try:
            json.loads(p.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid JSON in config/{cfg_name}: {exc}")

    # 2. Validate SVGs in assets/roblox/
    svgs = sorted(ROBLOX_DIR.glob("*.svg"))
    if not svgs:
        errors.append("No SVGs found in assets/roblox/")
    for svg in svgs:
        raw = svg.read_text(encoding="utf-8")
        try:
            root = ET.fromstring(raw)
        except ET.ParseError as exc:
            errors.append(f"Malformed SVG XML in {svg.name}: {exc}")
            continue
        if "viewBox" not in root.attrib:
            errors.append(f"{svg.name}: missing viewBox")
        if re.search(r"<script\b", raw, re.IGNORECASE):
            errors.append(f"{svg.name}: forbidden <script> tag")
        if re.search(r"\bon(click|load|mouseover|error)\s*=", raw, re.IGNORECASE):
            errors.append(f"{svg.name}: forbidden inline event handler")
        if "@import" in raw:
            errors.append(f"{svg.name}: forbidden @import (blocked by GitHub CSP)")

    # 3. Validate animated GIFs in assets/roblox/
    gifs = sorted(ROBLOX_DIR.glob("*.gif"))
    if not gifs:
        errors.append("No GIFs found in assets/roblox/")
    total_gif_bytes = 0
    print("GIF INVENTORY:")
    for gif in gifs:
        size = gif.stat().st_size
        total_gif_bytes += size
        with Image.open(gif) as im:
            nf = getattr(im, "n_frames", 1)
            loop = im.info.get("loop", -1)
            w, h = im.size
        print(f"  - {gif.name:24s} {w:4d}x{h:<4d}  {nf:2d} frames  loop={loop}  {size / 1024:7.1f} KB")
        if nf <= 1:
            errors.append(f"{gif.name}: is not animated (n_frames={nf})")
        if loop != 0:
            errors.append(f"{gif.name}: does not loop infinitely (loop={loop})")
        if size > 4 * 1024 * 1024:
            errors.append(f"{gif.name}: exceeds 4 MB budget ({size / (1024 * 1024):.2f} MB)")
    print(f"TOTAL GIF SIZE: {total_gif_bytes / (1024 * 1024):.2f} MB across {len(gifs)} GIFs")

    # 4. Validate README.md
    if not README.exists():
        errors.append("Missing README.md")
    else:
        text = README.read_text(encoding="utf-8")
        low = text.lower()
        for tok in FORBIDDEN_README_TOKENS:
            if tok in low:
                errors.append(f"README.md contains forbidden/leftover token: {tok!r}")
        local_refs = sorted(set(re.findall(r'src=["\'](\.?/?assets/[^"\']+)["\']', text)))
        for ref in local_refs:
            clean = ref.lstrip("./")
            if not (ROOT / clean).exists():
                errors.append(f"README.md references missing asset: {ref}")
        hrefs = re.findall(r'href=["\']([^"\']*)["\']', text)
        for h in hrefs:
            if not h or h == "#":
                errors.append(f"README.md contains invalid/empty href: {h!r}")
        for link in REQUIRED_LINKS:
            if link not in text:
                errors.append(f"README.md missing required link: {link}")
        print(f"Verified Roblox profile: {len(svgs)} SVGs | {len(gifs)} GIFs | {len(local_refs)} README refs | {len(hrefs)} HTML links")

    if errors:
        print("\nFAILURES:")
        for e in errors:
            print(f"  - {e}")
        return 1
    print("ALL ROBLOX PROFILE CHECKS PASSED.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
