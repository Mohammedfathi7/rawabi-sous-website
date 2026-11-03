from PIL import Image
im = Image.open(r"D:\rawabi-sous-next\public\brand\rawabi-sous-logo.png")
print("mode", im.mode, "size", im.size)
px = im.load()
w, h = im.size
for pt in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1), (2, 2), (w // 2, 2)]:
    print("corner", pt, px[pt])
# alpha histogram
a = im.split()[-1]
hist = a.histogram()
print("alpha0", hist[0], "alpha255", hist[255], "mid", sum(hist[1:255]), "total", w * h)
print("transparent percent", round(100 * hist[0] / (w * h), 1))
