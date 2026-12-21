/* 第五現場・拆（五畫格，前半墨色 #171513 → 拉開屋頂轉紙色 #f3efe7）：
   章節扉頁（扉頁提問）→ 側欄（1929～1933 剪報原件可點擊放大）→ 互動台（Q4 11月27日＋掀開屋頂）
   → 側欄（警官巡街、拆除之後、洋風立面、前後對照與市區計畫圖＋S5-05 展開說明）→ 文字畫格（S5-07 兩種觀點並陳＋結尾） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.s5 = function (root) {
  var UI = LK.UI;
  var sc = LK.CONFIG.scenes[4];

  var roofOpen = false;
  var roofPct = 0;

  var aNews1929 = UI.asset('s5News1929');
  var aNews1931 = UI.asset('s5News1931');
  var aInterior = UI.asset('s4StreetInterior');
  var aNews1105 = UI.asset('s5News19331105');
  var aNews1123 = UI.asset('s5News19331123');
  var aNews1210 = UI.asset('s5News19331210');
  var aWork = UI.asset('police1934');
  var aWidened = UI.asset('s5Street1934Widened');
  var aFacade = UI.asset('s5Facade1934');
  var ROOF_COVER_SRC = 'assets/student/s5_roof_cover.jpg';
  var ROOF_STREET_SRC = 'assets/student/s5_street_open_a.jpg';
  var aPlan = UI.asset('cityPlan1930s');

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function clipSlide(assetKey, a, isFirst, extraLabel) {
    var maxW = UI.safeMaxWidth(a, 1.0);
    return '<div class="sc-slide' + (isFirst ? ' is-active' : '') + '">' +
      '<button type="button" class="clip-btn" data-zoom="' + UI.esc(assetKey) + '" aria-label="點擊放大閱讀：' + UI.esc(a.title) + '">' +
        '<img src="' + UI.esc(a.file) + '" alt="' + UI.esc(a.title) + '" style="max-width:min(100%,' + maxW + 'px)">' +
        '<span class="exhibit-tag">' + (extraLabel ? UI.esc(extraLabel) : UI.exhibitLabel(a.title, a.era)) + '（點擊放大）</span>' +
      '</button>' +
    '</div>';
  }

  function datePlateSlide(dateStr, paperStr, titleStr) {
    return '<div class="sc-slide">' +
      '<div class="broadsheet-plate">' +
        '<span class="bs-date">' + UI.esc(dateStr) + '</span>' +
        '<h3 class="bs-paper">《' + UI.esc(paperStr) + '》</h3>' +
        '<p class="bs-headline">' + UI.esc(titleStr) + '</p>' +
      '</div>' +
      '<span class="exhibit-tag">' + UI.esc(paperStr) + '｜' + UI.esc(dateStr) + '</span>' +
    '</div>';
  }

  var w06 = UI.wallCard('W-06') || {};
  var w09 = UI.wallCard('W-09') || {};

  var fullContextParas = ['第一段', '第二段', '第三段', '第四段', '第五段', '第六段'].map(function (k) {
    return '<p>' + UI.esc(UI.field('S5-05', k)) + '</p>';
  }).join('');

  root.innerHTML =
    /* 1. 章節扉頁（深色墨底） */
    '<section class="story-frame frame-cover is-dark" aria-label="第五現場：拆">' +
      '<div class="cover-inner">' +
        '<p class="cover-char" aria-hidden="true">拆</p>' +
        '<div class="cover-copy" style="max-width:640px">' +
          '<h2 class="cover-title">' + UI.esc(sc.title) + '</h2>' +
          (sc.lead ? '<p class="cover-lead">' + UI.esc(sc.lead) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 2. 側欄：1929～1933 政策背景、拆街原因、拆屋爭議與僵局突破（全以大綱 S5-01～S5-05 呈現） */
    '<section class="story-frame frame-sidecar is-dark" id="s5-press-sidecar" aria-label="1929 至 1933 年報刊原件與脈絡">' +
      '<div class="sc-media">' +
        clipSlide('s5News1929', aNews1929, true) +
        clipSlide('s5News1931', aNews1931, false) +
        clipSlide('s4StreetInterior', aInterior, false) +
        datePlateSlide('1933年10月3日', '臺灣新民報', '〈鹿港街の市區改正 近く實現せん 唯一の舊市街遂に終焉〉') +
        clipSlide('s5News19331105', aNews1105, false) +
        datePlateSlide('1933年11月12日', '臺灣新民報', '〈鹿港街市區改正 紛糾已解決 開關係者會議決定〉') +
        clipSlide('s5News19331123', aNews1123, false) +
      '</div>' +

      '<div class="sc-narrative">' +
        /* Step 0：S5-04 政策背景（1929 最早拆除計畫） */
        '<div class="sc-step">' +
          '<span class="exhibit-tag">昭和4年（1929）12月27日</span>' +
          '<h2>為什麼在日治時期推動市區改正？</h2>' +
          '<p>' + UI.esc(UI.field('S5-04', '前言')) + '</p>' +
          '<p>' + UI.esc(UI.field('S5-04', '全島市區改正政策與近代都市標準')) + '</p>' +
          '<p>' + UI.esc(UI.field('S5-04', '港口淤塞與古鎮機能的轉型困境')) + '</p>' +
          '<p>' + UI.esc(UI.field('S5-04', '官方長程計畫與舊市街的「近代化」改造')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(UI.field('S5-04', '史料1929')) + '</p>' +
        '</div>' +

        /* Step 1：S5-01 官方怎麼描述這條街 */
        '<div class="sc-step">' +
          '<span class="exhibit-tag">昭和 6 年（1931）</span>' +
          '<h2>官方怎麼描述這條街？</h2>' +
          '<p>' + UI.esc(UI.field('S5-01', '正文')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(UI.field('S5-01', '史料1931')) + '</p>' +
        '</div>' +

        /* Step 2：S5-03 地方的反對聲音 */
        '<div class="sc-step">' +
          '<h2>地方有反對的聲音嗎？</h2>' +
          '<p>' + UI.esc(UI.field('S5-03', '前言')) + '</p>' +
          '<p>' + UI.esc(UI.field('S5-03', '產權與房屋破壞')) + '</p>' +
          '<p>' + UI.esc(UI.field('S5-03', '營商習慣衝擊')) + '</p>' +
          '<p>' + UI.esc(UI.field('S5-03', '徵收補償與貸款紛擾')) + '</p>' +
        '</div>' +

        /* Step 3：僵局怎麼突破 — 10月3日（S5-03 史料1003 ＋ S5-05 第二段） */
        '<div class="sc-step">' +
          '<span class="exhibit-tag">1933年10月3日</span>' +
          '<h2>這場僵局怎麼突破？</h2>' +
          '<p>' + UI.esc(UI.field('S5-05', '第二段')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(UI.field('S5-03', '史料1003')) + '</p>' +
        '</div>' +

        /* Step 4：11月5日（新民報剪報） */
        '<div class="sc-step">' +
          '<span class="exhibit-tag">1933年11月5日</span>' +
          '<h2>三十年繼續事業計畫完成</h2>' +
          '<p>' + UI.esc(UI.field('S5-04', '史料1105')) + '</p>' +
        '</div>' +

        /* Step 5：11月12日（只有文字） */
        '<div class="sc-step">' +
          '<span class="exhibit-tag">1933年11月12日</span>' +
          '<h2>關係者會議平息紛糾</h2>' +
          '<p>' + UI.esc(UI.field('S5-03', '史料1112')) + '</p>' +
        '</div>' +

        /* Step 6：11月23日（新民報剪報） */
        '<div class="sc-step">' +
          '<span class="exhibit-tag">1933年11月23日</span>' +
          '<h2>拍板本月廿七日全面動工</h2>' +
          '<p>' + UI.esc(UI.field('S5-03', '史料1123')) + '</p>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 3. 互動台：1933年11月27日全面動工 ＋ 全螢幕掀開屋頂 */
    '<section class="story-frame frame-stage is-dark" id="s5-roof-frame" aria-label="掀開不見天街屋頂互動台">' +
      '<div class="stage-body">' +
        '<div style="max-width:780px;margin:0 auto 22px;text-align:center">' +
          '<h2 style="font-family:var(--serif);font-size:clamp(26px,2.6vw,34px);margin:0 0 10px">1933 年 11 月 27 日，屋頂拆除了</h2>' +
          '<p style="font-size:16px;margin:0;opacity:0.86">' + UI.esc(UI.field('S5-01', '史料1933')) + '</p>' +
        '</div>' +

        '<div class="roof-stage is-photo">' +
          '<img class="roof-street" src="' + UI.esc(ROOF_STREET_SRC) + '" alt="屋頂拆開後的鹿港大街" decoding="async">' +
        '</div>' +
        '<p class="roof-cap" id="s5-roof-cap">拆開前：連綿覆蓋的不見天街屋頂</p>' +
        '<div class="roof-slider-wrap">' +
          '<input type="range" class="roof-range" id="s5-range" min="0" max="100" value="0" autocomplete="off" aria-label="拖曳拆開屋頂">' +
        '</div>' +
      '</div>' +
      '<p class="stage-hint">拖曳拆開屋頂</p>' +
    '</section>' +

    /* 4. 側欄：警官巡街、Q5 拆除之後、洋風立面、前後對照與市區計畫圖 ＋ S5-05 展開說明 */
    '<section class="story-frame frame-sidecar is-light-override" id="s5-after-sidecar" aria-label="警官巡街與拆除之後">' +
      '<div class="sc-media">' +
        /* Slide 0：S5-02 警官巡街（12/10 剪報＋1934 鷹架列隊） */
        '<div class="sc-slide is-active">' +
          '<div class="clip-pair">' +
            '<button type="button" class="clip-btn" data-zoom="s5News19331210" aria-label="放大：' + UI.esc(aNews1210.title) + '">' +
              '<img src="' + UI.esc(aNews1210.file) + '" alt="' + UI.esc(aNews1210.title) + '" style="max-width:min(100%,772px)">' +
              '<span class="exhibit-tag">' + UI.exhibitLabel(aNews1210.title, aNews1210.era) + '（點擊放大）</span>' +
            '</button>' +
            '<button type="button" class="clip-btn" data-zoom="police1934" aria-label="放大：' + UI.esc(aWork.title) + '">' +
              '<img src="' + UI.esc(aWork.file) + '" alt="' + UI.esc(aWork.title) + '" style="max-width:min(100%,738px)">' +
              '<span class="exhibit-tag">' + UI.exhibitLabel(aWork.title, aWork.era) + '（點擊放大）</span>' +
            '</button>' +
          '</div>' +
        '</div>' +

        /* Slide 1：經過市區改正的鹿港街 */
        clipSlide('s5Street1934Widened', aWidened, false) +

        /* Slide 2：市區改正後的洋風街屋立面 */
        clipSlide('s5Facade1934', aFacade, false) +

        /* Slide 3：鹿港市區計畫圖 */
        clipSlide('cityPlan1930s', aPlan, false) +
      '</div>' +

      '<div class="sc-narrative">' +
        '<div class="sc-step">' +
          '<h2>警官巡街與工地秩序</h2>' +
          '<p>' + UI.esc(UI.field('S5-02', '正文')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(UI.field('S5-02', '史料1934')) + '</p>' +
        '</div>' +
        '<div class="sc-step">' +
          '<h2>拆除之後，街道變成什麼樣子？</h2>' +
          '<p>' + UI.esc(UI.field('S5-05', '拆除之後')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(w06.summary || '') + '</p>' +
        '</div>' +
        '<div class="sc-step">' +
          '<h2>洋風店面與騎樓立面</h2>' +
          '<p>' + UI.esc(UI.cleanReportLead(UI.field('C5-03', '街屋改建實例（十宜樓等）'))) + '</p>' +
        '</div>' +
        '<div class="sc-step" id="s5-plan-step">' +
          '<h2>鹿港市區計畫圖</h2>' +
          '<p>' + UI.esc(w09.relation || '') + '</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明：市區改正完整脈絡</summary>' +
            '<div class="fold-more-body">' + fullContextParas + '</div>' +
          '</details>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 5. 文字畫格：S5-07 兩種觀點並陳（左右兩欄分量相同、不分先後、各附史料縮圖） */
    '<section class="story-frame frame-text is-light-override" id="s5-stances-frame" aria-label="兩種觀點並陳">' +
      '<div class="text-inner is-wide">' +
        '<h2 style="font-family:var(--serif);font-size:clamp(28px,3vw,40px);margin:0 0 12px">' + UI.esc(UI.field('S5-07', '總問')) + '</h2>' +
        '<div class="two-col-text" style="margin-top:28px">' +
          '<div>' +
            '<h3>' + UI.esc(UI.field('S5-07', '觀點一標題')) + '</h3>' +
            '<p>' + UI.esc(UI.field('S5-07', '觀點一內容')) + '</p>' +
            '<div class="stance-thumbs">' +
              '<button type="button" class="stance-thumb" data-zoom="s5News1931" aria-label="放大：1931 年臺灣日日新報剪報">' +
                '<img src="' + UI.esc(aNews1931.file) + '" alt="' + UI.esc(aNews1931.title) + '">' +
                '<span class="exhibit-tag">《臺灣日日新報》｜昭和 6 年（1931）</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h3>' + UI.esc(UI.field('S5-07', '觀點二標題')) + '</h3>' +
            '<p>' + UI.esc(UI.field('S5-07', '觀點二內容')) + '</p>' +
            '<div class="stance-thumbs">' +
              '<button type="button" class="stance-thumb" data-zoom="s5News19331105" aria-label="放大：1933 年臺灣新民報剪報">' +
                '<img src="' + UI.esc(aNews1105.file) + '" alt="' + UI.esc(aNews1105.title) + '">' +
                '<span class="exhibit-tag">《臺灣新民報》｜1933年11月5日</span>' +
              '</button>' +
              '<button type="button" class="stance-thumb" data-zoom="police1934" aria-label="放大：1934 年施工列隊照">' +
                '<img src="' + UI.esc(aWork.file) + '" alt="' + UI.esc(aWork.title) + '">' +
                '<span class="exhibit-tag">' + UI.exhibitLabel(aWork.title, aWork.era) + '</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>';



  /* 屋瓦碎裂：把屋頂照片切成交錯排列的瓦片，隨滑桿裂開、翻轉、墜落 */
  var shards = [];
  function buildShards() {
    var stage = root.querySelector('.roof-stage.is-photo');
    if (!stage) return;
    var seed = 20261217;
    function rnd() {
      seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
      var x = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
      return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
    }
    var cols = 9, rows = 8;
    var tw = 100 / cols, rh = 100 / rows;
    var frag = document.createDocumentFragment();
    for (var r = 0; r < rows; r++) {
      var off = (r % 2) ? -tw / 2 : 0;
      for (var c = 0; c < cols + 1; c++) {
        var x0 = off + c * tw - 0.35, x1 = x0 + tw + 0.7;
        var y0 = r * rh, y1 = y0 + rh, bulge = rh * 0.16;
        var pts = [x0 + '% ' + y0 + '%', x1 + '% ' + y0 + '%', x1 + '% ' + y1 + '%'];
        for (var k = 5; k >= 1; k--) {
          var u = k / 6;
          pts.push((x0 + (x1 - x0) * u) + '% ' + (y1 + bulge * Math.sin(Math.PI * u)) + '%');
        }
        pts.push(x0 + '% ' + y1 + '%');
        var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        var el = document.createElement('div');
        el.className = 'roof-shard';
        el.setAttribute('aria-hidden', 'true');
        el.style.clipPath = 'polygon(' + pts.join(',') + ')';
        el.style.transformOrigin = cx + '% ' + cy + '%';
        el.style.zIndex = String(3 + r);
        frag.appendChild(el);
        var side = cx < 50 ? -1 : 1;
        shards.push({
          el: el,
          d: Math.min(0.5, (Math.abs(cx - 50) / 50) * 0.3 + (1 - cy / 100) * 0.10 + rnd() * 0.18),
          dx: side * (4 + rnd() * 22),
          dy: 125 + rnd() * 70,
          rz: (rnd() - 0.5) * 300,
          rx: (rnd() - 0.5) * 240,
          ry: (rnd() - 0.5) * 240,
          tz: rnd() * 260
        });
      }
    }
    stage.appendChild(frag);
  }

  function updateShards(t) {
    var cr = Math.min(1, t / 0.12);
    for (var i = 0; i < shards.length; i++) {
      var s = shards[i];
      var p = Math.min(1, Math.max(0, (t - s.d) / (0.95 - s.d)));
      var crack = 1 - 0.022 * cr;
      if (p <= 0) {
        s.el.style.transform = 'scale(' + crack + ')';
        s.el.style.opacity = '1';
        s.el.style.visibility = 'visible';
      } else {
        var e = p * p;
        s.el.style.transform =
          'translate3d(' + (s.dx * p) + '%,' + (s.dy * e) + '%,' + (s.tz * p) + 'px) ' +
          'rotateX(' + (s.rx * p) + 'deg) rotateY(' + (s.ry * p) + 'deg) rotateZ(' + (s.rz * p) + 'deg) scale(' + crack + ')';
        s.el.style.opacity = '1';
        s.el.style.visibility = p >= 1 ? 'hidden' : 'visible';
      }
    }
  }

  function applyRoofProgress(pct) {
    var clamped = Math.min(100, Math.max(0, Math.round(pct)));
    roofPct = clamped;
    var range = root.querySelector('#s5-range');
    updateShards(clamped / 100);
    var stageEl = root.querySelector('.roof-stage.is-photo');
    if (stageEl) stageEl.style.setProperty('--o', String(clamped / 100));
    if (range && Number(range.value) !== clamped) range.value = String(clamped);
    if (range) {
      range.style.setProperty('--pct', clamped + '%');
      range.style.setProperty('--hrot', (-35 + Math.sin(clamped * 0.45) * 28) + 'deg');
    }
    var cap = root.querySelector('#s5-roof-cap');
    if (cap) cap.textContent = clamped >= 50 ? '拆開後：寬闊筆直的大街' : '拆開前：連綿覆蓋的不見天街屋頂';

    var nowOpen = clamped >= 94;
    if (nowOpen !== roofOpen) {
      roofOpen = nowOpen;
      LK.State.set({ s5RoofOpen: roofOpen });
      root.classList.toggle('is-daylight', roofOpen);
      root.classList.toggle('is-dark-chapter', !roofOpen);
      if (LK.App && LK.App.refreshScrollUi) LK.App.refreshScrollUi();
    }
  }

  buildShards();
  updateShards(0);

  var range = root.querySelector('#s5-range');
  if (range) {
    range.addEventListener('input', function () {
      var v = Number(range.value);
      if (prefersReducedMotion()) {
        applyRoofProgress(v >= 50 ? 100 : 0);
      } else {
        applyRoofProgress(v);
      }
    });
  }

  UI.bindSidecar(root.querySelector('#s5-press-sidecar'));
  UI.bindSidecar(root.querySelector('#s5-after-sidecar'));
};
