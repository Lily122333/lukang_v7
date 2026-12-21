#!/usr/bin/env python3
"""產生網頁用壓縮圖：assets/<檔名> → assets/web/<檔名>。

原始素材不修改、不改名、不覆寫；只另外寫出一份較小的 JPEG 給網頁載入，
加快手機開啟速度。網頁找不到壓縮版時，會自動改用原始檔。
需要 Pillow（pip install Pillow）。

使用方式（在專案根目錄執行）：
    python3 tools/make_web_images.py
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets"
OUT = SRC / "web"
MAX_SIDE = 1800
QUALITY = 82


def main():
    OUT.mkdir(exist_ok=True)
    for p in sorted(SRC.iterdir()):
        if not p.is_file() or p.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        dst = OUT / (p.stem + p.suffix)          # 與原檔同名，assets.js 只需改資料夾
        if dst.exists() and dst.stat().st_mtime >= p.stat().st_mtime:
            continue
        im = Image.open(p)
        im = im.convert("RGB")                   # 原檔有些是 PNG 內容，這裡統一輸出真正的 JPEG
        im.thumbnail((MAX_SIDE, MAX_SIDE))
        im.save(dst, "JPEG", quality=QUALITY, optimize=True, progressive=True)
        print(f"{p.name}: {p.stat().st_size // 1024} KB → {dst.stat().st_size // 1024} KB")
    print("完成。")


if __name__ == "__main__":
    main()
