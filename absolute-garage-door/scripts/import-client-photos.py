"""Copy the client's own photographs (from absolutegaragedoormn.com) into
masters/photos under descriptive names. Pixels untouched except: EXIF
orientation applied, PNG -> JPEG, and the privacy/overlay crops listed."""
import sys, os
from PIL import Image, ImageOps
src, dst = sys.argv[1], sys.argv[2]
files = sorted(f for f in os.listdir(src) if f.lower().endswith((".jpg", ".jpeg", ".png")))
# index -> (name, crop box as fractions or None)
M = {
    22: ("shop-carriage-doors", None),
    38: ("garage-two-white-doors", None),
    8:  ("garage-two-white-doors-tall", None),
    15: ("commercial-white-door-snow", None),
    13: ("pole-barn-three-doors", None),
    17: ("shop-two-dark-doors", None),
    31: ("shop-wide-white-door", None),
    35: ("shop-grey-door", None),
    5:  ("commercial-door-four-windows", None),
    7:  ("commercial-dock-door", None),
    29: ("woodgrain-door-steel-building", None),
    27: ("walnut-door-brick", None),
    25: ("almond-raised-panel-door", None),
    33: ("brown-raised-panel-door", None),
    4:  ("spring-before", (0.10, 0.02, 1.00, 0.52)),   # crop off the baked-in BEFORE caption
    14: ("spring-after", (0.00, 0.00, 1.00, 0.80)),    # crop off the baked-in AFTER caption
    20: ("door-off-track", None),
    32: ("garage-interior-door-and-opener", None),
    28: ("view-out-open-shop-door", None),
    3:  ("tall-industrial-door", None),
    12: ("rolling-steel-door-bollards", None),
    36: ("rolling-steel-door-plant", None),
    37: ("rolling-steel-door-brick", None),
    6:  ("rolling-shutter", None),
    19: ("gate-operator", None),
    16: ("weather-seal-corner", None),
    30: ("weather-seal-door", (0.00, 0.00, 1.00, 0.93)),
    0:  ("alex-grondin-family", None),
}
os.makedirs(dst, exist_ok=True)
for i, (name, box) in M.items():
    im = ImageOps.exif_transpose(Image.open(os.path.join(src, files[i]))).convert("RGB")
    if box:
        w, h = im.size
        im = im.crop((int(box[0] * w), int(box[1] * h), int(box[2] * w), int(box[3] * h)))
    out = os.path.join(dst, name + ".jpg")
    im.save(out, quality=88, optimize=True)
    print(f"{i:>2} {files[i].split('__')[-1][:38]:<38} -> {name}.jpg {im.size} {os.path.getsize(out)//1024}K")
