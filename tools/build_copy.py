#!/usr/bin/env python3
"""由 03.md（史料與文案庫）產生 js/data/copy.generated.js。

用途：觀眾端正式文案一律以 03 為準。為避免人工複製時漏字或改字，
網站不手抄文案，而是由本工具逐字解析 03.md 後產生資料檔。

使用方式（在專案根目錄執行）：
    python3 tools/build_copy.py            # 重新產生 js/data/copy.generated.js
    python3 tools/build_copy.py --check    # 只檢查目前的資料檔是否與 03.md 一致

03.md 修改後，請重新執行一次本工具。
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_CANDIDATES = ["docs/03.md", "docs/03_史料與文案庫.md", "03.md", "03_史料與文案庫.md"]
OUT = ROOT / "js" / "data" / "copy.generated.js"

ENTRY_RE = re.compile(r"^###\s+`([A-Z0-9]+-\d+)`｜(.+?)\s*$")
CHAPTER_RE = re.compile(r"^##\s+(.+?)\s*$")
ITEM_RE = re.compile(r"^(\s*)(?:[*-]|(\d+)\.)\s+(.*)$")
QUOTE_RE = re.compile(r"^(\s*)>\s?(.*)$")
LABEL_RE = re.compile(r"^\*\*(.+?)\*\*((?:（[^）]*）)?)[：:]\s*(.*)$")
WROW_RE = re.compile(r"^\|\s*`(W-\d+)`\s*\|")


def find_source():
    for name in SRC_CANDIDATES:
        p = ROOT / name
        if p.exists():
            return p
    sys.exit("找不到 03 文案庫（03.md）。")


def parse(text):
    entries = {}
    order = []
    wall = []
    chapter = None
    cur = None
    stack = []  # (indent, node)

    for raw in text.splitlines():
        line = raw.rstrip()
        m = CHAPTER_RE.match(line)
        if m and not line.startswith("###"):
            chapter = m.group(1)
            cur = None
            continue
        m = ENTRY_RE.match(line)
        if m:
            cur = {"id": m.group(1), "title": m.group(2), "chapter": chapter, "fields": []}
            entries[cur["id"]] = cur
            order.append(cur["id"])
            stack = []
            continue
        m = WROW_RE.match(line)
        if m:
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            wall.append({
                "id": cells[0].strip("`"),
                "column": cells[1],
                "title": cells[2],
                "summary": cells[3],
                "related": [c.strip().strip("`") for c in cells[4].split(",")],
                "relation": cells[5],
            })
            continue
        if cur is None:
            continue
        m = QUOTE_RE.match(line)
        if m and stack:
            node = stack[-1][1]
            node["quote"] = (node.get("quote", "") + ("\n" if node.get("quote") else "") + m.group(2)).strip()
            continue
        m = ITEM_RE.match(line)
        if m:
            indent = len(m.group(1).replace("\t", "  "))
            body = m.group(3)
            lm = LABEL_RE.match(body)
            node = {"k": lm.group(1) if lm else None, "v": lm.group(3) if lm else body, "children": []}
            if lm and lm.group(2):
                node["kNote"] = lm.group(2)
            if m.group(2):
                node["n"] = int(m.group(2))
            while stack and stack[-1][0] >= indent:
                stack.pop()
            (stack[-1][1]["children"] if stack else cur["fields"]).append(node)
            stack.append((indent, node))
            continue
    return {"order": order, "entries": entries, "wall": wall}


def render(data, src_name):
    body = json.dumps(data, ensure_ascii=False, indent=1)
    return (
        "/* 此檔由 tools/build_copy.py 自動產生，來源：" + src_name + "。\n"
        " * 請勿手動修改；要改文案請修改 03 後重新執行工具。 */\n"
        "window.LK = window.LK || {};\n"
        "LK.COPY_DATA = " + body + ";\n"
    )


def main():
    src = find_source()
    data = parse(src.read_text(encoding="utf-8"))
    out = render(data, src.name)
    if "--check" in sys.argv:
        current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if current == out:
            print(f"OK：copy.generated.js 與 {src.name} 一致（{len(data['order'])} 條文案、{len(data['wall'])} 張卡片）。")
            return
        sys.exit(f"不一致：請執行 python3 tools/build_copy.py 重新產生。")
    OUT.write_text(out, encoding="utf-8")
    print(f"已產生 {OUT.relative_to(ROOT)}：{len(data['order'])} 條文案、{len(data['wall'])} 張紀錄牆卡片。")


if __name__ == "__main__":
    main()
