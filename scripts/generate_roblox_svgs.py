"""Generate cohesive static Roblox-inspired SVG UI assets inside assets/roblox/.

All animations live in the 3D-rendered GIFs; these SVGs provide razor-sharp static
headers, dividers, skill inventory slots, achievement badges, live GitHub stats,
contribution baseplate grid, and multiplayer lobby join buttons.
"""

from __future__ import annotations

import datetime as dt
import html
import json
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CONFIG_DIR = ROOT / "config"
OUT_DIR = ROOT / "assets" / "roblox"
ROBLOX_CFG = CONFIG_DIR / "roblox.json"
SNAPSHOT_CFG = CONFIG_DIR / "telemetry-snapshot.json"

FONT_SANS = "'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
FONT_MONO = "'Cascadia Code', 'Fira Code', Consolas, monospace"
REDUCED_MOTION = "@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }"

LANG_COLORS = {
    "TypeScript": "#38BDF8",
    "Java": "#F5B700",
    "JavaScript": "#FACC15",
    "Python": "#00E096",
    "HTML": "#FF7A59",
    "CSS": "#A855F7",
    "PLpgSQL": "#60A5FA",
    "Batchfile": "#94A3B8",
    "Dockerfile": "#0EA5E9",
    "Procfile": "#64748B",
}


def esc(v: Any) -> str:
    return html.escape(str(v), quote=True)


def write_svg(name: str, body: str) -> Path:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    p = OUT_DIR / name
    p.write_text(body.strip() + "\n", encoding="utf-8")
    return p


def load_json(path: Path) -> dict[str, Any]:
    return json.loads(path.read_text(encoding="utf-8"))


# ---------------------------------------------------------------------------
# Divider & Section Headers
# ---------------------------------------------------------------------------
def build_divider() -> str:
    bricks = []
    colors = ["#00B06F", "#00A2FF", "#8B5CF6", "#F5B700"]
    for i in range(4):
        x_l = 392 - i * 44
        x_r = 540 + i * 44
        c = colors[i]
        op = 0.95 - i * 0.18
        bricks.append(f'<rect x="{x_l}" y="7" width="28" height="12" rx="3" fill="{c}" opacity="{op:.2f}"/>')
        bricks.append(f'<circle cx="{x_l + 8}" cy="13" r="2.2" fill="#FFFFFF" opacity="0.35"/>')
        bricks.append(f'<circle cx="{x_l + 20}" cy="13" r="2.2" fill="#FFFFFF" opacity="0.35"/>')
        bricks.append(f'<rect x="{x_r}" y="7" width="28" height="12" rx="3" fill="{c}" opacity="{op:.2f}"/>')
        bricks.append(f'<circle cx="{x_r + 8}" cy="13" r="2.2" fill="#FFFFFF" opacity="0.35"/>')
        bricks.append(f'<circle cx="{x_r + 20}" cy="13" r="2.2" fill="#FFFFFF" opacity="0.35"/>')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 26" width="960" height="26" role="presentation">
  <defs>
    <linearGradient id="dl" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#334155" stop-opacity="0"/>
      <stop offset="100%" stop-color="#00B06F" stop-opacity="0.85"/>
    </linearGradient>
    <linearGradient id="dr" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#00A2FF" stop-opacity="0.85"/>
      <stop offset="100%" stop-color="#334155" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <style>{REDUCED_MOTION}</style>
  <rect x="24" y="12" width="220" height="2.2" rx="1" fill="url(#dl)"/>
  <rect x="716" y="12" width="220" height="2.2" rx="1" fill="url(#dr)"/>
  {"".join(bricks)}
  <g transform="translate(480 13)">
    <polygon points="0,-10 10,0 0,10 -10,0" fill="#F5B700" stroke="#0F172A" stroke-width="2"/>
    <polygon points="0,-5 5,0 0,5 -5,0" fill="#FFF3B0"/>
  </g>
</svg>'''


def build_header(tag: str, title: str, subtitle: str, accent: str, icon_svg: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 58" width="960" height="58" role="img" aria-label="{esc(title)} — {esc(subtitle)}">
  <defs>
    <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#151B26"/>
      <stop offset="68%" stop-color="#1E2634"/>
      <stop offset="100%" stop-color="#151B26"/>
    </linearGradient>
    <linearGradient id="hbar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.14"/>
      <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <style>{REDUCED_MOTION}</style>
  <rect x="2" y="3" width="956" height="52" rx="12" fill="url(#hbg)" stroke="#334155" stroke-width="2"/>
  <rect x="4" y="5" width="952" height="20" rx="10" fill="url(#hbar)"/>
  <rect x="2" y="10" width="7" height="38" rx="3.5" fill="{accent}"/>
  <g transform="translate(26 11)">
    <rect x="0" y="0" width="36" height="36" rx="9" fill="#0F172A" stroke="{accent}" stroke-width="2"/>
    {icon_svg}
  </g>
  <text x="76" y="26" font-family="{FONT_SANS}" font-size="10.5" font-weight="800" fill="{accent}" letter-spacing="1.6">{esc(tag)}</text>
  <text x="76" y="45" font-family="{FONT_SANS}" font-size="19" font-weight="900" fill="#F8FAFC" letter-spacing="0.6">{esc(title)}</text>
  <rect x="734" y="16" width="206" height="26" rx="13" fill="#0F172A" stroke="{accent}" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="837" y="33" font-family="{FONT_MONO}" font-size="10.5" font-weight="700" fill="#CBD5E1" text-anchor="middle">{esc(subtitle)}</text>
</svg>'''


# ---------------------------------------------------------------------------
# Skill Inventory SVG (22 bespoke vector icons, zero fake percentages)
# ---------------------------------------------------------------------------
def skill_icon(name: str, accent: str) -> str:
    """Return a crisp 32x32 centered vector glyph representing each skill."""
    key = name.lower()
    if key == "java":
        return (
            f'<path d="M9 17h13v5a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5z" fill="{accent}"/>'
            '<path d="M22 18h2.5a2.5 2.5 0 0 1 0 5H22" fill="none" stroke="#FFF3B0" stroke-width="2.2"/>'
            '<path d="M12 13c0-2 2-2 2-4M17 13c0-2 2-2 2-4" fill="none" stroke="#FFF3B0" stroke-width="2" stroke-linecap="round"/>'
        )
    if key == "python":
        return (
            '<rect x="9" y="8" width="11" height="9" rx="3.5" fill="#38BDF8"/>'
            '<rect x="12" y="15" width="11" height="9" rx="3.5" fill="#F5B700"/>'
            '<circle cx="13" cy="11.5" r="1.3" fill="#0F172A"/>'
            '<circle cx="19" cy="20.5" r="1.3" fill="#0F172A"/>'
        )
    if key == "c":
        return (
            f'<polygon points="16,5 26,10.5 26,21.5 16,27 6,21.5 6,10.5" fill="none" stroke="{accent}" stroke-width="2.6"/>'
            '<text x="16" y="21" font-family="Arial Black, sans-serif" font-size="14" font-weight="900" fill="#F8FAFC" text-anchor="middle">C</text>'
        )
    if key == "javascript":
        return (
            '<rect x="6" y="6" width="20" height="20" rx="4" fill="#FACC15"/>'
            '<text x="17" y="22.5" font-family="Arial Black, sans-serif" font-size="11.5" font-weight="900" fill="#0F172A" text-anchor="middle">JS</text>'
        )
    if key == "sql":
        return (
            f'<ellipse cx="16" cy="9.5" rx="9" ry="3.8" fill="{accent}"/>'
            f'<path d="M7 9.5v13c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8v-13" fill="none" stroke="{accent}" stroke-width="2.3"/>'
            f'<path d="M7 16c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8" fill="none" stroke="#FFF3B0" stroke-width="1.8"/>'
        )
    if key == "r":
        return (
            f'<ellipse cx="16" cy="17" rx="10" ry="7.5" fill="none" stroke="{accent}" stroke-width="2.5"/>'
            '<text x="17" y="21.5" font-family="Arial Black, sans-serif" font-size="13" font-weight="900" fill="#F8FAFC" text-anchor="middle">R</text>'
        )
    if key == "html":
        return (
            '<polygon points="7,6 25,6 23,23 16,27 9,23" fill="#FF7A59"/>'
            '<text x="16" y="19.5" font-family="Arial Black, sans-serif" font-size="8.2" font-weight="900" fill="#FFFFFF" text-anchor="middle">&lt;/&gt;</text>'
        )
    if key == "css":
        return (
            '<polygon points="7,6 25,6 23,23 16,27 9,23" fill="#38BDF8"/>'
            '<text x="16" y="19.5" font-family="Arial Black, sans-serif" font-size="9" font-weight="900" fill="#0F172A" text-anchor="middle">#</text>'
        )
    if key == "react":
        return (
            '<circle cx="16" cy="16" r="2.6" fill="#38BDF8"/>'
            '<ellipse cx="16" cy="16" rx="11" ry="4.4" fill="none" stroke="#38BDF8" stroke-width="1.9"/>'
            '<ellipse cx="16" cy="16" rx="11" ry="4.4" fill="none" stroke="#38BDF8" stroke-width="1.9" transform="rotate(60 16 16)"/>'
            '<ellipse cx="16" cy="16" rx="11" ry="4.4" fill="none" stroke="#38BDF8" stroke-width="1.9" transform="rotate(-60 16 16)"/>'
        )
    if key == "typescript":
        return (
            '<rect x="6" y="6" width="20" height="20" rx="4" fill="#0EA5E9"/>'
            '<text x="16.5" y="22.5" font-family="Arial Black, sans-serif" font-size="11.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">TS</text>'
        )
    if key == "tailwind css":
        return (
            '<path d="M6 15c2-4 5-5 8-3s4 2 6-1c2 4-1 7-4 7s-4-2-6 1c-2-1-3-2.5-4-4z" fill="#38BDF8"/>'
            '<path d="M12 22c2-4 5-5 8-3s4 2 6-1c2 4-1 7-4 7s-4-2-6 1c-2-1-3-2.5-4-4z" fill="#7DD3FC" opacity="0.85"/>'
        )
    if key == "flask":
        return (
            f'<path d="M13 6h6v6l6 11a2 2 0 0 1-1.8 3H8.8A2 2 0 0 1 7 23l6-11z" fill="none" stroke="{accent}" stroke-width="2.2" stroke-linejoin="round"/>'
            f'<path d="M10.2 19h11.6l2.4 4.5a1 1 0 0 1-.9 1.5H8.7a1 1 0 0 1-.9-1.5z" fill="{accent}" opacity="0.7"/>'
        )
    if key == "spring boot":
        return (
            '<path d="M24 8C14 7 7 13 8 23c9 2 17-4 16-15z" fill="#00E096"/>'
            '<path d="M9 22c4-5 9-9 13-11" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>'
        )
    if key == "fastapi":
        return (
            '<circle cx="16" cy="16" r="10.5" fill="#00B06F"/>'
            '<polygon points="17.5,7 11,17 16,17 14.5,25 21,15 16,15" fill="#FFFFFF"/>'
        )
    if key == "rest apis":
        return (
            f'<rect x="6" y="10" width="8" height="12" rx="2" fill="{accent}"/>'
            '<rect x="18" y="10" width="8" height="12" rx="2" fill="#38BDF8"/>'
            '<path d="M14 13h4M14 19h4" stroke="#FFFFFF" stroke-width="2.2"/>'
        )
    if key == "mysql":
        return (
            f'<ellipse cx="16" cy="9" rx="9" ry="3.5" fill="#38BDF8"/>'
            f'<path d="M7 9v14c0 2 4 3.5 9 3.5s9-1.5 9-3.5V9" fill="none" stroke="#38BDF8" stroke-width="2.2"/>'
            f'<path d="M10 17c3-3 6 3 12-2" fill="none" stroke="{accent}" stroke-width="2.2" stroke-linecap="round"/>'
        )
    if key == "postgresql":
        return (
            '<polygon points="16,5 26,9 24,22 16,27 8,22 6,9" fill="#6366F1"/>'
            '<circle cx="16" cy="15.5" r="4.5" fill="none" stroke="#FFFFFF" stroke-width="2"/>'
            '<path d="M16 20v4" stroke="#FFFFFF" stroke-width="2"/>'
        )
    if key == "chromadb":
        return (
            '<polygon points="16,6 25,11 25,21 16,26 7,21 7,11" fill="#1E293B" stroke="#C084FC" stroke-width="2"/>'
            '<polygon points="16,6 25,11 16,16 7,11" fill="#C084FC"/>'
            '<polygon points="16,16 25,11 25,21 16,26" fill="#38BDF8"/>'
            '<polygon points="16,16 7,11 7,21 16,26" fill="#F5B700"/>'
        )
    if key == "git":
        return (
            '<line x1="11" y1="8" x2="11" y2="24" stroke="#FF7A59" stroke-width="2.6"/>'
            '<path d="M11 16c6 0 10-2 10-7" fill="none" stroke="#FF7A59" stroke-width="2.4"/>'
            '<circle cx="11" cy="8" r="2.8" fill="#FFF3B0"/>'
            '<circle cx="11" cy="24" r="2.8" fill="#FF7A59"/>'
            '<circle cx="21" cy="9" r="2.8" fill="#38BDF8"/>'
        )
    if key == "github":
        return (
            '<circle cx="16" cy="16" r="10.5" fill="#F8FAFC"/>'
            '<path d="M11.5 23v-3c-2.5.5-3-1-3-1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .3-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .8-.2 2.5.9a8.6 8.6 0 0 1 4.6 0c1.7-1.1 2.5-.9 2.5-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.7v3.3" fill="#0F172A"/>'
        )
    if key == "vs code":
        return (
            '<polygon points="7,12 22,5 26,8 26,24 22,27 7,20 11,16" fill="#0EA5E9"/>'
            '<polygon points="22,5 26,8 26,24 22,27" fill="#38BDF8"/>'
            '<polygon points="10,16 20,10 20,22" fill="#0F172A"/>'
        )
    if key == "intellij idea":
        return (
            '<rect x="6" y="6" width="20" height="20" rx="4" fill="#0F172A" stroke="#C084FC" stroke-width="2"/>'
            '<text x="15.5" y="19.5" font-family="Arial Black, sans-serif" font-size="11" font-weight="900" fill="#FFFFFF" text-anchor="middle">IJ</text>'
            '<rect x="9.5" y="22" width="10" height="2" rx="1" fill="#F5B700"/>'
        )
    return f'<rect x="8" y="8" width="16" height="16" rx="4" fill="{accent}"/>'


def build_inventory(cfg: dict[str, Any]) -> str:
    cats = cfg["inventory"]
    # Tabs bar
    tabs = [
        '<rect x="24" y="18" width="96" height="28" rx="8" fill="#00B06F"/>',
        f'<text x="72" y="36" font-family="{FONT_SANS}" font-size="11" font-weight="900" fill="#0F172A" text-anchor="middle">ALL ITEMS (22)</text>',
    ]
    tx = 130
    for c in cats:
        tw = max(92, len(c["title"]) * 8.5 + 32)
        tabs.append(f'<rect x="{tx}" y="18" width="{tw:.0f}" height="28" rx="8" fill="#1E2530" stroke="{c["accent"]}" stroke-width="1.5"/>')
        tabs.append(f'<circle cx="{tx + 14}" cy="32" r="4" fill="{c["accent"]}"/>')
        tabs.append(f'<text x="{tx + tw / 2 + 6:.0f}" y="36" font-family="{FONT_SANS}" font-size="10.5" font-weight="800" fill="#E2E8F0" text-anchor="middle">{esc(c["title"].upper())}</text>')
        tx += tw + 10

    # Category rows with glossy beveled Roblox inventory slots
    rows_svg = []
    cur_y = 66
    for c in cats:
        accent = c["accent"]
        items = c["items"]
        rows_svg.append(f'<rect x="24" y="{cur_y}" width="912" height="106" rx="12" fill="#191F29" stroke="#2D3748" stroke-width="1.5"/>')
        rows_svg.append(f'<rect x="24" y="{cur_y + 10}" width="5" height="86" rx="2.5" fill="{accent}"/>')
        rows_svg.append(f'<text x="42" y="{cur_y + 24}" font-family="{FONT_SANS}" font-size="12.5" font-weight="900" fill="#F8FAFC" letter-spacing="0.8">{esc(c["title"].upper())}</text>')
        rows_svg.append(f'<rect x="198" y="{cur_y + 10}" width="84" height="18" rx="9" fill="#0F172A" stroke="{accent}" stroke-width="1.2"/>')
        rows_svg.append(f'<text x="240" y="{cur_y + 22.5}" font-family="{FONT_MONO}" font-size="8.8" font-weight="700" fill="{accent}" text-anchor="middle">{esc(c["rarity"])}</text>')

        slot_w = 132
        slot_h = 58
        gap = 12
        sx = 42
        sy = cur_y + 36
        for item in items:
            rows_svg.append(f'<g transform="translate({sx} {sy})">')
            rows_svg.append(f'<rect x="0" y="0" width="{slot_w}" height="{slot_h}" rx="10" fill="#0F151F" stroke="{accent}" stroke-opacity="0.72" stroke-width="1.6"/>')
            rows_svg.append(f'<rect x="2" y="2" width="{slot_w - 4}" height="18" rx="8" fill="#FFFFFF" opacity="0.06"/>')
            # Rarity bottom bar glow
            rows_svg.append(f'<rect x="10" y="{slot_h - 5}" width="{slot_w - 20}" height="3.2" rx="1.6" fill="{accent}"/>')
            # Corner rarity gem dot
            rows_svg.append(f'<polygon points="{slot_w - 11},6 {slot_w - 6},11 {slot_w - 11},16 {slot_w - 16},11" fill="{accent}" opacity="0.88"/>')
            # Icon box
            rows_svg.append(f'<rect x="8" y="10" width="34" height="34" rx="7" fill="#1A2230" stroke="#334155" stroke-width="1"/>')
            rows_svg.append(f'<g transform="translate(9 11)">{skill_icon(item, accent)}</g>')
            # Skill label
            font_sz = 11.2 if len(item) <= 11 else 9.8
            rows_svg.append(f'<text x="48" y="31" font-family="{FONT_SANS}" font-size="{font_sz}" font-weight="800" fill="#F8FAFC">{esc(item)}</text>')
            rows_svg.append('</g>')
            sx += slot_w + gap
        cur_y += 118

    total_h = cur_y + 18
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 {total_h}" width="960" height="{total_h}" role="img" aria-label="Roblox-style developer inventory listing all 22 technical skills across Languages, Frontend, Backend, Databases, and Tools">
  <style>{REDUCED_MOTION}</style>
  <rect x="2" y="2" width="956" height="{total_h - 4}" rx="16" fill="#13171F" stroke="#334155" stroke-width="2"/>
  {"".join(tabs)}
  {"".join(rows_svg)}
  <text x="934" y="{total_h - 8}" font-family="{FONT_MONO}" font-size="9.5" fill="#64748B" text-anchor="end">COLORS INDICATE CATEGORY RARITY ACCENTS • NO SELF-RATED SCORES</text>
</svg>'''


# ---------------------------------------------------------------------------
# Achievements — Certifications Badges (exact 3 items)
# ---------------------------------------------------------------------------
def build_achievements(cfg: dict[str, Any]) -> str:
    cards = []
    cw = 294
    gap = 18
    x0 = 21
    for i, a in enumerate(cfg["achievements"]):
        x = x0 + i * (cw + gap)
        acc = a["accent"]
        sec = a["secondary"]
        if a["icon"] == "python":
            emblem = (
                '<rect x="17" y="16" width="18" height="14" rx="5" fill="#38BDF8"/>'
                '<rect x="23" y="27" width="18" height="14" rx="5" fill="#FFD84D"/>'
                '<circle cx="23" cy="21" r="2" fill="#0F172A"/>'
                '<circle cx="35" cy="36" r="2" fill="#0F172A"/>'
            )
        elif a["icon"] == "chart":
            emblem = (
                '<rect x="15" y="30" width="6" height="12" rx="1.5" fill="#38BDF8"/>'
                '<rect x="25" y="22" width="6" height="20" rx="1.5" fill="#00E096"/>'
                '<rect x="35" y="15" width="6" height="27" rx="1.5" fill="#FFD84D"/>'
                '<path d="M16 25 L28 16 L38 11" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>'
            )
        else:
            emblem = (
                '<line x1="21" y1="15" x2="21" y2="41" stroke="#FFFFFF" stroke-width="3.2"/>'
                '<path d="M21 28 C31 28 36 24 36 17" fill="none" stroke="#FFD84D" stroke-width="3"/>'
                '<circle cx="21" cy="15" r="4" fill="#00E096"/>'
                '<circle cx="21" cy="41" r="4" fill="#C084FC"/>'
                '<circle cx="36" cy="17" r="4" fill="#38BDF8"/>'
            )
        cards.append(f'''<g transform="translate({x} 16)">
    <rect x="0" y="0" width="{cw}" height="196" rx="14" fill="#181E29" stroke="{acc}" stroke-width="2"/>
    <rect x="2" y="2" width="{cw - 4}" height="46" rx="12" fill="#FFFFFF" opacity="0.05"/>
    <rect x="0" y="189" width="{cw}" height="7" rx="3.5" fill="{acc}"/>
    <g transform="translate({cw // 2 - 29} 20)">
      <polygon points="29,0 56,14 56,42 29,56 2,42 2,14" fill="#0F172A" stroke="{sec}" stroke-width="3"/>
      <polygon points="29,5 51,17 51,39 29,51 7,39 7,17" fill="{acc}" opacity="0.22"/>
      {emblem}
    </g>
    <text x="{cw // 2}" y="106" font-family="{FONT_SANS}" font-size="14.5" font-weight="900" fill="#F8FAFC" text-anchor="middle">{esc(a["title"])}</text>
    <text x="{cw // 2}" y="128" font-family="{FONT_SANS}" font-size="12.5" font-weight="700" fill="{sec}" text-anchor="middle">{esc(a["issuer"])}</text>
    <rect x="{cw // 2 - 76}" y="148" width="152" height="26" rx="13" fill="#0F172A" stroke="{acc}" stroke-width="1.5"/>
    <circle cx="{cw // 2 - 58}" cy="161" r="4" fill="{acc}"/>
    <text x="{cw // 2 + 8}" y="165" font-family="{FONT_MONO}" font-size="10" font-weight="800" fill="#E2E8F0" text-anchor="middle">BADGE UNLOCKED</text>
  </g>''')
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 228" width="960" height="228" role="img" aria-label="Achievement badges for Python Programming on Udemy, Deloitte Australia Data Analytics Job Simulation, and Git and GitHub Essentials">
  <style>{REDUCED_MOTION}</style>
  <rect x="2" y="2" width="956" height="224" rx="16" fill="#12161E" stroke="#334155" stroke-width="2"/>
  {"".join(cards)}
</svg>'''


# ---------------------------------------------------------------------------
# Player Statistics — Live GitHub REST API Dashboard
# ---------------------------------------------------------------------------
def build_player_stats(snap: dict[str, Any]) -> str:
    kpis = [
        ("PUBLIC REPOS", str(snap.get("public_repos", 0)), "#00A2FF"),
        ("FOLLOWERS", str(snap.get("followers", 0)), "#00E096"),
        ("FOLLOWING", str(snap.get("following", 0)), "#38BDF8"),
        ("COMMITS SAMPLED", str(snap.get("total_commits_sampled", 0)), "#F5B700"),
        ("STARS / FORKS", f'{snap.get("stars", 0)} / {snap.get("forks", 0)}', "#C084FC"),
        ("JOINED", str(snap.get("created_label", "OCT 2025")), "#FF7A59"),
    ]
    kpi_svg = []
    kw = 142
    gap = 12
    kx = 24
    for label, val, col in kpis:
        kpi_svg.append(f'<g transform="translate({kx} 52)">')
        kpi_svg.append(f'<rect x="0" y="0" width="{kw}" height="74" rx="11" fill="#1A212D" stroke="#2F3A4B" stroke-width="1.5"/>')
        kpi_svg.append(f'<rect x="12" y="0" width="{kw - 24}" height="4" rx="2" fill="{col}"/>')
        kpi_svg.append(f'<text x="{kw // 2}" y="27" font-family="{FONT_MONO}" font-size="9.5" font-weight="700" fill="#94A3B8" text-anchor="middle">{esc(label)}</text>')
        kpi_svg.append(f'<text x="{kw // 2}" y="56" font-family="{FONT_SANS}" font-size="23" font-weight="900" fill="#F8FAFC" text-anchor="middle">{esc(val)}</text>')
        kpi_svg.append('</g>')
        kx += kw + gap

    # Left panel: Byte-weighted Languages with segmented XP-style progress bars
    langs = snap.get("languages", {})
    total_bytes = max(1, sum(langs.values()))
    top_langs = sorted(langs.items(), key=lambda x: -x[1])[:6]
    lang_rows = []
    ly = 192
    bar_w = 278
    for name, bcount in top_langs:
        pct = (bcount / total_bytes) * 100
        col = LANG_COLORS.get(name, "#38BDF8")
        filled = max(4, round((pct / 100) * bar_w))
        lang_rows.append(f'<text x="42" y="{ly}" font-family="{FONT_SANS}" font-size="12" font-weight="800" fill="#E2E8F0">{esc(name)}</text>')
        lang_rows.append(f'<rect x="136" y="{ly - 11}" width="{bar_w}" height="14" rx="4" fill="#0F151F" stroke="#2D3748" stroke-width="1"/>')
        lang_rows.append(f'<rect x="136" y="{ly - 11}" width="{filled}" height="14" rx="4" fill="{col}"/>')
        # Subtle segmented ticks for Roblox game-bar feel
        for seg in range(1, 10):
            sx = 136 + (bar_w * seg) / 10
            lang_rows.append(f'<line x1="{sx:.1f}" y1="{ly - 11}" x2="{sx:.1f}" y2="{ly + 3}" stroke="#12161E" stroke-width="1.6"/>')
        lang_rows.append(f'<text x="466" y="{ly}" font-family="{FONT_MONO}" font-size="11.2" font-weight="700" fill="{col}" text-anchor="end">{pct:.1f}%</text>')
        ly += 27

    # Right panel: Top Repositories by Commits
    repo_c = snap.get("repo_commits", [])[:6]
    max_c = max((v for _, v in repo_c), default=1)
    repo_rows = []
    ry = 192
    r_bar_w = 185
    for rname, cnt in repo_c:
        disp = rname if len(rname) <= 22 else rname[:20] + ".."
        fill_w = max(6, round((cnt / max_c) * r_bar_w))
        repo_rows.append(f'<text x="518" y="{ry}" font-family="{FONT_MONO}" font-size="10.8" font-weight="700" fill="#E2E8F0">{esc(disp)}</text>')
        repo_rows.append(f'<rect x="692" y="{ry - 10}" width="{r_bar_w}" height="13" rx="4" fill="#0F151F" stroke="#2D3748" stroke-width="1"/>')
        repo_rows.append(f'<rect x="692" y="{ry - 10}" width="{fill_w}" height="13" rx="4" fill="#00E096"/>')
        repo_rows.append(f'<text x="916" y="{ry}" font-family="{FONT_MONO}" font-size="11" font-weight="800" fill="#39D98A" text-anchor="end">{cnt}</text>')
        ry += 27

    updated = snap.get("updated", "")
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 368" width="960" height="368" role="img" aria-label="GitHub player statistics dashboard showing {snap.get('public_repos',0)} public repos, {snap.get('total_commits_sampled',0)} sampled commits, and byte-weighted language breakdown">
  <style>{REDUCED_MOTION}</style>
  <rect x="2" y="2" width="956" height="364" rx="16" fill="#12161E" stroke="#334155" stroke-width="2"/>
  <rect x="24" y="16" width="8" height="22" rx="4" fill="#00E096"/>
  <text x="42" y="32" font-family="{FONT_SANS}" font-size="15" font-weight="900" fill="#F8FAFC" letter-spacing="0.8">LIVE GITHUB TELEMETRY</text>
  <text x="936" y="32" font-family="{FONT_MONO}" font-size="10" font-weight="700" fill="#94A3B8" text-anchor="end">SOURCE: GITHUB REST API • UPDATED {esc(updated)}</text>
  {"".join(kpi_svg)}
  <rect x="24" y="142" width="460" height="206" rx="13" fill="#181E29" stroke="#2D3748" stroke-width="1.5"/>
  <text x="42" y="168" font-family="{FONT_SANS}" font-size="12" font-weight="900" fill="#38BDF8" letter-spacing="1.0">MOST-USED LANGUAGES  (% OF CODE BYTES)</text>
  {"".join(lang_rows)}
  <rect x="500" y="142" width="436" height="206" rx="13" fill="#181E29" stroke="#2D3748" stroke-width="1.5"/>
  <text x="518" y="168" font-family="{FONT_SANS}" font-size="12" font-weight="900" fill="#00E096" letter-spacing="1.0">REPOSITORY COMMIT ACTIVITY  (SAMPLED)</text>
  {"".join(repo_rows)}
</svg>'''


# ---------------------------------------------------------------------------
# Contribution Baseplate Grid (53 weeks of real daily_counts)
# ---------------------------------------------------------------------------
def build_activity_blocks(snap: dict[str, Any]) -> str:
    daily: dict[str, int] = snap.get("daily_counts", {})
    # Anchor end date to updated snapshot date so calendar is deterministic
    try:
        end_date = dt.date.fromisoformat(str(snap.get("updated", "2027-01-01"))[:10])
    except ValueError:
        end_date = dt.date(2027, 1, 1)
    # Start on Sunday 52 weeks earlier
    start_date = end_date - dt.timedelta(days=52 * 7 + (end_date.weekday() + 1) % 7)

    cell = 13
    gap = 3.2
    step = cell + gap
    ox = 54
    oy = 56
    tiles = []
    month_labels = []
    last_m = None
    for w in range(53):
        for d in range(7):
            cur = start_date + dt.timedelta(days=w * 7 + d)
            if cur > end_date:
                continue
            ds = cur.isoformat()
            cnt = int(daily.get(ds, 0))
            if d == 0 and cur.month != last_m:
                month_labels.append(f'<text x="{ox + w * step:.1f}" y="46" font-family="{FONT_MONO}" font-size="9.5" fill="#94A3B8">{cur.strftime("%b").upper()}</text>')
                last_m = cur.month
            if cnt == 0:
                fill, stud = "#1E2634", "#2B3547"
            elif cnt <= 2:
                fill, stud = "#0E7490", "#38BDF8"
            elif cnt <= 4:
                fill, stud = "#00B06F", "#39D98A"
            elif cnt <= 7:
                fill, stud = "#8B5CF6", "#C084FC"
            else:
                fill, stud = "#F5B700", "#FFF3B0"
            tx = ox + w * step
            ty = oy + d * step
            tiles.append(f'<rect x="{tx:.1f}" y="{ty:.1f}" width="{cell}" height="{cell}" rx="3" fill="{fill}"/>')
            tiles.append(f'<circle cx="{tx + cell / 2:.1f}" cy="{ty + cell / 2:.1f}" r="2.6" fill="{stud}" opacity="{0.65 if cnt > 0 else 0.45}"/>')

    legend = [
        ("#1E2634", "0"),
        ("#0E7490", "1-2"),
        ("#00B06F", "3-4"),
        ("#8B5CF6", "5-7"),
        ("#F5B700", "8+"),
    ]
    leg_svg = []
    lx = 698
    for col, lbl in legend:
        leg_svg.append(f'<rect x="{lx}" y="176" width="12" height="12" rx="3" fill="{col}"/>')
        leg_svg.append(f'<text x="{lx + 16}" y="185.5" font-family="{FONT_MONO}" font-size="9" fill="#94A3B8">{lbl}</text>')
        lx += 48

    day_lbls = [(1, "MON"), (3, "WED"), (5, "FRI")]
    dl_svg = [f'<text x="44" y="{oy + r * step + 10:.1f}" font-family="{FONT_MONO}" font-size="8.5" fill="#64748B" text-anchor="end">{t}</text>' for r, t in day_lbls]

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 202" width="960" height="202" role="img" aria-label="53-week GitHub contribution baseplate grid for mirzaabuzarbaig">
  <style>{REDUCED_MOTION}</style>
  <rect x="2" y="2" width="956" height="198" rx="16" fill="#12161E" stroke="#334155" stroke-width="2"/>
  <text x="26" y="27" font-family="{FONT_SANS}" font-size="13.5" font-weight="900" fill="#F8FAFC" letter-spacing="0.8">CONTRIBUTION BASEPLATE  •  53-WEEK ACTIVITY MAP</text>
  <text x="934" y="27" font-family="{FONT_MONO}" font-size="9.5" fill="#94A3B8" text-anchor="end">{snap.get("total_commits_sampled", 0)} SAMPLED PUBLIC COMMITS</text>
  {"".join(month_labels)}
  {"".join(dl_svg)}
  {"".join(tiles)}
  <text x="26" y="186" font-family="{FONT_MONO}" font-size="9.2" fill="#64748B">EACH STUDDED TILE = PUBLIC COMMITS RECORDED ON THAT DATE (GITHUB REST API)</text>
  {"".join(leg_svg)}
</svg>'''


# ---------------------------------------------------------------------------
# Roblox Join / Lobby Action Buttons
# ---------------------------------------------------------------------------
def build_button(label: str, sub: str, bg_top: str, bg_bot: str, shadow: str, icon: str) -> str:
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 248 60" width="248" height="60" role="img" aria-label="{esc(label)} — {esc(sub)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{bg_top}"/>
      <stop offset="100%" stop-color="{bg_bot}"/>
    </linearGradient>
  </defs>
  <style>{REDUCED_MOTION}</style>
  <rect x="2" y="6" width="244" height="52" rx="14" fill="{shadow}"/>
  <rect x="2" y="2" width="244" height="51" rx="14" fill="url(#bg)" stroke="#0F172A" stroke-width="2.5"/>
  <rect x="6" y="5" width="236" height="19" rx="10" fill="#FFFFFF" opacity="0.22"/>
  <g transform="translate(20 12)">{icon}</g>
  <text x="64" y="27" font-family="{FONT_SANS}" font-size="14.5" font-weight="900" fill="#FFFFFF" letter-spacing="0.8">{esc(label)}</text>
  <text x="64" y="43" font-family="{FONT_MONO}" font-size="10.2" font-weight="700" fill="#E2F8EE">{esc(sub)}</text>
</svg>'''


def main() -> None:
    cfg = load_json(ROBLOX_CFG)
    snap = load_json(SNAPSHOT_CFG)

    write_svg("section-divider.svg", build_divider())

    headers = [
        ("header-profile.svg", "SECTION 01", "PLAYER PROFILE", "ABOUT ME", "#00E096",
         '<circle cx="18" cy="13" r="6" fill="#00E096"/><path d="M8 29c0-5.5 4.5-9 10-9s10 3.5 10 9" fill="#00E096"/>'),
        ("header-zones.svg", "SECTION 02", "MY DEVELOPMENT WORLD", "WHAT I DO", "#00A2FF",
         '<rect x="7" y="9" width="22" height="15" rx="3" fill="none" stroke="#00A2FF" stroke-width="2.4"/><line x1="12" y1="28" x2="24" y2="28" stroke="#00A2FF" stroke-width="2.4"/>'),
        ("header-projects.svg", "SECTION 03", "MY EXPERIENCES", "FEATURED BUILDS", "#F5B700",
         '<polygon points="14,10 27,18 14,26" fill="#F5B700"/>'),
        ("header-inventory.svg", "SECTION 04", "MY INVENTORY", "SKILL STACK", "#8B5CF6",
         '<rect x="8" y="10" width="9" height="9" rx="2" fill="#F5B700"/><rect x="19" y="10" width="9" height="9" rx="2" fill="#00A2FF"/><rect x="8" y="21" width="9" height="9" rx="2" fill="#00E096"/><rect x="19" y="21" width="9" height="9" rx="2" fill="#8B5CF6"/>'),
        ("header-journey.svg", "SECTION 05", "PLAYER JOURNEY", "EDUCATION", "#00B06F",
         '<circle cx="11" cy="24" r="4" fill="#F5B700"/><circle cx="25" cy="12" r="4" fill="#00E096"/><path d="M14 21L22 15" stroke="#FFFFFF" stroke-width="2.2"/>'),
        ("header-achievements.svg", "SECTION 06", "ACHIEVEMENTS", "CERTIFICATIONS", "#FFD84D",
         '<polygon points="18,7 21.5,14 29,15 23.5,20 25,28 18,24 11,28 12.5,20 7,15 14.5,14" fill="#FFD84D"/>'),
        ("header-stats.svg", "SECTION 07", "PLAYER STATISTICS", "GITHUB ACTIVITY", "#38BDF8",
         '<rect x="9" y="20" width="4.5" height="9" rx="1" fill="#00A2FF"/><rect x="16" y="13" width="4.5" height="16" rx="1" fill="#00E096"/><rect x="23" y="8" width="4.5" height="21" rx="1" fill="#F5B700"/>'),
        ("header-contact.svg", "SECTION 08", "JOIN MY WORLD", "MULTIPLAYER LOBBY", "#00E096",
         '<polygon points="18,7 28,18 18,29 8,18" fill="none" stroke="#00E096" stroke-width="2.4"/><circle cx="18" cy="18" r="4" fill="#FFD84D"/>'),
    ]
    for fname, tag, title, sub, acc, icon in headers:
        write_svg(fname, build_header(tag, title, sub, acc, icon))

    write_svg("inventory.svg", build_inventory(cfg))
    write_svg("achievements.svg", build_achievements(cfg))
    write_svg("player-stats.svg", build_player_stats(snap))
    write_svg("activity-blocks.svg", build_activity_blocks(snap))

    write_svg(
        "btn-github.svg",
        build_button(
            "JOIN ON GITHUB",
            "@mirzaabuzarbaig",
            "#10D084",
            "#00995C",
            "#005F39",
            '<polygon points="10,4 28,16 10,28" fill="#FFFFFF"/>',
        ),
    )
    write_svg(
        "btn-message.svg",
        build_button(
            "SAY HI / CONNECT",
            "Open a GitHub Issue",
            "#2BB8FF",
            "#0082CC",
            "#004C78",
            '<rect x="3" y="6" width="26" height="19" rx="4" fill="#FFFFFF"/><path d="M5 9l11 8 11-8" fill="none" stroke="#0082CC" stroke-width="2.4"/>',
        ),
    )

    print(f"Generated {len(list(OUT_DIR.glob('*.svg')))} Roblox SVG assets in {OUT_DIR}")


if __name__ == "__main__":
    main()
