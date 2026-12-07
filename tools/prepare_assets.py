"""Chuẩn bị ảnh cho trang slide Tông Tốc. Chỉ đọc file gốc, ghi kết quả vào assets/img.

  py -I tools/prepare_assets.py "<thư mục Product Management>" "<thư mục figures của báo cáo>" assets/img [scratch_dir]

- Logo: tách nền trắng (hoặc đen) thành trong suốt bằng cách tách pha trộn với 2 màu đặc đo từ chính file logo.
  Hình và màu logo giữ nguyên.
- Ảnh dép: cắt từng góc nhìn, giữ nguyên nền trắng (brand kit: không cắt nền).
- Hình báo cáo: dùng lại Hình 6, 7, 9 (cắt, nén WebP).
"""
import os
import site
import sys

sys.path.append(site.getusersitepackages())   # numpy, Pillow cài ở user site (chạy với py -I)
sys.stdout.reconfigure(encoding="utf-8")
import numpy as np
from PIL import Image

SRC, FIG, OUT = sys.argv[1], sys.argv[2], sys.argv[3]
SCRATCH = sys.argv[4] if len(sys.argv) > 4 else None
os.makedirs(OUT, exist_ok=True)


def rgb(path):
    return np.asarray(Image.open(path).convert("RGB")).astype(np.float32) / 255.0


def box(mask, pad, h, w):
    ys, xs = np.where(mask)
    return (max(0, ys.min() - pad), min(h, ys.max() + pad + 1), max(0, xs.min() - pad), min(w, xs.max() + pad + 1))


def solid(px, cond):
    sel = px[cond(px)]
    return np.median(sel, axis=0)


def unblend(img, c1, c2):
    """img trên nền trắng, gồm 2 màu đặc c1, c2. Trả về (màu, alpha)."""
    w = np.ones(3, np.float32)
    A = np.stack([c1 - w, c2 - w], axis=1)          # 3x2
    P = np.linalg.pinv(A)                             # 2x3
    a = np.clip((img - w) @ P.T, 0, None)             # HxWx2
    s = a.sum(-1, keepdims=True)
    a = np.where(s > 1, a / np.maximum(s, 1e-6), a)
    alpha = np.clip(a.sum(-1), 0, 1)
    col = (a[..., :1] * c1 + a[..., 1:] * c2) / np.maximum(alpha[..., None], 1e-6)
    alpha = np.where(alpha < 0.03, 0, alpha)
    return col, alpha


def save_rgba(col, alpha, name, width):
    h, w = alpha.shape
    # Bỏ vạch chia 2 px giữa 4 bản logo trên tấm gốc: hàng hoặc cột phủ trên 90% chiều ngang/dọc.
    # Hàng chữ "TÔNG TỐC" chỉ phủ tối đa khoảng 56% nên không bị ảnh hưởng.
    alpha = alpha.copy()
    on = alpha > 0.15
    rows = np.where(on.mean(1) > 0.9)[0]
    cols = np.where(on.mean(0) > 0.9)[0]
    for r in rows:
        alpha[max(0, r - 2):r + 3, :] = 0
    for c in cols:
        alpha[:, max(0, c - 2):c + 3] = 0
    y0, y1, x0, x1 = box(alpha > 0.6, 14, h, w)       # chỉ giữ vùng quanh phần logo đậm
    keep = np.zeros_like(alpha, dtype=bool)
    keep[y0:y1, x0:x1] = True
    alpha = np.where(keep, alpha, 0)
    y0, y1, x0, x1 = box(alpha > 0.05, 10, h, w)
    arr = np.dstack([np.clip(col, 0, 1), alpha])[y0:y1, x0:x1]
    im = Image.fromarray((arr * 255 + 0.5).astype(np.uint8), "RGBA")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, name), optimize=True)
    print(f"{name:26s} {im.width}x{im.height}  {os.path.getsize(os.path.join(OUT, name)) / 1024:.0f} KB")
    return im


def save_photo(arr, name, width, quality=84):
    im = Image.fromarray((np.clip(arr, 0, 1) * 255 + 0.5).astype(np.uint8), "RGB")
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(os.path.join(OUT, name), "WEBP", quality=quality, method=6)
    c = np.asarray(im)[[0, 0, -1, -1], [0, -1, 0, -1]]
    print(f"{name:26s} {im.width}x{im.height}  {os.path.getsize(os.path.join(OUT, name)) / 1024:.0f} KB  góc {c.tolist()}")
    return im


def crop_content(img, region, pad, thr=0.93):
    y0, y1, x0, x1 = region
    sub = img[y0:y1, x0:x1]
    mask = sub.min(-1) < thr
    by0, by1, bx0, bx1 = box(mask, pad, *mask.shape)
    return sub[by0:by1, bx0:bx1]


# ---------------- Logo: bộ logo.png (4 bản, mỗi góc 1/4 ảnh)
sheet = rgb(os.path.join(SRC, "bộ logo.png"))
H, W, _ = sheet.shape
q = {"tl": sheet[:H // 2, :W // 2], "tr": sheet[:H // 2, W // 2:], "bl": sheet[H // 2:, :W // 2], "br": sheet[H // 2:, W // 2:]}
for k, v in q.items():
    border = np.concatenate([v[2, :], v[-3, :], v[:, 2], v[:, -3]]).mean(0)
    print(f"góc {k}: nền trung bình {np.round(border * 255).astype(int).tolist()}")

tr = q["tr"]
navy = solid(tr, lambda p: (p.max(-1) < 0.5) & (p[..., 2] > p[..., 0]))
lime = solid(tr, lambda p: (p[..., 1] > 0.75) & (p[..., 2] < 0.35))
print("màu đo từ logo: navy", np.round(navy * 255).astype(int).tolist(), "lime", np.round(lime * 255).astype(int).tolist())

col, al = unblend(tr, navy, lime)
save_rgba(col, al, "logo-lockup.png", 640)            # A: lockup chính (nền sáng)
col, al = unblend(q["tl"], navy, lime)
save_rgba(col, al, "logo-mark.png", 360)              # C: mark đơn
mark = Image.open(os.path.join(OUT, "logo-mark.png"))
for s in (64, 180):
    m = mark.copy()
    m.thumbnail((s, s), Image.LANCZOS)
    canvas = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    canvas.alpha_composite(m, ((s - m.width) // 2, (s - m.height) // 2))
    canvas.save(os.path.join(OUT, f"favicon-{s}.png"), optimize=True)
bl = q["bl"]                                          # B: lockup trắng trên nền đen
al = bl.mean(-1)
al = np.where(al < 0.03, 0, al)
save_rgba(np.ones_like(bl), al, "logo-lockup-white.png", 640)

# ---------------- Ảnh dép (giữ nền trắng)
bk = rgb(os.path.join(SRC, "brand-kit new.png"))
save_photo(crop_content(bk, (600, 1078, 140, 950), 28), "product-hero.webp", 1000)   # dừng trên dải 8 màu của trang bìa
sp1 = rgb(os.path.join(SRC, "sp1.webp"))
save_photo(crop_content(sp1, (30, 370, 20, 670), 24), "product-side.webp", 900)
save_photo(crop_content(sp1, (385, 725, 390, 915), 24), "product-34.webp", 900)
sp2 = rgb(os.path.join(SRC, "sp2.webp"))
save_photo(crop_content(sp2, (20, 840, 640, 1020), 24), "product-outsole.webp", 600)

# ---------------- Hình báo cáo (Hình 2 không dùng: nhãn trong ảnh là tiếng Việt, slide dùng tiếng Anh)
f6 =rgb(os.path.join(FIG, "nhom-phase4", "p4-01-prototype-cad.png"))
save_photo(f6, "fig6-cad.webp", 1100)
f7 = np.asarray(Image.open(os.path.join(FIG, "nhom-phase4", "p4-02-use-test.png")).convert("RGB")).astype(np.float32) / 255.0
save_photo(f7[:, 8:616], "fig7-use-test.webp", 640)                # ảnh đầu của Hình 7 (đường chạy ướt), bỏ mép ảnh bên cạnh
# Hình 7 có 3 ảnh ghép sát nhau: tìm ranh giới ở chỗ màu đổi đột ngột giữa hai cột liền kề
diff = np.abs(np.diff(f7.mean(0), axis=0)).sum(-1)
cut1 = 560 + int(np.argmax(diff[560:720]))
cut2 = 1200 + int(np.argmax(diff[1200:1360]))
print("Hình 7, ranh giới:", cut1, cut2)
for k, (a, b) in enumerate([(0, cut1 - 6), (cut1 + 8, cut2 - 6), (cut2 + 8, f7.shape[1])], 1):
    save_photo(f7[:, a:b], f"fig7-run-{k}.webp", 700)

# ---------- Ảnh bổ sung cho bản landing page (07/12/2026)
save_photo(crop_content(sp2, (20, 840, 120, 520), 24), "product-top.webp", 600)         # mặt trên: lót giày, không cọc xỏ ngón
save_photo(crop_content(sp1, (372, 552, 938, 1118), 6), "detail-logo.webp", 360)        # cận logo trên thân dép
save_photo(crop_content(sp1, (372, 552, 1120, 1302), 6), "detail-pivot.webp", 360)      # cận logo trên nắp chốt xoay
f9 = rgb(os.path.join(FIG, "nhom-phase4", "p4-04-packaging-box.png"))
save_photo(f9, "fig9-box.webp", 1100)
