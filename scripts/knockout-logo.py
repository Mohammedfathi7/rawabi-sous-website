from pathlib import Path
from PIL import Image

src = Path(r"D:\rawabi-sous-next\public\brand\rawabi-sous-logo.jpg")
out = Path(r"D:\rawabi-sous-next\public\brand\rawabi-sous-logo.png")
mark = Path(r"D:\rawabi-sous-next\public\brand\rawabi-sous-mark.png")

im = Image.open(src).convert("RGBA")
w, h = im.size
print("size", w, h)
px = im.load()
print("corners", px[0, 0], px[w - 1, 0], px[0, h - 1], px[w // 2, 2])

# Knock out near-black while keeping colored glow and icon fills.
# Alpha from how far the pixel is from pure black, boosted for chromatic pixels.
out_px = []
for y in range(h):
    for x in range(w):
        r, g, b, _ = px[x, y]
        mx = max(r, g, b)
        mn = min(r, g, b)
        chroma = mx - mn
        # Keep strongly colored pixels (mint glow, icons) even if dark-ish.
        if chroma > 18 and mx >= 28:
            a = 255
        elif mx <= 10:
            a = 0
        elif mx <= 28:
            a = int(255 * (mx - 10) / 18)
        else:
            a = 255
        out_px.append((r, g, b, a))

rgba = Image.new("RGBA", (w, h))
rgba.putdata(out_px)

# Crop to non-transparent content with a small margin.
bbox = rgba.getbbox()
print("bbox", bbox)
if bbox:
    pad = 8
    l = max(0, bbox[0] - pad)
    t = max(0, bbox[1] - pad)
    r = min(w, bbox[2] + pad)
    b = min(h, bbox[3] + pad)
    cropped = rgba.crop((l, t, r, b))
else:
    cropped = rgba

cropped.save(out, "PNG", optimize=True)
print("saved", out, cropped.size)

# Symbol-only crop: top portion of the artwork (the network globe).
cw, ch = cropped.size
# Globe occupies roughly the top 62% of the cropped lockup.
symbol = cropped.crop((0, 0, cw, int(ch * 0.62)))
sb = symbol.getbbox()
if sb:
    symbol = symbol.crop(sb)
symbol.save(mark, "PNG", optimize=True)
print("saved", mark, symbol.size)
