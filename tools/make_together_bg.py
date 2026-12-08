"""Dựng ảnh nền tràn trang cho đoạn "With Tông Tốc" từ ảnh dép đạp nước (together-splash.webp).

  py -I tools/make_together_bg.py

- Bên trái: ảnh gốc, cắt bớt phần tất phía trên, giữ trọn dép và vũng nước.
- Bên phải: kéo giãn ngang dải nền ở mép phải ảnh thành vệt tốc độ, hoà mép nối bằng dải chuyển mềm.
- Không vẽ thêm chi tiết nào không có trong ảnh gốc.
"""
import pathlib
import sys

from PIL import Image, ImageFilter

sys.stdout.reconfigure(encoding="utf-8")
ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "img" / "together-splash.webp"
OUT = ROOT / "assets" / "img" / "together-wide.webp"

W, H = 2560, 1100
src = Image.open(SRC).convert("RGB")                 # 1155 x 1362
crop = src.crop((0, 150, src.width, 150 + 1170))      # bỏ phần tất phía trên, giữ đế và mặt nước
scale = H / crop.height
photo = crop.resize((round(crop.width * scale), H), Image.LANCZOS)
pw = photo.width

canvas = Image.new("RGB", (W, H))
# Nền nối dài: dải 160 px ở mép phải ảnh (bokeh phía trên, mặt nước phía dưới) kéo giãn ngang
# thành các vệt sáng như chuyển động tốc độ, làm mờ nhẹ cho mềm. Không còn hình dép trong phần nối.
strip = photo.crop((pw - 160, 0, pw, H))
fill = strip.resize((W - pw + 400, H), Image.BICUBIC).filter(ImageFilter.GaussianBlur(14))
canvas.paste(fill, (pw - 400, 0))
canvas.paste(photo.crop((0, 0, pw - 400, H)), (0, 0))

# Ảnh gốc đè lên, mép phải hoà dần vào nền mờ trong 320 px
blend = 320
mask = Image.new("L", (pw, H), 255)
for i in range(blend):
    v = round(255 * (1 - i / blend) ** 1.4)
    mask.paste(v, (pw - blend + i, 0, pw - blend + i + 1, H))
canvas.paste(photo, (0, 0), mask)

canvas.save(OUT, "WEBP", quality=80, method=6)
print("OK", OUT, canvas.size, f"ảnh gốc rộng {pw}px")
