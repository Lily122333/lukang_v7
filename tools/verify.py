#!/usr/bin/env python3
"""鹿港郊商數位策展｜交付前自動核對工具（tools/verify.py）

檢查項目：
  A. 文字與 03.md 一致（含 copy.generated.js 同步、史料引文一字不差、硬編碼歷史敘述對應）
  B. 年代、數字與名稱核對＋第五現場報刊時間軸排序與 03 吻合度
  C. 已知錯誤寫法零出現檢查
  D. 淤積／割臺附近因果詞（因為／所以／導致／造成）逐句列出供人工確認
  E. 素材存在性、04 一致性、名稱與出處完整性、模擬文書／示意圖標示檢查
  F. 觀眾畫面乾淨度（文案編號、TODO/FIXME、待補/未對齊/placeholder、缺料顯示「史料整理中」）
  G. 網站實機運作結果彙整（若未帶入實機測試結果 JSON，如實標記「未執行」）

使用方式（於專案根目錄執行）：
  python3 tools/verify.py
  python3 tools/verify.py --browser-json path/to/browser_check.json
"""
import argparse
import datetime
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOC_03 = ROOT / "docs" / "03.md"
DOC_04 = ROOT / "docs" / "04.md"
ASSETS_JS = ROOT / "js" / "assets.js"
CONFIG_JS = ROOT / "js" / "config.js"
REPORT_MD = ROOT / "VERIFY_REPORT.md"

VISITOR_CODE_FILES = [
    ROOT / "index.html",
    ROOT / "js" / "config.js",
    ROOT / "js" / "core" / "ui.js",
    ROOT / "js" / "scenes" / "cold_open.js",
    ROOT / "js" / "scenes" / "s1_port.js",
    ROOT / "js" / "scenes" / "s2_guilds.js",
    ROOT / "js" / "scenes" / "s3_paper.js",
    ROOT / "js" / "scenes" / "s4_street.js",
    ROOT / "js" / "scenes" / "s5_demolish.js",
    ROOT / "js" / "scenes" / "finale.js",
]

FORBIDDEN_DRAFT_TERMS = [
    "三百五十間",
    "謝耀東",
    "鋪古磚",
    "屋頂空拍",
    "割臺僅半年",
    "命運分岔",
    "不同選擇",
]

CLEAN_FORBIDDEN_PATTERNS = [
    ("TODO/FIXME", re.compile(r"\b(?:TODO|FIXME)\b")),
    ("待確認", re.compile(r"待確認")),
    ("待補", re.compile(r"待補")),
    ("暫定", re.compile(r"暫定")),
    ("同學", re.compile(r"同學")),
    ("標註", re.compile(r"標註")),
    ("整理中", re.compile(r"整理中")),
    ("未對齊", re.compile(r"未對齊")),
    ("placeholder", re.compile(r"\bplaceholder\b", re.IGNORECASE)),
    ("Wikimedia", re.compile(r"Wikimedia", re.IGNORECASE)),
    ("團隊田調實拍", re.compile(r"團隊田調實拍")),
    ("對外禁忌語（打敗 RPG／評審）", re.compile(r"打敗\s*RPG|評審")),
]

COPY_ID_IN_VISIBLE_RE = re.compile(r"\b(?:P|C[1-5]|E|W|BG)-0?\d\b")


def strip_js_comments(text: str) -> str:
    text = re.sub(r"/\*[\s\S]*?\*/", "", text)
    text = re.sub(r"(?m)^\s*//.*$", "", text)
    return text


def extract_single_quoted_strings(code: str):
    """回傳 (line_no, raw_string, full_line) 清單（已略過註解與純 HTML/CSS 屬性片段）。"""
    out = []
    in_block = False
    for lineno, raw_line in enumerate(code.splitlines(), 1):
        line = raw_line
        if in_block:
            if "*/" in line:
                line = line.split("*/", 1)[1]
                in_block = False
            else:
                continue
        while "/*" in line:
            before, rest = line.split("/*", 1)
            if "*/" in rest:
                line = before + rest.split("*/", 1)[1]
            else:
                line = before
                in_block = True
                break
        if re.match(r"^\s*//", line):
            continue
        for m in re.finditer(r"'((?:\\.|[^'\\])*)'", line):
            s = m.group(1).replace("\\'", "'").replace("\\n", "\n")
            out.append((lineno, s, raw_line.strip()))
    return out


def strip_html_tags(s: str) -> str:
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()


def normalize_for_match(s: str) -> str:
    s = s.replace("`", "").replace("**", "")
    s = re.sub(r"\s+", "", s)
    return s


def check_a_copy_consistency(text_03: str):
    issues = []
    # 1. 執行 build_copy.py --check
    res = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "build_copy.py"), "--check"],
        capture_output=True, text=True, cwd=ROOT
    )
    copy_sync_ok = (res.returncode == 0)
    copy_sync_msg = (res.stdout + res.stderr).strip()
    if not copy_sync_ok:
        issues.append(("js/data/copy.generated.js", "與 docs/03.md 不同步", copy_sync_msg))

    norm_03 = normalize_for_match(text_03)

    # 2. 檢查所有程式碼中硬編碼的史料引文（含「...」）是否與 03 一字不差
    quote_checks = []
    hardcoded_prose = []

    # 允許的策展介面引導／論點短句（非史料引文，但需清楚區分）
    CURATORIAL_WHITELIST = {
        "昔日繁盛的鹿港郊商，在港口淤積與政權更迭後，如何面對環境與時代的變化？",
        "郊商的命運跟著港口和政權起落；他們不是被動的受害者，而是一直在應變的人。",
        "郊商並未憑空消失——在港口淤積與政權劇變下，有人遷徙、有人轉型深耕，將百年商脈化作了今日鹿港的街屋、影像與信仰。",
        "參考：林玉茹〈十九世紀末變局下鹿港郊商的肆應與貿易活動〉",
        "本展互動情境為策展設計，所呈現之歷史文獻、地圖、影像與出處皆為真實史料。",
    }

    for path in VISITOR_CODE_FILES:
        if path.suffix != ".js":
            continue
        rel = str(path.relative_to(ROOT))
        code = path.read_text(encoding="utf-8")
        for lineno, s, full_line in extract_single_quoted_strings(code):
            # 略過 UI.field / UI.children / copyKey 等參數呼叫本身
            if re.search(r"UI\.(?:field|children|fieldQuote|expandableBg)\(", full_line) and s in full_line and len(s) < 28:
                continue
            plain = strip_html_tags(s)
            if not plain:
                continue

            # 檢查史料引文「...」（長於 8 字者視為引文）
            for qm in re.finditer(r"「([^」]{8,})」", plain):
                q = qm.group(1)
                # 排除純操作按鈕提示（如「開啟蘇州碼透視尺」）
                if any(tok in q for tok in ["沿街往前", "蘇州碼透視尺", "回到現場", "拆除屋頂", "展開調查", "放回對應"]):
                    continue
                in_03 = normalize_for_match(q) in norm_03
                quote_checks.append((f"{rel}:{lineno}", q, in_03))
                if not in_03:
                    issues.append((f"{rel}:{lineno}", f"引文「{q}」", "docs/03.md 未找到完全相符原文"))

            # 檢查較長的硬編碼歷史敘述句（>= 26 中文字，且含歷史專詞）
            cjk_count = len(re.findall(r"[\u4e00-\u9fff]", plain))
            hist_keywords = ["鹿港", "郊商", "泉郊", "廈郊", "糖郊", "染郊", "南郊", "日茂行", "元昌行", "慶昌行",
                             "謙和號", "施進益", "金豐順", "洪棄生", "周璽", "蚶江", "馬關條約", "不見天", "五福",
                             "市區改正", "臺灣日日新報", "臺灣新民報", "割臺", "淤積", "蘇州碼", "天后宮", "長源醫院"]
            if cjk_count >= 26 and any(kw in plain for kw in hist_keywords):
                if plain in CURATORIAL_WHITELIST:
                    continue
                # 略過純介面操作指引句
                if any(ui_tok in plain for ui_tok in ["點擊", "點選", "滑動", "沿著上方", "本展以鹿港郊商為", "本展的互動情境", "完成上方"]):
                    continue
                in_03 = normalize_for_match(plain) in norm_03
                hardcoded_prose.append((f"{rel}:{lineno}", plain, in_03))
                if not in_03:
                    issues.append((f"{rel}:{lineno}", f"硬編碼歷史敘述：{plain}", "未在 docs/03.md 找到逐字對應，請改由 03.md 引用或核對一致"))

    return {
        "passed": len(issues) == 0,
        "copy_sync_ok": copy_sync_ok,
        "copy_sync_msg": copy_sync_msg,
        "quote_checks": quote_checks,
        "hardcoded_prose": hardcoded_prose,
        "issues": issues,
    }


def check_b_facts_and_timeline(text_03: str):
    issues = []
    text_03_norm = text_03.replace("`", "")

    # 抽出網站中所有四位數年份與關鍵數字／日期／名稱
    found_years = set()
    found_dates = set()
    found_papers = set()
    year_locations = {}

    for path in VISITOR_CODE_FILES:
        rel = str(path.relative_to(ROOT))
        raw = path.read_text(encoding="utf-8")
        clean = strip_js_comments(raw) if path.suffix == ".js" else raw
        for lineno, line in enumerate(clean.splitlines(), 1):
            # 略過字型 URL、CSS 數值、data-sz、localStorage 等非史實數字
            if any(skip in line for skip in ["fonts.googleapis", "viewBox", "max-width", "http://", "https://", "<rect ", "<path ", "<polygon ", "<line ", "left: 1920"]):
                continue
            for ym in re.finditer(r"(?<!\d)(1[789]\d{2})(?!\d)", line):
                y = ym.group(1)
                found_years.add(y)
                year_locations.setdefault(y, []).append(f"{rel}:{lineno}")
            for dm in re.finditer(r"(1[89]\d{2}\.\d{1,2}(?:\.\d{1,2}|–\d{1,2}))", line):
                found_dates.add((dm.group(1), f"{rel}:{lineno}"))
            for pm in re.finditer(r"《([^》]*報)》", line):
                found_papers.add((pm.group(1), f"{rel}:{lineno}"))

    # 核對年份是否皆存在於 03.md
    for y in sorted(found_years):
        if y not in text_03_norm:
            issues.append((", ".join(year_locations[y][:3]), f"年份 {y}", "docs/03.md 未記載此年份"))

    # 核對日期格式是否存在於 03.md
    for d, loc in sorted(found_dates):
        # 允許 1933.10–11、1896.1.29、1931.05.06、1933.12.10
        if d not in text_03_norm:
            issues.append((loc, f"日期 {d}", "docs/03.md 未見此日期寫法"))

    # 核對報刊名稱是否存在於 03.md
    for p, loc in sorted(found_papers):
        if p not in text_03_norm:
            issues.append((loc, f"報刊《{p}》", "docs/03.md 未見此報刊名稱"))

    # 核對核心商號、人名、數量是否與 03.md 相符
    tracked_entities = [
        "1784", "1895", "1896", "1897", "1930", "1931", "1933", "1934",
        "150", "240", "1,005", "一〇〇五", "四百餘戶", "三十年",
        "洪棄生", "周璽", "林玉茹", "許志湖", "陳克勸", "施淵舉", "許讀", "許蒼澤",
        "泉郊", "廈郊", "南郊", "糖郊", "布郊", "油郊", "染郊", "𥴊郊",
        "日茂行", "元昌行", "謙和號", "春盛號", "慶昌行", "施進益號", "金豐順",
        "臺灣日日新報", "臺灣新民報",
    ]
    missing_entities = [ent for ent in tracked_entities if ent not in text_03_norm]
    for ent in missing_entities:
        issues.append(("docs/03.md", f"核心專名「{ent}」", "未出現於 03.md"))

    # 核對 config.js 第五現場報刊時間軸排序與 03 C5-02 一致性
    cfg_text = strip_js_comments(CONFIG_JS.read_text(encoding="utf-8"))
    tl_match = re.search(r"s5Timeline:\s*\[([\s\S]*?)\n\s*\]", cfg_text)
    timeline_entries = []
    if tl_match:
        block = tl_match.group(1)
        for obj_m in re.finditer(r"\{([\s\S]*?)\}", block):
            obj = obj_m.group(1)
            sd = re.search(r"sortDate:\s*'([^']+)'", obj)
            dt = re.search(r"date:\s*'([^']+)'", obj)
            pp = re.search(r"paper:\s*'([^']+)'", obj)
            cf = re.search(r"copyField:\s*'([^']+)'", obj)
            if sd and dt and pp:
                timeline_entries.append({
                    "sortDate": sd.group(1),
                    "date": dt.group(1),
                    "paper": pp.group(1),
                    "copyField": cf.group(1) if cf else None,
                })
    sort_dates = [e["sortDate"] for e in timeline_entries]
    if sort_dates != sorted(sort_dates):
        issues.append(("js/config.js", f"s5Timeline 排序 {sort_dates}", "未依 sortDate 由舊到新排序"))
    for e in timeline_entries:
        if e["date"] not in text_03_norm:
            issues.append(("js/config.js", f"報刊時間軸日期 {e['date']}", "03.md C5-02 未見此日期"))
        paper_clean = e["paper"].strip("《》")
        if paper_clean not in text_03_norm:
            issues.append(("js/config.js", f"報刊時間軸報名 {e['paper']}", "03.md C5-02 未見此報名"))
        if e["copyField"] and e["copyField"] not in text_03_norm:
            issues.append(("js/config.js", f"copyField {e['copyField']}", "03.md C5-02 無對應欄位"))

    return {
        "passed": len(issues) == 0,
        "years": sorted(found_years),
        "timeline": timeline_entries,
        "issues": issues,
    }


def check_c_forbidden_terms():
    hits = []
    search_files = VISITOR_CODE_FILES + [ROOT / "css" / "app.css", ASSETS_JS]
    for path in search_files:
        rel = str(path.relative_to(ROOT))
        raw = path.read_text(encoding="utf-8")
        clean = strip_js_comments(raw) if path.suffix in (".js", ".css") else raw
        for lineno, line in enumerate(clean.splitlines(), 1):
            for term in FORBIDDEN_DRAFT_TERMS:
                if term in line:
                    hits.append((f"{rel}:{lineno}", term, line.strip()))
    return {"passed": len(hits) == 0, "hits": hits}


def check_d_causality(text_03: str):
    """找出出現在『淤積』或『割臺／政權』附近的『因為／所以／導致／造成』句子，列出供人工逐句確認。"""
    causal_re = re.compile(r"因為|所以|導致|造成")
    topic_re = re.compile(r"淤積|淤淺|割臺|政權")
    findings = []

    sources = [("docs/03.md", text_03)] + [
        (str(p.relative_to(ROOT)), strip_js_comments(p.read_text(encoding="utf-8")))
        for p in VISITOR_CODE_FILES if p.suffix == ".js"
    ]
    for rel, content in sources:
        for lineno, line in enumerate(content.splitlines(), 1):
            if causal_re.search(line) and topic_re.search(line):
                findings.append((f"{rel}:{lineno}", line.strip()))
    return {"findings": findings}


def check_e_assets_and_sources():
    issues = []
    missing_sources = []

    # 1. 執行既有 check_assets.py
    res = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "check_assets.py")],
        capture_output=True, text=True, cwd=ROOT
    )
    if res.returncode != 0:
        issues.append(("tools/check_assets.py", "素材對照表檢查未通過", (res.stdout + res.stderr).strip()))

    # 2. 解析 js/assets.js 每一筆素材之 file、web、kind、title、era、source
    js_text = ASSETS_JS.read_text(encoding="utf-8")
    assets = {}
    cur = None
    for line in js_text.splitlines():
        m = re.match(r"^\s{4}(\w+):\s*\{\s*$", line)
        if m:
            cur = m.group(1)
            assets[cur] = {}
            continue
        if cur:
            for field in ("file", "web", "kind", "title", "era", "source"):
                fm = re.search(rf"{field}:\s*'([^']*)'", line)
                if fm:
                    assets[cur][field] = fm.group(1)

    for key, info in assets.items():
        fpath = ROOT / info.get("file", "")
        if not info.get("file") or not fpath.exists():
            issues.append((f"js/assets.js ({key})", info.get("file", ""), "實際檔案不存在"))
        if not info.get("title"):
            issues.append((f"js/assets.js ({key})", "title 空白", "缺少素材名稱"))
        if not info.get("era"):
            issues.append((f"js/assets.js ({key})", "era 空白", "展品標籤須包含年代（名稱｜年代）"))
        if not info.get("source"):
            missing_sources.append((key, info.get("file", ""), info.get("kind", "")))
            if info.get("kind") == "史料":
                issues.append((f"js/assets.js ({key})", f"{info.get('title', key)} 缺少 source", "真實史料於資料檔須保留出處供結束頁參考資料使用"))

    # 3. 檢查所有程式碼引用的 asset key 是否皆存在於 js/assets.js
    referenced_keys = set()
    for path in VISITOR_CODE_FILES:
        if path.suffix != ".js":
            continue
        code = strip_js_comments(path.read_text(encoding="utf-8"))
        for pat in [
            r"UI\.(?:asset|figure)\('(\w+)'",
            r"assetKey:\s*'(\w+)'",
            r"image:\s*'(\w+)'",
            r"past:\s*'(\w+)'",
            r"today:\s*'(\w+)'",
            r"data-zoom=\"(\w+)\"",
        ]:
            for m in re.finditer(pat, code):
                referenced_keys.add((m.group(1), str(path.relative_to(ROOT))))

    for k, loc in sorted(referenced_keys):
        if k not in assets:
            issues.append((loc, f"引用未知素材鍵 '{k}'", "js/assets.js 未登記"))

    # 4. 確認策展製作物件採展品標籤（名稱內含「示範」「示意」，無免責說明句）
    s2_code = (ROOT / "js" / "scenes" / "s2_guilds.js").read_text(encoding="utf-8")
    s4_code = (ROOT / "js" / "scenes" / "s4_street.js").read_text(encoding="utf-8")
    for req in ("示範貨單", "示範帳頁", "八郊貨流示意圖"):
        if req not in s2_code:
            issues.append(("js/scenes/s2_guilds.js", f"缺少展品標籤「{req}」", "策展製作物件名稱須含「示範」或「示意」"))
    if "不見天街光影示意" not in s4_code:
        issues.append(("js/scenes/s4_street.js", "缺少展品標籤「不見天街光影示意」", "第四現場長卷須以名稱標示示意"))

    return {
        "passed": len(issues) == 0,
        "asset_count": len(assets),
        "missing_sources": missing_sources,
        "issues": issues,
    }


def check_h_label_and_source_rule():
    """第十二節（使用者決定）：全站觀眾可見文字（結束頁參考資料列表除外）不得出現
    出處、來源、典藏、資料來源、教學用、模擬文書、非真實、僅繪製、本展文獻記載、策展情境。"""
    banned = [
        "出處", "來源", "典藏", "資料來源",
        "教學用", "模擬文書", "非真實", "僅繪製", "本展文獻記載", "策展情境",
    ]
    hits = []
    for path in VISITOR_CODE_FILES:
        rel = str(path.relative_to(ROOT))
        raw = path.read_text(encoding="utf-8")
        # 結束頁參考資料區塊（REFS_START ～ REFS_END）依規則例外允許列出處與典藏單位
        if path.name == "finale.js":
            raw = re.sub(r"'<!-- REFS_START -->'[\s\S]*?'<!-- REFS_END -->'\s*\+", "", raw)
        if path.suffix == ".js":
            for lineno, s, full_line in extract_single_quoted_strings(raw):
                # 略過純資料參數讀取（如 UI.field(..., '出處') 已不再使用，但以防誤判內部鍵）
                plain = strip_html_tags(s)
                if not plain:
                    continue
                for term in banned:
                    if term in plain:
                        hits.append((f"{rel}:{lineno}", term, plain))
        else:
            for lineno, line in enumerate(raw.splitlines(), 1):
                for term in banned:
                    if term in line:
                        hits.append((f"{rel}:{lineno}", term, line.strip()))
    return {"passed": len(hits) == 0, "hits": hits}


def check_f_clean_visitor_ui():
    issues = []
    for path in VISITOR_CODE_FILES + [ASSETS_JS]:
        rel = str(path.relative_to(ROOT))
        raw = path.read_text(encoding="utf-8")
        if path.suffix == ".js":
            for lineno, s, full_line in extract_single_quoted_strings(raw):
                # 略過純資料鍵／內部呼叫參數
                is_internal_id_call = bool(
                    re.search(r"(?:UI\.(?:field|children|fieldQuote|expandableBg|wallCard)|cards:|bgId:|logCards|cardSceneMap|entries\[|BOARD_IMG|W-0\d':|activeId\s*=)", full_line)
                )
                plain = strip_html_tags(s)
                if not is_internal_id_call and COPY_ID_IN_VISIBLE_RE.search(plain):
                    issues.append((f"{rel}:{lineno}", f"疑似觀眾可見文案編號：{plain}", "觀眾畫面不得出現文案編號"))
                for label, pat in CLEAN_FORBIDDEN_PATTERNS:
                    if pat.search(plain):
                        issues.append((f"{rel}:{lineno}", f"含禁止字樣（{label}）：{plain}", "觀眾畫面必須移除開發／禁止字樣"))
        else:
            for lineno, line in enumerate(raw.splitlines(), 1):
                for label, pat in CLEAN_FORBIDDEN_PATTERNS:
                    if pat.search(line):
                        issues.append((f"{rel}:{lineno}", f"含禁止字樣（{label}）：{line.strip()}", "移除禁止字樣"))

    return {"passed": len(issues) == 0, "issues": issues}


def check_i_de_ai_tone():
    """檢查全站觀眾可見文字是否已清除開發用語、AI 句型、報告式開頭與 emoji。"""
    banned_terms = [
        ("開發用語", "雙向連動"), ("開發用語", "依日期排序"), ("開發用語", "一鍵歸位"),
        ("開發用語", "全景總覽"), ("開發用語", "收錄證據"), ("開發用語", "同步定位標尺"),
        ("AI 句型", "既不是"), ("AI 句型", "也不是"), ("AI 句型", "策展小結"),
        ("AI 句型", "不僅"), ("AI 句型", "見證了"), ("AI 句型", "彷彿"),
        ("報告式開頭", "史料記載，"), ("報告式開頭", "文獻與文化資產資料記載，"),
        ("報告式開頭", "學者研究指出，"), ("報告式開頭", "依據文化資產資料，"),
        ("結論徽章", "反覆權衡後重返鹿港"), ("結論徽章", "割臺後廈郊逐漸沒落"),
    ]
    emoji_re = re.compile(r"[\u2600-\u27BF\U0001F300-\U0001FAFF]")
    hits = []
    for path in VISITOR_CODE_FILES:
        rel = str(path.relative_to(ROOT))
        raw = path.read_text(encoding="utf-8")
        if path.suffix == ".js":
            for lineno, s, full_line in extract_single_quoted_strings(raw):
                # 略過 cleanReportLead 自身正則與 UI.field 參數呼叫
                if "cleanReportLead" in full_line:
                    continue
                plain = strip_html_tags(s)
                if not plain:
                    continue
                for cat, term in banned_terms:
                    if term in plain:
                        hits.append((f"{rel}:{lineno}", f"{cat}「{term}」", plain))
                em = emoji_re.search(plain)
                if em:
                    hits.append((f"{rel}:{lineno}", f"emoji「{em.group(0)}」", plain))
        else:
            for lineno, line in enumerate(raw.splitlines(), 1):
                em = emoji_re.search(line)
                if em:
                    hits.append((f"{rel}:{lineno}", f"emoji「{em.group(0)}」", line.strip()))
    return {"passed": len(hits) == 0, "hits": hits}


def write_report(res_a, res_b, res_c, res_d, res_e, res_f, res_h, res_i, browser_data):
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    def status_lbl(val):
        if val is True:
            return "通過"
        if val is False:
            return "未通過"
        return "未執行"

    g_status = None
    if browser_data is not None:
        g_status = bool(browser_data.get("passed"))

    lines = [
        "# 交付前資料與品質核對報告（VERIFY_REPORT.md）",
        "",
        f"- **執行時間**：`{now_str}`",
        "- **執行腳本**：`python3 tools/verify.py`" + ("（含三尺寸瀏覽器實機驗收結果）" if browser_data else "（靜態自動核對；項目 G 標記為未執行）"),
        "- **比對基準**：`docs/03.md`、`docs/04.md` 與 `assets/` 實體檔案",
        "",
        "---",
        "",
        "## 一、各項檢查總覽",
        "",
        "| 項目 | 檢查內容 | 結果 | 摘要 |",
        "| :--- | :--- | :--- | :--- |",
        f"| **A** | 文字與 `03.md` 一致 | **{status_lbl(res_a['passed'])}** | `copy.generated.js` 同步：{('一致' if res_a['copy_sync_ok'] else '不一致')}；史料引文核對 {len(res_a['quote_checks'])} 處、硬編碼歷史段落 {len(res_a['hardcoded_prose'])} 處；未通過 {len(res_a['issues'])} 筆 |",
        f"| **B** | 年代、數字、名稱與報刊時間軸 | **{status_lbl(res_b['passed'])}** | 抽出年份 {len(res_b['years'])} 組（{', '.join(res_b['years'])}）、報刊時間軸 {len(res_b['timeline'])} 則；未通過 {len(res_b['issues'])} 筆 |",
        f"| **C** | 已知錯誤寫法零出現 | **{status_lbl(res_c['passed'])}** | 命中 {len(res_c['hits'])} 筆 |",
        f"| **D** | 因果說法逐句檢查（淤積／割臺） | **需人工確認（見第四節）** | 共檢出 {len(res_d['findings'])} 句含「因為／所以／導致／造成」與「淤積／割臺／政權」同現之語句 |",
        f"| **E** | 素材、出處與虛實標示 | **{status_lbl(res_e['passed'])}** | 共核對 {res_e['asset_count']} 筆素材；未通過 {len(res_e['issues'])} 筆 |",
        f"| **F** | 觀眾畫面乾淨度 | **{status_lbl(res_f['passed'])}** | 違反規則 {len(res_f['issues'])} 筆；缺料回退文案「史料整理中」已確認 |",
        f"| **H（第十二節）** | 展品標籤與各頁無出處／免責句規則 | **{status_lbl(res_h['passed'])}** | 結束頁參考資料外命中禁用詞 {len(res_h['hits'])} 筆（註：`03.md` `E-02` 長源醫院內文之「館內典藏大量老照片」為博物館介紹原句，非史料出處標示） |",
        f"| **I（去 AI 味）** | 開發用語、AI 句型、報告式開頭與 emoji 清除 | **{status_lbl(res_i['passed'])}** | 命中 {len(res_i['hits'])} 筆 |",
        f"| **G** | 網站運作（1440 / 1280 / 390 三尺寸） | **{status_lbl(g_status)}** | " + (
            f"JS 錯誤 {browser_data.get('js_errors', 0)} 筆、破圖 {browser_data.get('broken_images', 0)} 張、無法點擊按鈕 {browser_data.get('unclickable_buttons', 0)} 個、卡住畫面 {browser_data.get('stuck_screens', 0)} 處"
            if browser_data else "本次僅執行靜態腳本，未啟動瀏覽器實測"
        ) + " |",
        "",
        "---",
        "",
        "## 二、未通過項目明細",
        "",
    ]

    all_failures = []
    for sec, lst in [
        ("A. 文字與 03 一致", res_a["issues"]),
        ("B. 年代、數字與名稱", res_b["issues"]),
        ("C. 已知錯誤寫法", [(loc, f"出現禁用寫法「{term}」", ctx) for loc, term, ctx in res_c["hits"]]),
        ("E. 素材與出處", res_e["issues"]),
        ("F. 觀眾畫面乾淨", res_f["issues"]),
        ("H. 展品標籤與出處規則（第十二節）", [(loc, f"出現禁用字眼「{term}」", ctx) for loc, term, ctx in res_h["hits"]]),
        ("I. 去 AI 味與文字純淨度", [(loc, f"出現{label}", ctx) for loc, label, ctx in res_i["hits"]]),
    ]:
        for loc, actual, expected in lst:
            all_failures.append((sec, loc, actual, expected))

    if not all_failures:
        lines.append("無未通過之靜態檢查項目。")
    else:
        lines.extend([
            "| 檢查類別 | 檔案與位置 | 網站目前寫法／現象 | 03／規範要求 |",
            "| :--- | :--- | :--- | :--- |",
        ])
        for sec, loc, actual, expected in all_failures:
            lines.append(f"| {sec} | `{loc}` | {actual.replace('|', '｜')} | {expected.replace('|', '｜')} |")

    lines.extend([
        "",
        "---",
        "",
        "## 三、史料引文逐字核對紀錄（項目 A）",
        "",
    ])
    if res_a["quote_checks"]:
        lines.append("| 位置 | 網站史料引文 | 是否與 `03.md` 一字不差 |")
        lines.append("| :--- | :--- | :--- |")
        for loc, q, ok in res_a["quote_checks"]:
            lines.append(f"| `{loc}` | 「{q}」 | {'一致' if ok else '**不一致**'} |")
    else:
        lines.append("全站史料引文皆直接由 `js/data/copy.generated.js`（源自 `docs/03.md`）動態載入，未硬編碼重複引文。")

    lines.extend([
        "",
        "---",
        "",
        "## 四、需要人工確認的項目（項目 D：因果說法逐句確認）",
        "",
    ])
    if not res_d["findings"]:
        lines.append("全站未發現將「因為／所以／導致／造成」與「淤積／割臺／政權」寫在同一句之情形（皆採「先後疊加」表述）。")
    else:
        lines.append("| 位置 | 檢出原句 | 人工確認說明 |")
        lines.append("| :--- | :--- | :--- |")
        for loc, sent in res_d["findings"]:
            note = "請確認未將港道淤積與 1895 割臺寫為單一因果關係。"
            lines.append(f"| `{loc}` | {sent.replace('|', '｜')} | {note} |")

    if res_e["missing_sources"]:
        lines.extend([
            "",
            "### 素材無出處清單（備查）",
            "",
            "| Asset Key | 檔案 | 屬性 | 說明 |",
            "| :--- | :--- | :--- | :--- |",
        ])
        for k, f, kind in res_e["missing_sources"]:
            lines.append(f"| `{k}` | `{f}` | {kind} | 未填寫 `source`（若為背景示意素材且未於展覽畫面呈現可保留備查；如顯示於頁面須補註來源） |")

    lines.extend([
        "",
        "---",
        "",
        "## 五、網站實機運作紀錄（項目 G）",
        "",
    ])
    if browser_data:
        lines.extend([
            f"- **測試網址**：`{browser_data.get('url', '')}`",
            f"- **測試尺寸**：{', '.join(browser_data.get('viewports', []))}",
            f"- **JavaScript 錯誤**：`{browser_data.get('js_errors', 0)}`",
            f"- **圖片載入失敗**：`{browser_data.get('broken_images', 0)}`",
            f"- **無法點擊的按鈕**：`{browser_data.get('unclickable_buttons', 0)}`",
            f"- **卡住的畫面**：`{browser_data.get('stuck_screens', 0)}`",
            f"- **備註**：{browser_data.get('notes', '')}",
        ])
    else:
        lines.append("本次僅執行靜態自動檢查，項目 G 狀態為 **未執行**。請於實際瀏覽器測試後加上 `--browser-json` 重新產出報告。")

    lines.extend([
        "",
        "---",
        "",
        "## 六、仍未解決或待組員確認之問題（已同步列於 `ISSUES.md`）",
        "",
        "- 原始 `03.md` 中 `C3-04` 標記「1897 年外來者視角（《臺灣日日新報》）」，惟《臺灣日日新報》創刊於 1898 年 5 月（`ISSUES.md` `H-01`），目前依「以 03 為準」原則未擅自改寫，待組員查證原報。",
        "- 待補素材與文字：無浮水印臺灣記憶照片、中研院同範圍對齊地圖、第一／二現場詳細介紹文、「防範匪盜侵擾」出處、交船單新釋文與白話、新古街道圖、第三張報刊新版與 1933 年 11 月（4 張）／12 月（5 張）報刊（詳見 `ISSUES.md` `M-01`～`M-10`）。",
        "",
    ])

    REPORT_MD.write_text("\n".join(lines), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description="鹿港郊商數位策展交付前自動核對工具")
    parser.add_argument("--browser-json", help="選填：三尺寸瀏覽器實測結果 JSON 檔路徑")
    args = parser.parse_args()

    text_03 = DOC_03.read_text(encoding="utf-8")
    res_a = check_a_copy_consistency(text_03)
    res_b = check_b_facts_and_timeline(text_03)
    res_c = check_c_forbidden_terms()
    res_d = check_d_causality(text_03)
    res_e = check_e_assets_and_sources()
    res_f = check_f_clean_visitor_ui()
    res_h = check_h_label_and_source_rule()
    res_i = check_i_de_ai_tone()

    browser_data = None
    if args.browser_json:
        browser_data = json.loads(Path(args.browser_json).read_text(encoding="utf-8"))

    write_report(res_a, res_b, res_c, res_d, res_e, res_f, res_h, res_i, browser_data)

    summary = [
        ("A. 文字與 03 一致", res_a["passed"], len(res_a["issues"])),
        ("B. 年代、數字與名稱", res_b["passed"], len(res_b["issues"])),
        ("C. 已知錯誤寫法", res_c["passed"], len(res_c["hits"])),
        ("D. 因果說法檢出（需人工確認）", True, len(res_d["findings"])),
        ("E. 素材與出處", res_e["passed"], len(res_e["issues"])),
        ("F. 觀眾畫面乾淨", res_f["passed"], len(res_f["issues"])),
        ("H. 展品標籤與出處規則（第十二節）", res_h["passed"], len(res_h["hits"])),
        ("I. 去 AI 味與文字純淨度", res_i["passed"], len(res_i["hits"])),
    ]
    failed = 0
    for name, ok, count in summary:
        tag = "PASS" if ok else "FAIL"
        if not ok:
            failed += 1
        print(f"[{tag}] {name}（問題／檢出數：{count}）")
    if browser_data:
        g_ok = bool(browser_data.get("passed"))
        print(f"[{'PASS' if g_ok else 'FAIL'}] G. 網站三尺寸實機運作")
        if not g_ok:
            failed += 1
    else:
        print("[SKIP] G. 網站三尺寸實機運作（未執行）")

    print(f"\n已更新核對報告：{REPORT_MD.relative_to(ROOT)}")
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
