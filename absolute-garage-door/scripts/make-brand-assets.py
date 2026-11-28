"""Favicons and the Open Graph card, composited from the supplied artwork.
Nothing here is generated: the knight and the lockup are the client's own
files, placed on the site's ink ground. Run after cutout-logo.py."""
import os, sys
from PIL import Image, ImageDraw

root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
INK = (16, 19, 22, 255)
GREEN = (94, 249, 3, 255)
knight = Image.open(os.path.join(root, "masters/brand/knight.png")).convert("RGBA")
logo = Image.open(os.path.join(root, "masters/brand/logo-horizontal.png")).convert("RGBA")

def icon(size, pad):
    bg = Image.new("RGBA", (size, size), INK)
    k = knight.copy(); k.thumbnail((size - 2 * pad, size - 2 * pad), Image.LANCZOS)
    bg.alpha_composite(k, ((size - k.width) // 2, (size - k.height) // 2))
    return bg.convert("RGB")

# the tab icon is fetched on every first visit: 96px and a 64-colour palette, not a 196KB poster
icon(96, 6).quantize(colors=64, method=Image.Quantize.MEDIANCUT).save(os.path.join(root, "src/app/icon.png"), optimize=True)
icon(180, 12).save(os.path.join(root, "src/app/apple-icon.png"))
icon(192, 13).save(os.path.join(root, "public/icon-192.png"))
icon(512, 34).save(os.path.join(root, "public/icon-512.png"))

# Open Graph 1200x630: lockup on ink at left, one real job on a leaning plate at right
W, H, TAN = 1200, 630, 0.3249
og = Image.new("RGBA", (W, H), INK)
photo = Image.open(os.path.join(root, "masters/photos/shop-carriage-doors.jpg")).convert("RGBA")
ph = H; pw = int(photo.width * ph / photo.height)
photo = photo.resize((pw, ph), Image.LANCZOS)
x0 = 640                                  # where the plate's bottom-left lands
run = int(H * TAN)
plate = Image.new("RGBA", (W, H), (0, 0, 0, 0))
plate.paste(photo, (W - pw + 150, 0))
mask = Image.new("L", (W, H), 0)
ImageDraw.Draw(mask).polygon([(x0 + run, 0), (W, 0), (W, H), (x0, H)], fill=255)
og.paste(plate, (0, 0), mask)
ImageDraw.Draw(og).polygon([(x0 + run - 9, 0), (x0 + run, 0), (x0, H), (x0 - 9, H)], fill=GREEN)
lg = logo.copy(); lg.thumbnail((600, 400), Image.LANCZOS)
og.alpha_composite(lg, (40, (H - lg.height) // 2))
og.convert("RGB").save(os.path.join(root, "public/og.jpg"), quality=88, optimize=True)
print("icons + og written")
