"""Cut the display face down to what the site sets.

Saira ships as one variable file with a width axis and nine weights: 98KB,
preloaded on every page, racing the lead photograph on a phone. The site
only ever sets it at width 125 and weights 700 to 800, so this pins the
width and keeps that one slice of the weight axis.

  python3 scripts/make-display-font.py <saira-latin-variable.woff2>

Source: the latin subset next/font downloads from Google Fonts (Saira, SIL
Open Font License 1.1, Omnibus-Type). Needs fonttools and brotli."""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "fonts", "saira-wide.woff2")
os.makedirs(os.path.dirname(out), exist_ok=True)
font = TTFont(src)
axes = {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in font["fvar"].axes}
print("source axes:", axes, "glyphs:", len(font.getGlyphOrder()))
inst = instantiateVariableFont(font, {"wdth": 125, "wght": (700, 800)})
inst.flavor = "woff2"
inst.save(out)
print("wrote", os.path.relpath(out), os.path.getsize(out) // 1024, "KB (from", os.path.getsize(src) // 1024, "KB)")
