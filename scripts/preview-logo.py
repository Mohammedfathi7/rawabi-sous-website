from PIL import Image

logo = Image.open(r"D:\rawabi-sous-next\public\brand\rawabi-sous-logo.png").convert("RGBA")
mark = Image.open(r"D:\rawabi-sous-next\public\brand\rawabi-sous-mark.png").convert("RGBA")

def board(color, size, img, scale_h):
    ratio = img.width / img.height
    nh = scale_h
    nw = int(nh * ratio)
    resized = img.resize((nw, nh), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", size, color)
    x = 24
    y = (size[1] - nh) // 2
    canvas.alpha_composite(resized, (x, y))
    return canvas.convert("RGB")

# Header-like strip on site bg and on a gray that would reveal a black box
header_bg = (16, 16, 16)
odd_bg = (48, 48, 56)
board(header_bg, (900, 84), logo, 68).save(r"D:\rawabi-sous-next\scripts\preview-header-dark.png")
board(odd_bg, (900, 84), logo, 68).save(r"D:\rawabi-sous-next\scripts\preview-header-gray.png")
board(header_bg, (400, 84), mark, 48).save(r"D:\rawabi-sous-next\scripts\preview-mobile-dark.png")
print("previews written")
