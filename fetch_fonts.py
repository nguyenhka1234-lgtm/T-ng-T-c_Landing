"""Tải font brand (Google Fonts, giấy phép OFL) và nhúng base64 vào fonts.css để trang chạy offline bằng file://.

  py -I tools/fetch_fonts.py assets/fonts assets/css/fonts.css

- Archivo 800 Italic (tiêu đề) và Be Vietnam Pro 400/500/600/700 (thân), bộ ký tự latin, latin-ext, vietnamese.
- Chỉ đọc CSS trả về bằng biểu thức chính quy, không chạy gì từ file tải về.
"""
import base64
import os
import re
import sys
import urllib.request

sys.stdout.reconfigure(encoding="utf-8")
out_dir, css_out = sys.argv[1], sys.argv[2]
os.makedirs(out_dir, exist_ok=True)

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36")
API = ("https://fonts.googleapis.com/css2?family=Archivo:ital,wght@1,800"
       "&family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap")
KEEP = {"latin", "latin-ext", "vietnamese"}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=40) as r:
        return r.read()


css = get(API).decode("utf-8")
blocks = re.findall(r"/\*\s*([\w-]+)\s*\*/\s*@font-face\s*\{([^}]*)\}", css)
faces, total = [], 0
for subset, body in blocks:
    if subset not in KEEP:
        continue
    fam = re.search(r"font-family:\s*'([^']+)'", body).group(1)
    style = re.search(r"font-style:\s*(\w+)", body).group(1)
    weight = re.search(r"font-weight:\s*(\d+)", body).group(1)
    src = re.search(r"url\((https://fonts\.gstatic\.com/[^)]+\.woff2)\)", body).group(1)
    urange = re.search(r"unicode-range:\s*([^;]+);", body).group(1).strip()
    data = get(src)
    if data[:4] != b"wOF2":
        sys.exit(f"Không phải WOFF2: {src}")
    name = f"{fam.replace(' ', '')}-{weight}{'i' if style == 'italic' else ''}-{subset}.woff2"
    with open(os.path.join(out_dir, name), "wb") as f:
        f.write(data)
    total += len(data)
    faces.append((fam, style, weight, urange, data, name))
    print(f"{name:42s} {len(data) / 1024:6.1f} KB")

lines = ["/* Font brand Tông Tốc: Archivo 800 Italic và Be Vietnam Pro (Google Fonts, SIL Open Font License).",
         "   Nhúng base64 để trang mở bằng file:// vẫn hiện đúng font. Sinh bằng tools/fetch_fonts.py. */"]
for fam, style, weight, urange, data, name in faces:
    b64 = base64.b64encode(data).decode("ascii")
    lines.append(
        "@font-face { font-family: '%s'; font-style: %s; font-weight: %s; font-display: swap; "
        "src: url(data:font/woff2;base64,%s) format('woff2'); unicode-range: %s; }"
        % (fam, style, weight, b64, urange))
with open(css_out, "w", encoding="utf-8") as f:
    f.write("\n".join(lines) + "\n")
print(f"{len(faces)} file, tổng {total / 1024:.1f} KB, fonts.css {os.path.getsize(css_out) / 1024:.1f} KB")
