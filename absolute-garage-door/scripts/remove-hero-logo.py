"""Remove the logo that was composited onto the top-left of the supplied hero image.
Sky is rebuilt from the surrounding sky; the eave is rebuilt by continuing its own lines."""
import sys, numpy as np, cv2
src, dst = sys.argv[1], sys.argv[2]
im = cv2.imread(src, cv2.IMREAD_COLOR)
H, W = im.shape[:2]
# logo outline, generous, in source pixels (1672x941)
poly = np.array([[52,176],[58,120],[72,72],[118,62],[150,40],[236,40],[250,78],[300,58],[330,60],[404,110],[404,122],[592,122],[592,150],[568,247],[240,251],[150,243],[80,228],[56,204]], np.int32)
M = np.zeros((H, W), np.uint8); cv2.fillPoly(M, [poly], 255)
M = cv2.dilate(M, np.ones((9, 9), np.uint8))
yy, xx = np.mgrid[0:H, 0:W]
gray = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY).astype(np.float32)
pts = []
for y in list(range(6, 56, 3)) + list(range(256, 304, 3)):
    guess = 545 - 0.625 * y                  # rough position, read off the picture
    lo = int(guess) - 16
    row = cv2.GaussianBlur(gray[y - 1:y + 2, lo:lo + 34], (0, 0), 1.0).mean(0)
    pts.append((y, lo + int(np.argmax(np.diff(row)))))        # dark shingle line to pale fascia
pts = np.array(pts, np.float64)
slope, x_at0 = np.polyfit(pts[:, 0], pts[:, 1], 1)
y0 = 0; x_top = x_at0 - 3                    # step back from the fascia to the outside of the shingle line
print("eave slope", round(float(slope), 4), "edge x at y=0", round(float(x_top), 1))
edge = x_top + slope * (yy - y0)             # the roof's outer edge
R = (M > 0) & (xx >= edge - 5)               # eave and gable under the logo
stub = (yy > 60) & (yy < 132) & (xx > 428) & (xx < edge - 5)
M[stub] = 255
S = (M > 0) & ~R                             # sky under the logo
out = im.copy().astype(np.float32)

# 1. sky: a smooth fit to the clean sky around the logo, then Telea to carry cloud edges in
b, g, r = [im[..., i].astype(np.float32) for i in range(3)]
box = (xx < 640) & (yy < 300) & (M == 0) & (xx < edge - 24)
blue = box & (b > r + 45) & (b > g + 12) & (b > 150)          # sky, not cloud, not tree
A = np.stack([np.ones(blue.sum()), xx[blue], yy[blue], xx[blue] * yy[blue], xx[blue] ** 2, yy[blue] ** 2], 1).astype(np.float64)
P = np.stack([np.ones(H * W), xx.ravel(), yy.ravel(), (xx * yy).ravel(), xx.ravel() ** 2, yy.ravel() ** 2], 1).astype(np.float64)
sky = np.zeros_like(out)
for c in range(3):
    coef, *_ = np.linalg.lstsq(A, im[..., c][blue].astype(np.float64), rcond=None)
    sky[..., c] = (P @ coef).reshape(H, W)
tmp = im.copy(); tmp[R] = np.clip(sky[R], 0, 255).astype(np.uint8)
tel = cv2.inpaint(tmp, (S * 255).astype(np.uint8), 7, cv2.INPAINT_TELEA).astype(np.float32)
dist = cv2.distanceTransform((S * 255).astype(np.uint8), cv2.DIST_L2, 5)
w = np.clip(dist / 26.0, 0, 1)[..., None]    # near the rim keep Telea (clouds, tree tips), inside go to the clean fit
fill = tel * (1 - w) + sky * w
rng = np.random.default_rng(7)
fill += rng.normal(0, 1.1, fill.shape).astype(np.float32) * w      # a little grain so the patch is not flatter than the rest
out[S] = fill[S]
hard = stub | ((M > 0) & (xx >= edge - 26) & (xx < edge - 5))
out[hard] = (sky + rng.normal(0, 1.1, sky.shape))[hard]

# 2. eave: every line there runs along the roof edge, so carry pixels along that direction from both sides
d = np.array([slope, 1.0]); d /= np.linalg.norm(d)
known = (M == 0)
base = np.clip(out, 0, 255).astype(np.uint8)
ys, xs = np.nonzero(R)
for y, x in zip(ys, xs):
    acc = np.zeros(3); wt = 0.0
    for sgn in (1, -1):
        for t in range(1, 260):
            px, py = x + sgn * d[0] * t, y + sgn * d[1] * t
            ix, iy = int(round(px)), int(round(py))
            if not (0 <= ix < W and 0 <= iy < H): break
            if known[iy, ix]:
                # average a short run past the boundary so one noisy pixel is not smeared into a streak
                run = [base[min(max(int(round(py + sgn * d[1] * k)), 0), H - 1), min(max(int(round(px + sgn * d[0] * k)), 0), W - 1)] for k in range(0, 7)]
                acc += np.mean(run, 0) / t; wt += 1.0 / t
                break
    if wt: out[y, x] = acc / wt
res = np.clip(out, 0, 255).astype(np.uint8)
rs = np.random.default_rng(11)
cols = np.arange(140, 400)
lowf = np.interp(cols, np.arange(140, 401, 9), rs.uniform(3, 17, len(np.arange(140, 401, 9))))
for i, x in enumerate(cols):
    col = np.nonzero(M[:, x])[0]
    if not len(col): continue
    yb = col.max() + 1
    b_, g_, r_ = [int(v) for v in im[yb + 1, x]]
    if b_ - r_ > 30 and b_ > 140: continue                    # sky under the logo here, nothing to grow
    hgt = max(2.0, lowf[i] + rs.uniform(-3, 3))
    for k in range(1, int(hgt) + 3):
        a_ = np.clip(1 - k / hgt, 0, 1) ** 0.8
        src_px = im[min(yb + k, H - 1), x].astype(np.float32)
        if int(src_px[0]) - int(src_px[2]) > 30 and src_px[0] > 140: a_ *= 0.15      # a gap in the foliage stays a gap
        res[yb - k, x] = np.clip(src_px * a_ + sky[yb - k, x] * (1 - a_), 0, 255)
# 3. soften the seam
seam = cv2.dilate(M, np.ones((7, 7), np.uint8)) - cv2.erode(M, np.ones((7, 7), np.uint8))
blur = cv2.GaussianBlur(res, (0, 0), 1.6)
res[seam > 0] = blur[seam > 0]
cv2.imwrite(dst, res, [cv2.IMWRITE_PNG_COMPRESSION, 6] if dst.endswith(".png") else [cv2.IMWRITE_JPEG_QUALITY, 96])
print("wrote", dst, res.shape)
