"""Cut the display face down to what the site sets.

Mona Sans ships as one variable file with a width axis and the full weight
range. It is preloaded on every page and races the lead photograph on a
phone, so only the slice the site sets is kept: width 118, weights 600 to
800. The result is about 35KB.

  python3 scripts/make-display-font.py <mona-sans-latin-variable.woff2>

Source: the latin subset of Mona Sans from Google Fonts (SIL Open Font
License 1.1, GitHub). Needs fonttools and brotli."""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

src = sys.argv[1]
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "src", "fonts", "mona-wide.woff2")
os.makedirs(os.path.dirname(out), exist_ok=True)
font = TTFont(src)
axes = {a.axisTag: (a.minValue, a.defaultValue, a.maxValue) for a in font["fvar"].axes}
print("source axes:", axes, "glyphs:", len(font.getGlyphOrder()))
inst = instantiateVariableFont(font, {"wdth": 118, "wght": (600, 800)})
inst.flavor = "woff2"
inst.save(out)
print("wrote", os.path.relpath(out), os.path.getsize(out) // 1024, "KB (from", os.path.getsize(src) // 1024, "KB)")
