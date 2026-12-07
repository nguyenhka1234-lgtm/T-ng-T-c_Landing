"""Đối chiếu mọi con số trên trang landing (index.html) với báo cáo và model Python (không bịa số liệu).

  py tools/check_numbers.py

- Quét: chữ hiển thị của 20 đoạn (hero, 18 đoạn nội dung, phần kết), phần ngoài đoạn (đầu chương, chân trang),
  ghi chú người nói, thuộc tính aria-label, alt, data-title, thẻ title và meta description.
  Bỏ qua công cụ người thuyết trình (đồng hồ, khung ghi chú) vì không phải nội dung.
- Nguồn 1: toàn bộ chữ của báo cáo bản tiếng Anh (đoạn văn và bảng).
- Nguồn 2: phase3_model.py và phase5_model.py (cùng nguồn số với báo cáo), cộng các bước trung gian của A-T-A-R tính từ đó.
- Nguồn 3: dữ liệu Gantt trong fig_gantt.py.
- Kiểm tra thêm: độ dài thanh hoặc vị trí chấm của biểu đồ (biến CSS) khớp con số in cạnh nó,
  và hai thước mốc (lộ trình theo tháng, giai đoạn IMC theo tuần) khớp các khoảng trong báo cáo.
Chạy không có -I vì cần import model trong thư mục source của báo cáo.
Bản slide cũ (slides.html) không còn được quét ở đây.
"""
import ast
import math
import pathlib
import re
import site
import sys

sys.stdout.reconfigure(encoding="utf-8")
sys.path.append(site.getusersitepackages())
ROOT = pathlib.Path(__file__).resolve().parent.parent
REPORT = ROOT.parent.parent / "_Bài làm" / "TongToc-Report"
SRC = REPORT / "source"
sys.path.insert(0, str(SRC))
import phase3_model as M   # noqa: E402
import phase5_model as P   # noqa: E402
from docx import Document  # noqa: E402

NUM = re.compile(r"[−\-+~]?\d[\d,]*(?:\.\d+)?")


def norm(tok):
    t = tok.replace("~", "").replace("+", "").replace("−", "-").replace(",", "")
    return t.lstrip("-") if t not in ("-",) else t


# ---------- Nguồn 1: chữ của báo cáo
doc = Document(str(REPORT / "PM_TongToc-Part1-3-Report_2026-11-08.docx"))
parts = [p.text for p in doc.paragraphs]
for t in doc.tables:
    for row in t.rows:
        for c in row.cells:
            parts.append(c.text)
report_text = "\n".join(parts)
report_nums = {norm(x) for x in NUM.findall(report_text)}

# ---------- Nguồn 2: model
model = set()
def add(x, nd=(0, 1, 2)):
    for d in nd:
        v = round(x, d)
        model.add(norm(f"{v:,.{d}f}"))
for v in [P.Y1, P.PRE, P.LAUNCH, P.CM, P.NPV, P.CF1, P.CONTRIB1, P.BREAKEVEN, P.MKT, P.OPS, P.FIXED, P.RESERVE,
          P.IMC_LAUNCH, sum(P.MT_BUDGET), P.MT_LOT_TOTAL, P.LAUNCH_LOT, P.SENS_AW20, P.CONTRIB_T6, P.CONTRIB_T6_ALERT,
          P.NEW_CUST, P.T * 100, P.R * 100, 1 + P.R, P.ROMI * 100, P.CAC, P.MKT_PER_PAIR, P.GM * 100, *P.MT_LOT, *P.MT_SALE]:
    add(v)
add(round(P.CAC, -3)); add(round(P.MKT_PER_PAIR, -3))
aw = M.TARGET[0] * M.AW[0]
tr = aw * P.T
av = tr * M.AV[0]
for v in (M.TARGET[0], aw, tr, av, av * (1 + P.R)):          # các bước A-T-A-R năm 1
    add(v)
model.add(norm(f"{M.TARGET[0]:,}"))

# ---------- Số không phải dữ liệu báo cáo
# 01–06 số chương, 01–03 ý rút ra, 1–6 phím chương, 1–12 nhãn tháng của Gantt, 20 phút trình bày,
# 3.5 là số mục của báo cáo (Section 3.5.1), MSSV của thành viên
page = (ROOT / "index.html").read_text(encoding="utf-8")
ids = set(re.findall(r"<span>(\d{8})</span>", page))
# 3.0–4.5 là nhãn trục của biểu đồ khoảng cách Goya, 9/3/1 là thang điểm quan hệ của House of Quality
layout = {f"{i:02d}" for i in range(1, 21)} | {str(i) for i in range(1, 21)} | {"3.5", "3.0", "4.0", "4.5"}

problems, total, counts = [], 0, {}


def text_of(fragment):
    fragment = re.sub(r"<(script|style)\b.*?</\1>", " ", fragment, flags=re.S)
    t = re.sub(r"<[^>]+>", " ", fragment)
    return t.replace("&amp;", "&").replace("&nbsp;", " ")


def scan(where, text, kind):
    global total
    for tok in NUM.findall(text):
        n = norm(tok)
        if not n or n in ids:
            continue
        total += 1
        counts[kind] = counts.get(kind, 0) + 1
        if n in report_nums or n in model or n in layout:
            continue
        problems.append(f"{where}: {tok}")


# ---------- Quét từng đoạn (section có data-beat), tách ghi chú người nói
body_html = re.search(r"<body\b.*?</body>", page, flags=re.S).group(0)
body_html = re.sub(r'<aside class="notes-panel".*?</aside>|<div class="timer".*?</div>|<p class="visually-hidden" id="live".*?</p>|<script\b.*?</script>', " ", body_html, flags=re.S)
beats = 0
for m in re.finditer(r"<section\b([^>]*)>(.*?)</section>", body_html, flags=re.S):
    attrs, body = m.group(1), m.group(2)
    if "data-beat" not in attrs:
        continue
    beats += 1
    sid = re.search(r'id="([^"]+)"', attrs).group(1)
    notes = " ".join(re.findall(r'<aside class="notes">(.*?)</aside>', body, flags=re.S))
    scan(sid, text_of(re.sub(r'<aside class="notes">.*?</aside>', " ", body, flags=re.S)), "chữ trên trang")
    scan(f"{sid} (ghi chú)", text_of(notes), "ghi chú người nói")
outside = re.sub(r"<section\b[^>]*>.*?</section>", " ", body_html, flags=re.S)
scan("ngoài đoạn (đầu chương, chân trang)", text_of(outside), "chữ trên trang")
for name in ("aria-label", "alt", "data-title"):
    for v in re.findall(rf'\b{name}="([^"]*)"', page):
        scan(name, v, "thuộc tính")
scan("title", re.search(r"<title>(.*?)</title>", page, flags=re.S).group(1), "thuộc tính")
scan("meta description", re.search(r'<meta name="description" content="([^"]*)"', page).group(1), "thuộc tính")

html = re.sub(r"<aside class=\"notes\">.*?</aside>", " ", page, flags=re.S)

# ---------- Hai thước mốc: mốc bắt đầu liên tiếp phải khớp các khoảng trong báo cáo
def ranges(starts, end):
    return [(s, (starts[i + 1] - 1) if i + 1 < len(starts) else end) for i, s in enumerate(starts)]


months = [int(x) for x in re.findall(r'<span class="journey__m">Month (\d+)</span>', html)]
m_end = int(re.search(r'<span class="journey__stop">Month (\d+)</span>', html).group(1))
weeks = [int(x) for x in re.findall(r'<span class="phase__w">Week (\d+)</span>', html)]
w_end = int(re.search(r'<p class="phase__stop">Week (\d+)</p>', html).group(1))
for label, rs in (("lộ trình tháng", ranges(months, m_end)), ("giai đoạn IMC", ranges(weeks, w_end))):
    for s, e in rs:
        if not re.search(rf"(?<!\d){s}\s*[–\-]\s*{e}(?!\d)", report_text):
            problems.append(f"{label}: khoảng {s}–{e} không có trong báo cáo")
    print(f"{label}: " + ", ".join(f"{s}–{e}" for s, e in rs))

# ---------- Biến CSS của biểu đồ khớp con số in cạnh nó
def fnum(s):
    return float(norm(s))

pairs = [
    (r'class="bar[^"]*" style="--v:([\d.]+)".*?<span class="bar__val">([\d.]+)</span>', "thanh điểm"),
    (r'class="dp" style="--v:([\d.]+)".*?<b>([\d.]+)</b>', "chấm"),
    (r'npv__bar--pos" style="--v:([\d.]+)".*?npv__v">\+([\d.]+)<', "NPV dương"),
    (r'npv__bar--neg" style="--a:([\d.]+)".*?npv__v">−([\d.]+)<', "NPV âm"),
    (r'class="seg seg--\d" style="--v:(\d+)"', None),
]
covered = []
for pat, label in pairs[:4]:
    found = re.findall(pat, html, flags=re.S)
    covered.append(f"{label} {len(found)}")
    for a, b in found:
        if abs(float(a) - float(b)) > 1e-9:
            problems.append(f"{label}: biến {a} khác số in {b}")
segs = [int(x) for x in re.findall(r'class="seg seg--\d" style="--v:(\d+)"', html)]
labs = [int(b) for a, b in re.findall(r'<li style="--v:(\d+); --c:[^"]*"><b>(\d+)</b>', html)]
if segs != labs or sum(segs) != P.FIXED or segs != [sum(P.MT_BUDGET), P.IMC_LAUNCH, P.RESERVE, P.OPS]:
    problems.append(f"thanh ngân sách {segs} / nhãn {labs} / model {[sum(P.MT_BUDGET), P.IMC_LAUNCH, P.RESERVE, P.OPS]}")
for mx, p, t, plan, alert in re.findall(r'class="bl" style="--max:([\d.]+); --p:([\d.]+); --t:([\d.]+)".*?<b>Plan ([\d.]+)%?</b>alert below ([\d.]+)', html, flags=re.S):
    if float(p) != float(plan) or float(t) != float(alert):
        problems.append(f"bullet: biến {p}/{t} khác nhãn {plan}/{alert}")
z = re.search(r'class="npv" style="--z:([\d.]+); --span:([\d.]+)"', html)
if z:
    neg, pos = 815.7, 144.5
    if abs(float(z.group(1)) - neg / (neg + pos)) > 1e-3 or abs(float(z.group(2)) - (neg + pos)) > 1e-6:
        problems.append("trục NPV: --z hoặc --span sai")
lo, hi = math.log10(200_000), math.log10(8_000_000)
for price, pp in [(249_000, "0.0594"), (349_000, "0.1509"), (1_099_000, "0.4619"), (3_500_000, "0.7759"), (6_400_000, "0.9395")]:
    if abs((math.log10(price) - lo) / (hi - lo) - float(pp)) > 5e-4 or f"--p:{pp}" not in html:
        problems.append(f"thang giá: vị trí {pp} của {price} sai")

# ---------- House of Quality: importance = tổng (trọng số × 9/3/1) theo cột, khớp Bảng 40
hoq = re.search(r'<table class="hoq__m">(.*?)</table>', html, flags=re.S).group(1)
imp = [0.0] * 6
for w, cells in re.findall(r'<tr data-w="([\d.]+)">.*?</th><td class="hoq__w">[\d.]+</td>(.*?)</tr>', hoq, flags=re.S):
    tds = re.findall(r"<td>(.*?)</td>", cells)
    for k, td in enumerate(tds):
        r = re.search(r"rel--(\d)", td)
        if r:
            imp[k] += float(w) * int(r.group(1))
shown = re.findall(r'class="imp[^"]*" style="--v:([\d.]+)"><b>([\d.]+)</b>', hoq)
if len(shown) != 6:
    problems.append(f"HoQ: {len(shown)} cột importance")
for k, (v, b) in enumerate(shown):
    if f"{imp[k]:.1f}" != b or v != b:
        problems.append(f"HoQ cột {k + 1}: tính {imp[k]:.2f}, biến {v}, số in {b}")
gaps = re.findall(r'class="gap" style="--g:([\d.]+); --b:([\d.]+)".*?<b>−([\d.]+)</b><span class="visually-hidden">Goya ([\d.]+), Card B ([\d.]+)</span>', html, flags=re.S)
for g, b, d, g2, b2 in gaps:
    if g != g2 or b != b2 or abs(float(g) - float(b) - float(d)) > 1e-9:
        problems.append(f"Khoảng cách Goya: {g}/{b} lệch nhãn {g2}/{b2} hoặc hiệu {d}")
covered += [f"HoQ {len(shown)} cột importance", f"khoảng cách Goya {len(gaps)} hàng"]

# ---------- Nguồn 3: Gantt
gsrc = (SRC / "fig_gantt.py").read_text(encoding="utf-8")
tasks = ast.literal_eval(re.search(r"TASKS = (\[.*?\n\])", gsrc, flags=re.S).group(1))
bars = re.findall(r'class="g-bar(?: g-bar--(\d))?" style="--s:([\d.]+); --e:([\d.]+)"', html)
if len(bars) != len(tasks):
    problems.append(f"Gantt: {len(bars)} thanh, fig_gantt có {len(tasks)}")
for (grp, s, e), t in zip(bars, tasks):
    if float(s) != t[2] or float(e) != t[3] or int(grp or 0) != t[4]:
        problems.append(f"Gantt: {t[1]} lệch ({s}-{e}, nhóm {grp or 0})")
bls = re.findall(r'class="bl" style="--max', html)
covered += [f"ngân sách {len(segs)} đoạn", f"bullet {len(bls)}", f"thang giá 5 điểm", f"Gantt {len(bars)} thanh"]
print("Biểu đồ đã đối chiếu: " + ", ".join(covered) + ".")

print(f"Đã quét {total} con số trong {beats} đoạn và phần ngoài đoạn: " + ", ".join(f"{k} {v}" for k, v in counts.items()) + ".")
print("Không có số nào lệch hoặc không rõ nguồn." if not problems else "CẦN XEM:\n  " + "\n  ".join(problems))
