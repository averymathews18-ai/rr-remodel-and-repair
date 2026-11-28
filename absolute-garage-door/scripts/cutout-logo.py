"""Cut a logo off its white ground. Flood from the border, then un-multiply
the anti-aliased rim against white so no pale halo survives on charcoal."""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

src, dst = sys.argv[1], sys.argv[2]
im = np.asarray(Image.open(src).convert("RGB")).astype(np.float32)
h, w, _ = im.shape
mn = im.min(axis=2)
near_white = mn >= 238
lab, n = ndi.label(near_white)
border = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
bg = np.isin(lab, list(border))
# enclosed white islands (a gap the outline closes round) are ground too, if big and flat
sizes = ndi.sum(near_white, lab, index=np.arange(1, n + 1))
for i, s in enumerate(sizes, start=1):
    if i in border or s < 900: continue
    m = lab == i
    if im[m].std() < 3.0 and im[m].mean() > 250: bg |= m
alpha = np.where(bg, 0.0, 1.0).astype(np.float32)
band = ndi.binary_dilation(bg, iterations=3) & ~bg
a_band = 1.0 - mn / 255.0
alpha[band] = np.clip(a_band[band] * 1.15, 0, 1)
out = im.copy()
a3 = np.clip(alpha, 1e-3, 1)[..., None]
un = (im - (1 - a3) * 255.0) / a3
out[band] = np.clip(un[band], 0, 255)
rgba = np.dstack([out, alpha * 255]).astype(np.uint8)
ys, xs = np.where(alpha > 0.02)
pad = 6
box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad, w), min(ys.max() + pad, h))
res = Image.fromarray(rgba, "RGBA").crop(box)
res.save(dst)
print(dst, res.size, "bg%%=%.1f" % (100 * bg.mean()))
