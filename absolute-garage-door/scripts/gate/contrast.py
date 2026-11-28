"""Reads the pairs contrast.js shot and prints every style under AA.

The ink is NOT the median of the changed pixels: on thin type most changed
pixels are half-covered edges, so a median lands between ink and ground and
under-reads (it once failed #4a4a4a on white at 3.27:1 against a true 8.86).
Direction comes from the medians; the ink is the 4th or 96th percentile in
that direction; the ground is the median of the same pixels with the text
hidden."""
import json, os, sys
import numpy as np
from PIL import Image

d = sys.argv[1]
idx = json.load(open(os.path.join(d, "index.json")))

def lum(a):
    a = a.astype(np.float64) / 255.0
    a = np.where(a <= 0.04045, a / 12.92, ((a + 0.055) / 1.055) ** 2.4)
    return 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]

rows, skipped = [], 0
for t in idx:
    A = np.asarray(Image.open(os.path.join(d, f"{t['n']}-a.png")).convert("RGB"))
    B = np.asarray(Image.open(os.path.join(d, f"{t['n']}-b.png")).convert("RGB"))
    if A.shape != B.shape: skipped += 1; continue
    mask = (np.abs(A.astype(int) - B.astype(int)).max(axis=2) > 10)
    if mask.sum() < 40: skipped += 1; continue
    la, lb = lum(A)[mask], lum(B)[mask]
    ground = float(np.median(lb))
    ink = float(np.percentile(la, 4 if np.median(la) < np.median(lb) else 96))
    hi, lo = max(ink, ground), min(ink, ground)
    ratio = (hi + 0.05) / (lo + 0.05)
    large = t["px"] >= 24 or (t["px"] >= 18.66 and t["weight"] >= 700)
    rows.append((ratio, 3.0 if large else 4.5, t))

rows.sort(key=lambda r: r[0])
bad = [r for r in rows if r[0] < r[1]]
print(f"measured {len(rows)} text styles ({skipped} skipped: no glyph pixels changed)")
print("lowest eight:")
for ratio, need, t in rows[:8]:
    print(f"  {ratio:5.2f}:1 (needs {need})  {t['route']}@{t['w']}  {t['px']:.0f}px/{t['weight']}  [{t['band']}]  {t['text']!r}")
print("FAILURES:" if bad else "CONTRAST PASSED: nothing under AA")
for ratio, need, t in bad:
    print(f"  {ratio:5.2f}:1 < {need}  {t['route']}@{t['w']}  {t['px']:.0f}px/{t['weight']}  [{t['band']}]  {t['text']!r}  {t['sig']}")
sys.exit(1 if bad else 0)
