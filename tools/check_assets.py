#!/usr/bin/env python3
"""素材檢查：比對 04 素材對照表、js/assets.js 與 assets/ 實際檔案。

使用方式（在專案根目錄執行）：
    python3 tools/check_assets.py
"""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TABLE_RE = re.compile(r"^\|\s*`(\w+)`\s*\|\s*`([^`]+)`\s*\|")
REG_RE = re.compile(r"^\s{4}(\w+):\s*\{\s*$")
FILE_RE = re.compile(r"file:\s*'assets/([^']+)'")


def main():
    src04 = next((ROOT / n for n in ["docs/04.md", "docs/04_素材對照表.md", "04.md", "04_素材對照表.md"] if (ROOT / n).exists()), None)
    if not src04:
        sys.exit("找不到 04 素材對照表。")
    table = {}
    for line in src04.read_text(encoding="utf-8").splitlines():
        m = TABLE_RE.match(line)
        if m:
            table[m.group(1)] = m.group(2)

    js = (ROOT / "js" / "assets.js").read_text(encoding="utf-8")
    reg, key = {}, None
    for line in js.splitlines():
        m = REG_RE.match(line)
        if m:
            key = m.group(1)
        m = FILE_RE.search(line)
        if m and key:
            reg[key] = m.group(1)

    problems = 0
    print(f"04 素材表 {len(table)} 筆，assets.js 登記 {len(reg)} 筆。\n")
    for k, f in table.items():
        exists = (ROOT / "assets" / f).exists()
        web = (ROOT / "assets" / "web" / f).exists()
        mark = "OK " if exists and reg.get(k) == f else "!! "
        note = []
        if not exists:
            note.append("assets/ 缺檔")
        if reg.get(k) != f:
            note.append(f"assets.js 登記為 {reg.get(k)}")
        if not web:
            note.append("無網頁壓縮版（會改用原檔）")
        if mark == "!! ":
            problems += 1
        print(f"{mark}{k:16} {f:28} {'；'.join(note)}")
    extra = sorted(p.name for p in (ROOT / "assets").iterdir() if p.is_file() and p.name not in table.values() and not p.name.startswith("."))
    if extra:
        print("\n04 未列出的檔案：", "、".join(extra))
    print("\n結果：" + ("全部一致。" if not problems else f"{problems} 筆需要處理。"))
    sys.exit(1 if problems else 0)


if __name__ == "__main__":
    main()
