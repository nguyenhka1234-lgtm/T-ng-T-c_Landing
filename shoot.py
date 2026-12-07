"""Chụp màn hình trang slide bằng Chrome headless và xuất PDF dự phòng.

  py -I tools/shoot.py stage shots/stage-1920 1920 1080 [1 2 3 ...]   # chụp từng slide (#s1..#s20) ở chế độ trình chiếu
  py -I tools/shoot.py page  shots/flow-390.png 390 16000 [s11]        # chụp trang cuộn dọc, tùy chọn bắt đầu từ slide 11
  py -I tools/shoot.py pdf   shots/TongToc-Slides.pdf                  # PDF mỗi slide một trang 16:9 (index.html?print)

Dựa trên scripts/shot.py của skill landing-page. Mỗi lần chạy dùng một hồ sơ Chrome tạm, không đụng trình duyệt đang mở.
"""
import os
import pathlib
import subprocess
import sys
import tempfile

sys.stdout.reconfigure(encoding="utf-8")
CHROMES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
]
ROOT = pathlib.Path(__file__).resolve().parent.parent
INDEX = (ROOT / "index.html").resolve()
EXE = next((c for c in CHROMES if os.path.exists(c)), None)
if not EXE:
    sys.exit("Không tìm thấy Chrome hoặc Edge.")


def run(args, url):
    with tempfile.TemporaryDirectory() as prof:
        subprocess.run(
            [EXE, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
             "--no-default-browser-check", f"--user-data-dir={prof}", "--virtual-time-budget=4000", *args, url],
            capture_output=True, timeout=120)


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    kind, out = sys.argv[1], pathlib.Path(sys.argv[2]).resolve()
    if kind == "stage":
        w, h = int(sys.argv[3]), int(sys.argv[4])
        which = [int(x) for x in sys.argv[5:]] or list(range(1, 21))
        out.mkdir(parents=True, exist_ok=True)
        for i in which:
            f = out / f"slide-{i:02d}.png"
            run([f"--screenshot={f}", f"--window-size={w},{h}"], INDEX.as_uri() + f"#s{i}")
            print(("OK " if f.exists() else "LỖI ") + str(f))
    elif kind == "page":
        w, h = int(sys.argv[3]), int(sys.argv[4])
        start = sys.argv[5] if len(sys.argv) > 5 else ""           # vd s11: bắt đầu chụp từ slide 11
        out.parent.mkdir(parents=True, exist_ok=True)
        run([f"--screenshot={out}", f"--window-size={w},{h}"], INDEX.as_uri() + (f"#{start}" if start else ""))
        print(("OK " if out.exists() else "LỖI ") + str(out))
    elif kind == "pdf":
        out.parent.mkdir(parents=True, exist_ok=True)
        run([f"--print-to-pdf={out}", "--no-pdf-header-footer"], INDEX.as_uri() + "?print")
        print(("OK " if out.exists() else "LỖI ") + str(out))
    else:
        sys.exit("Loại phải là stage, page hoặc pdf.")


main()
