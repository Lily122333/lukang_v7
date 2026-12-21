/* 第一現場・港（四畫格）：章節扉頁 → 互動台（相似轉換＋重疊裁切拉簾＋透明度小滑桿＋?align=1 對位與海岸線檢核）→ 三欄說明（S1-01～03）→ 全幅（日茂行） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.s1 = function (root) {
  var UI = LK.UI;
  var sc = LK.CONFIG.scenes[0];
  var cfg = LK.CONFIG.s1Maps;

  var isAlignMode = false;
  try {
    isAlignMode = new URLSearchParams(window.location.search).get('align') === '1';
  } catch (e) {
    isAlignMode = false;
  }

  var aPast = UI.asset(cfg.past);
  var aToday = UI.asset(cfg.today);
  var aRimao = UI.asset('rimaoHang');
  var PAST_W = (aPast && aPast.w) || 1500;
  var PAST_H = (aPast && aPast.h) || 1000;
  var TODAY_W = (aToday && aToday.w) || 1500;
  var TODAY_H = (aToday && aToday.h) || 1000;

  var splitPct = 50;
  var alphaVal = isAlignMode ? 55 : 100;
  var showCoast = true;
  var showAlignCoast = true;
  var zoom = 1.0;
  var centerX = 0.5;
  var centerY = 0.5;
  var overlap = { x0: 0, y0: 0, x1: 1, y1: 1 };

  function clonePoints(list) {
    return (list || []).map(function (p) {
      return { name: p.name, src: [p.src[0], p.src[1]], dst: [p.dst[0], p.dst[1]] };
    });
  }
  var controlPoints = clonePoints(cfg.controlPoints);
  var alignEditIdx = 0;
  var alignStage = 'src';
  var copyNotice = '';

  var FOCUSES = [
    { label: '地理優勢', note: UI.field('S1-01', '正文') },
    { label: '政策制度', note: UI.field('S1-02', '正文') },
    { label: '商業網絡與資本累積', note: UI.field('S1-03', '正文') }
  ];

  /* ── 2D 相似轉換求解（僅允許旋轉、等比例縮放與平移，完全禁止斜拉變形） ──
   * 於真實像素座標求解：x_px = a*u_px - b*v_px + tx, y_px = b*u_px + a*v_px + ty */
  function solveSimilarity(points) {
    var valid = (points || []).filter(function (p) {
      return p && p.src && p.dst && p.src.length === 2 && p.dst.length === 2;
    });
    if (valid.length < 2) {
      return { a: 1, b: 0, tx: 0, ty: 0, scale: 1, angleDeg: 0 };
    }
    var n = valid.length;
    var mu = 0, mv = 0, mx = 0, my = 0;
    for (var i = 0; i < n; i++) {
      mu += valid[i].src[0] * PAST_W;
      mv += valid[i].src[1] * PAST_H;
      mx += valid[i].dst[0] * TODAY_W;
      my += valid[i].dst[1] * TODAY_H;
    }
    mu /= n; mv /= n; mx /= n; my /= n;

    var D = 0, numA = 0, numB = 0;
    for (var j = 0; j < n; j++) {
      var du = valid[j].src[0] * PAST_W - mu;
      var dv = valid[j].src[1] * PAST_H - mv;
      var dx = valid[j].dst[0] * TODAY_W - mx;
      var dy = valid[j].dst[1] * TODAY_H - my;
      D += du * du + dv * dv;
      numA += du * dx + dv * dy;
      numB += du * dy - dv * dx;
    }
    if (D < 1e-6) {
      return { a: 1, b: 0, tx: mx - mu, ty: my - mv, scale: 1, angleDeg: 0 };
    }
    var a = numA / D;
    var b = numB / D;
    var tx = mx - (a * mu - b * mv);
    var ty = my - (b * mu + a * mv);
    return {
      a: a,
      b: b,
      tx: tx,
      ty: ty,
      scale: Math.hypot(a, b),
      angleDeg: Math.atan2(b, a) * 180 / Math.PI
    };
  }

  /* 將 1930 正規化座標 (u,v) 依相似轉換投影至今日地圖正規化座標 (x,y) */
  function projectToToday(S, u, v) {
    var uPx = u * PAST_W;
    var vPx = v * PAST_H;
    var xPx = S.a * uPx - S.b * vPx + S.tx;
    var yPx = S.b * uPx + S.a * vPx + S.ty;
    return [xPx / TODAY_W, yPx / TODAY_H];
  }

  /* 計算兩張圖嚴格重疊之最大內接軸對齊矩形（排除 1930 歪斜外框與黑邊） */
  function computeOverlapRect(S) {
    var ub = cfg.pastUsableBounds || [0.056, 0.032, 0.962, 0.955];
    var tl = projectToToday(S, ub[0], ub[1]);
    var tr = projectToToday(S, ub[2], ub[1]);
    var br = projectToToday(S, ub[2], ub[3]);
    var bl = projectToToday(S, ub[0], ub[3]);
    var x0 = Math.max(0, tl[0], bl[0]);
    var x1 = Math.min(1, tr[0], br[0]);
    var y0 = Math.max(0, tl[1], tr[1]);
    var y1 = Math.min(1, bl[1], br[1]);
    if (x1 - x0 < 0.25 || y1 - y0 < 0.25) {
      return { x0: 0, y0: 0, x1: 1, y1: 1 };
    }
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }

  function clampCamera() {
    zoom = clamp(zoom, 1.0, 3.2);
    var ovW = overlap.x1 - overlap.x0;
    var ovH = overlap.y1 - overlap.y0;
    var halfX = (0.5 * ovW) / zoom;
    var halfY = (0.5 * ovH) / zoom;
    centerX = clamp(centerX, overlap.x0 + halfX, overlap.x1 - halfX);
    centerY = clamp(centerY, overlap.y0 + halfY, overlap.y1 - halfY);
  }

  function buildCoastSvg(S) {
    var html = '';
    if (showCoast && cfg.coastline1930 && cfg.coastline1930.length >= 2) {
      var pts = cfg.coastline1930.map(function (pt) {
        var p = projectToToday(S, pt[0], pt[1]);
        return (p[0] * TODAY_W).toFixed(1) + ',' + (p[1] * TODAY_H).toFixed(1);
      });
      var dStr = 'M ' + pts.join(' L ');
      var midPt = projectToToday(S, 0.757, 0.522);
      var mx = (midPt[0] * TODAY_W - 14).toFixed(1);
      var my = (midPt[1] * TODAY_H - 12).toFixed(1);
      html += '<path class="s1-coast-halo" d="' + dStr + '"/>' +
        '<path class="s1-coast-path" d="' + dStr + '"/>' +
        '<text x="' + mx + '" y="' + my + '" text-anchor="end" class="s1-coast-lbl-halo">1930 海岸線</text>' +
        '<text x="' + mx + '" y="' + my + '" text-anchor="end" class="s1-coast-lbl">1930 海岸線</text>';
    }
    return html;
  }

  var reasonsColsHtml = FOCUSES.map(function (f) {
    return '<article class="s1-reason-col">' +
      '<h3>' + UI.esc(f.label) + '</h3>' +
      '<p>' + UI.esc(f.note) + '</p>' +
    '</article>';
  }).join('');

  root.innerHTML =
    /* 1. 章節扉頁 */
    '<section class="story-frame frame-cover is-photo-cover" aria-label="第一現場：港">' +
      '<div class="cover-backdrop" style="background-image:url(\'' + UI.esc(aPast.file) + '\');background-position:76% 62%" aria-hidden="true"></div>' +
      '<div class="cover-scrim" aria-hidden="true"></div>' +
      '<div class="cover-inner">' +
        '<p class="cover-char" aria-hidden="true">港</p>' +
        '<div class="cover-copy">' +
          '<h2 class="cover-title">' + UI.esc(sc.title) + '</h2>' +
          '<p class="cover-lead">' + UI.esc(sc.lead) + '</p>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 2. 互動台：純拉簾比對（移除放大鏡與模式切換鈕；透明度收為拉簾旁小滑桿；嚴格裁切於兩圖重疊區） */
    '<section class="story-frame frame-stage" id="s1-map-frame" aria-label="古今地圖拉簾比對互動台">' +
      '<div class="stage-body">' +
        '<div class="s1-top-controls">' +
          '<div class="s1-alpha-ctrl">' +
            '<label for="s1-alpha-range">1930 海圖透明度</label>' +
            '<input type="range" id="s1-alpha-range" class="s1-alpha-range" min="0" max="100" value="' + alphaVal + '" aria-label="調整 1930 海圖透明度">' +
            '<span id="s1-alpha-val">' + alphaVal + '%</span>' +
          '</div>' +
          '<div class="s1-right-ctrls">' +
            '<button type="button" class="s1-coast-btn is-on" id="s1-coast-btn" aria-pressed="true">1930 海岸線</button>' +
          '</div>' +
        '</div>' +

        '<div class="s1-stage" id="s1-stage" tabindex="0" aria-label="1930 鹿港泊地海圖與今日地圖對位拉簾比對">' +
          /* 今日地圖世界層（尺寸對應完整今日地圖，由外層 stage 裁切至重疊矩形） */
          '<div class="s1-world" id="s1-world-today">' +
            '<img class="s1-map-img" src="' + UI.esc(aToday.file) + '" alt="' + UI.esc(aToday.title) + '" draggable="false">' +
          '</div>' +

          /* 1930 海圖拉簾裁切層 */
          '<div class="s1-past-clip" id="s1-past-clip">' +
            '<div class="s1-world" id="s1-world-past">' +
              '<img class="s1-past-img" id="s1-past-img" src="' + UI.esc(aPast.file) + '" alt="' + UI.esc(aPast.title) + '" draggable="false">' +
            '</div>' +
          '</div>' +

          /* 1930 海岸線 SVG 疊層 */
          '<div class="s1-world s1-world-svg" id="s1-world-svg" aria-hidden="true">' +
            '<svg class="s1-overlay-svg" id="s1-overlay-svg" viewBox="0 0 ' + TODAY_W + ' ' + TODAY_H + '" preserveAspectRatio="none"></svg>' +
          '</div>' +

          '<span class="s1-era-mark is-left">1930</span>' +
          '<span class="s1-era-mark is-right">今日</span>' +

          '<div class="s1-swipe-line" id="s1-swipe-line" aria-hidden="true"></div>' +
          '<button type="button" class="s1-swipe-hit" id="s1-swipe-hit" role="slider" aria-label="左右拖曳比對 1930 與今日地圖" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">' +
            '<span class="s1-swipe-knob" aria-hidden="true"><span></span><span></span></span>' +
          '</button>' +
        '</div>' +

        '<div class="s1-bottom-bar" id="s1-bottom-bar">' +
          '<p class="stage-hint" id="s1-mode-hint">左右拖曳中線比對　·　' + UI.exhibitLabel(aPast.title, aPast.era) + ' ／ ' + UI.exhibitLabel(aToday.title, aToday.era) + '</p>' +
          '<div class="s1-zoom-ctrl" aria-label="地圖縮放">' +
            '<button type="button" class="s1-zbtn" data-zoom-act="in" aria-label="放大地圖">＋</button>' +
            '<button type="button" class="s1-zbtn" data-zoom-act="out" aria-label="縮小地圖">−</button>' +
            '<button type="button" class="s1-zbtn" data-zoom-act="reset" id="s1-zoom-reset" hidden>重設</button>' +
          '</div>' +
        '</div>' +

        (isAlignMode ? '<div class="s1-align-panel" id="s1-align-panel"></div>' : '') +
      '</div>' +
    '</section>' +

    /* 3. 獨立全屏展板：小引子「一府二鹿三艋舺」＋ 放大三欄主角說明（無圖片） */
    '<section class="story-frame frame-text s1-reasons-frame" id="s1-reasons" aria-label="為什麼是鹿港？">' +
      '<div class="s1-reasons-inner">' +
        '<header class="s1-hero-quote">' +
          '<h2 class="s1-hero-phrase">一府二鹿三艋舺</h2>' +
          '<span class="s1-hero-rule" aria-hidden="true"></span>' +
        '</header>' +
        '<div class="s1-three-cols">' + reasonsColsHtml + '</div>' +
      '</div>' +
    '</section>' +

    /* 4. 全幅媒體：日茂行 */
    '<section class="story-frame frame-media is-landscape" aria-label="鹿港日茂行">' +
      '<div class="media-canvas">' +
        '<img class="media-img" src="' + UI.esc(aRimao.file) + '" alt="' + UI.esc(aRimao.title) + '">' +
        '<div class="media-scrim" aria-hidden="true"></div>' +
        '<div class="media-overlay">' +
          '<h2>日茂行</h2>' +
          '<p>' + UI.esc(UI.field('E-02', '2. 日茂行')) + '</p>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aRimao.title, aRimao.era) + '</span>' +
        '</div>' +
      '</div>' +
    '</section>';

  var stageEl = root.querySelector('#s1-stage');
  var topControlsEl = root.querySelector('.s1-top-controls');
  var bottomBarEl = root.querySelector('#s1-bottom-bar');
  var worldToday = root.querySelector('#s1-world-today');
  var worldPast = root.querySelector('#s1-world-past');
  var worldSvg = root.querySelector('#s1-world-svg');
  var pastClip = root.querySelector('#s1-past-clip');
  var pastImg = root.querySelector('#s1-past-img');
  var overlaySvg = root.querySelector('#s1-overlay-svg');
  var swipeLine = root.querySelector('#s1-swipe-line');
  var swipeHit = root.querySelector('#s1-swipe-hit');
  var alphaRange = root.querySelector('#s1-alpha-range');
  var alphaValEl = root.querySelector('#s1-alpha-val');
  var modeHintEl = root.querySelector('#s1-mode-hint');
  var coastBtn = root.querySelector('#s1-coast-btn');

  var tagSuffix = '　·　' + aPast.title + '｜' + aPast.era + ' ／ ' + aToday.title + '｜' + aToday.era;

  /* 更新重疊矩形、相似轉換矩陣與世界尺寸 */
  function updateSimilarityAndOverlap(resetCenter) {
    if (!stageEl || !pastImg) return;
    var S = solveSimilarity(controlPoints);
    overlap = computeOverlapRect(S);

    var ovW = overlap.x1 - overlap.x0;
    var ovH = overlap.y1 - overlap.y0;
    var aspect = (ovW * TODAY_W) / (ovH * TODAY_H);
    /* 嚴格鎖定容器寬高比等於重疊區真實像素比例，避免 max-height 造成今日地圖或 SVG 水平拉長 */
    var maxH = Math.round((window.innerHeight || 900) * 0.74);
    var parentW = (stageEl.parentElement && stageEl.parentElement.clientWidth) || 1200;
    var targetW = Math.min(parentW, Math.round(maxH * aspect));
    stageEl.style.width = targetW + 'px';
    stageEl.style.height = Math.round(targetW / aspect) + 'px';
    stageEl.style.aspectRatio = 'auto';
    if (topControlsEl) topControlsEl.style.width = targetW + 'px';
    if (bottomBarEl) bottomBarEl.style.width = targetW + 'px';

    if (resetCenter) {
      centerX = (overlap.x0 + overlap.x1) * 0.5;
      centerY = (overlap.y0 + overlap.y1) * 0.5;
    }

    var stageW = targetW;
    var stageH = Math.round(targetW / aspect);
    /* 世界容器完整大小（放大至今日地圖全幅，且 worldW/TODAY_W === worldH/TODAY_H 等比例無拉扯） */
    var worldW = stageW / ovW;
    var worldH = stageH / ovH;

    [worldToday, worldPast, worldSvg].forEach(function (el) {
      if (!el) return;
      el.style.width = worldW.toFixed(2) + 'px';
      el.style.height = worldH.toFixed(2) + 'px';
    });

    /* pastImg 維持真實像素比例（PAST_W/TODAY_W × worldW），再套純歐氏相似矩陣 (a, b, -b, a, tx, ty) */
    var cssScale = worldW / TODAY_W;
    pastImg.style.width = (PAST_W * cssScale).toFixed(2) + 'px';
    pastImg.style.height = (PAST_H * cssScale).toFixed(2) + 'px';
    pastImg.style.transform = 'matrix(' + [
      S.a.toFixed(6),
      S.b.toFixed(6),
      (-S.b).toFixed(6),
      S.a.toFixed(6),
      (S.tx * cssScale).toFixed(2),
      (S.ty * cssScale).toFixed(2)
    ].join(',') + ')';

    updateCamera(false);
    updateSvgOverlays();
  }

  function updateSvgOverlays() {
    var S = solveSimilarity(controlPoints);
    if (overlaySvg) overlaySvg.innerHTML = buildCoastSvg(S);
  }

  function updateCamera(animate) {
    if (!stageEl) return;
    clampCamera();
    var ovW = overlap.x1 - overlap.x0;
    var ovH = overlap.y1 - overlap.y0;
    var stageW = stageEl.clientWidth || 1000;
    var stageH = stageEl.clientHeight || 670;
    var worldW = stageW / ovW;
    var worldH = stageH / ovH;
    var tx = stageW * 0.5 - centerX * worldW * zoom;
    var ty = stageH * 0.5 - centerY * worldH * zoom;
    var tr = 'translate3d(' + tx.toFixed(2) + 'px,' + ty.toFixed(2) + 'px,0) scale(' + zoom.toFixed(4) + ')';
    [worldToday, worldPast, worldSvg].forEach(function (el) {
      if (!el) return;
      el.classList.toggle('is-smooth', !!animate);
      el.style.transform = tr;
    });
    stageEl.classList.toggle('is-zoomed', zoom > 1.02);
    var resetBtn = root.querySelector('#s1-zoom-reset');
    if (resetBtn) resetBtn.hidden = zoom <= 1.02;
  }

  function updateSwipeView() {
    if (!stageEl) return;
    pastClip.style.opacity = (alphaVal / 100).toFixed(2);
    pastClip.style.clipPath = 'inset(0 ' + (100 - splitPct).toFixed(3) + '% 0 0)';
    swipeLine.style.left = 'calc(' + splitPct.toFixed(3) + '% - ' + ((splitPct / 100) * 2).toFixed(2) + 'px)';
    if (swipeHit) {
      swipeHit.style.left = 'clamp(16px, ' + splitPct.toFixed(3) + '%, calc(100% - 16px))';
      swipeHit.setAttribute('aria-valuenow', String(Math.round(splitPct)));
    }
    if (modeHintEl) {
      modeHintEl.textContent = (zoom > 1.02 ? '拖曳中線比對，拖曳地圖移動' : '左右拖曳中線比對') + tagSuffix;
    }
  }

  /* ── ?align=1 對位微調與海岸線貼合檢核工具 ── */
  function formatConfigPoints() {
    return 'controlPoints: [\n' + controlPoints.map(function (p) {
      return "  { name: '" + p.name.replace(/'/g, "\\'") + "', src: [" +
        p.src[0].toFixed(3) + ', ' + p.src[1].toFixed(3) + '], dst: [' +
        p.dst[0].toFixed(3) + ', ' + p.dst[1].toFixed(3) + '] }';
    }).join(',\n') + '\n]';
  }

  function renderAlignPanel() {
    if (!isAlignMode) return;
    var panel = root.querySelector('#s1-align-panel');
    if (!panel) return;
    var S = solveSimilarity(controlPoints);
    var angleWarn = Math.abs(S.angleDeg) > 5;

    var errs = controlPoints.map(function (p) {
      var pr = projectToToday(S, p.src[0], p.src[1]);
      return Math.hypot((pr[0] - p.dst[0]) * TODAY_W, (pr[1] - p.dst[1]) * TODAY_H);
    });
    var avgErr = errs.length ? (errs.reduce(function (acc, v) { return acc + v; }, 0) / errs.length) : 0;

    var srcPins = controlPoints.map(function (p, i) {
      return '<span class="al-pin' + (i === alignEditIdx ? ' is-act' : '') + '" style="left:' + (p.src[0] * 100) + '%;top:' + (p.src[1] * 100) + '%">' + (i + 1) + '</span>';
    }).join('');
    var dstPins = controlPoints.map(function (p, i) {
      return '<span class="al-pin' + (i === alignEditIdx ? ' is-act' : '') + '" style="left:' + (p.dst[0] * 100) + '%;top:' + (p.dst[1] * 100) + '%">' + (i + 1) + '</span>';
    }).join('');

    /* 疊在 1930 海圖原圖上的海岸線檢核 SVG */
    var coastCheckSvg = '';
    if (showAlignCoast && cfg.coastline1930 && cfg.coastline1930.length >= 2) {
      var cPts = cfg.coastline1930.map(function (pt) {
        return (pt[0] * PAST_W).toFixed(1) + ',' + (pt[1] * PAST_H).toFixed(1);
      });
      coastCheckSvg = '<svg class="al-coast-svg" viewBox="0 0 ' + PAST_W + ' ' + PAST_H + '" preserveAspectRatio="none" aria-hidden="true">' +
        '<path d="M ' + cPts.join(' L ') + '" fill="none" stroke="rgba(23,21,19,0.72)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M ' + cPts.join(' L ') + '" fill="none" stroke="#d93822" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
    }

    var rows = controlPoints.map(function (p, i) {
      return '<div class="al-row' + (i === alignEditIdx ? ' is-act' : '') + '" data-al-sel="' + i + '">' +
        '<span>' + (i + 1) + '</span>' +
        '<input type="text" class="al-name" data-al-name="' + i + '" value="' + UI.esc(p.name) + '" aria-label="控制點名稱">' +
        '<span>1930: ' + p.src[0].toFixed(3) + ', ' + p.src[1].toFixed(3) + '</span>' +
        '<span>今日: ' + p.dst[0].toFixed(3) + ', ' + p.dst[1].toFixed(3) + '</span>' +
        '<span>' + errs[i].toFixed(1) + 'px</span>' +
        (controlPoints.length > 2 ? '<button type="button" class="text-action" data-al-del="' + i + '">移除</button>' : '<span></span>') +
      '</div>';
    }).join('');

    panel.innerHTML =
      '<div class="al-head">' +
        '<div>' +
          '<h3>相似轉換對位工具</h3>' +
          '<span class="exhibit-tag">旋轉角 ' + S.angleDeg.toFixed(2) + '° · 縮放比 ' + S.scale.toFixed(4) + ' · 平均誤差 ' + avgErr.toFixed(1) + ' px · 目前選取第 ' + (alignEditIdx + 1) + ' 點（下一步點' + (alignStage === 'src' ? '左圖 1930' : '右圖今日') + '）</span>' +
        '</div>' +
        '<div class="al-actions">' +
          '<label class="al-check"><input type="checkbox" id="al-coast-toggle"' + (showAlignCoast ? ' checked' : '') + '> 疊繪 1930 海岸線檢查貼合</label>' +
          '<button type="button" class="text-action" data-al-add="1">新增控制點</button>' +
          '<button type="button" class="text-action" data-al-reset="1">恢復預設</button>' +
          '<button type="button" class="text-action is-accent" data-al-copy="1">複製控制點座標</button>' +
        '</div>' +
      '</div>' +
      (angleWarn ? '<p class="al-warn" role="alert">警告：目前旋轉角為 ' + S.angleDeg.toFixed(2) + '°（已超過 5°），控制點可能有誤，請重新核對地標位置。</p>' : '') +
      (copyNotice ? '<p class="exhibit-tag">' + UI.esc(copyNotice) + '</p>' : '') +
      '<div class="al-pair">' +
        '<div><span class="exhibit-tag">1. 1930 鹿港泊地海圖（點擊更新控制點）</span><div class="al-map-box' + (alignStage === 'src' ? ' is-target' : '') + '" data-al-pick="src"><img src="' + UI.esc(aPast.file) + '" alt="1930 海圖" draggable="false">' + coastCheckSvg + srcPins + '</div></div>' +
        '<div><span class="exhibit-tag">2. 今日地圖（點擊更新對應點）</span><div class="al-map-box' + (alignStage === 'dst' ? ' is-target' : '') + '" data-al-pick="dst"><img src="' + UI.esc(aToday.file) + '" alt="今日地圖" draggable="false">' + dstPins + '</div></div>' +
      '</div>' +
      rows +
      '<textarea class="al-out" readonly rows="7" aria-label="controlPoints 輸出">' + UI.esc(formatConfigPoints()) + '</textarea>';

    var coastCheck = panel.querySelector('#al-coast-toggle');
    if (coastCheck) {
      coastCheck.addEventListener('change', function () {
        showAlignCoast = !!coastCheck.checked;
        renderAlignPanel();
      });
    }
    panel.querySelectorAll('[data-al-sel]').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON') return;
        alignEditIdx = Number(el.getAttribute('data-al-sel'));
        alignStage = 'src';
        renderAlignPanel();
      });
    });
    panel.querySelectorAll('[data-al-name]').forEach(function (inp) {
      inp.addEventListener('input', function () {
        var idx = Number(inp.getAttribute('data-al-name'));
        if (controlPoints[idx]) controlPoints[idx].name = inp.value;
        var out = panel.querySelector('.al-out');
        if (out) out.value = formatConfigPoints();
      });
    });
    panel.querySelectorAll('[data-al-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        controlPoints.splice(Number(btn.getAttribute('data-al-del')), 1);
        alignEditIdx = Math.max(0, Math.min(alignEditIdx, controlPoints.length - 1));
        alignStage = 'src';
        updateSimilarityAndOverlap(false);
        renderAlignPanel();
      });
    });
    panel.querySelectorAll('[data-al-pick]').forEach(function (box) {
      box.addEventListener('click', function (e) {
        var side = box.getAttribute('data-al-pick');
        var rect = box.getBoundingClientRect();
        var nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
        var ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);
        controlPoints[alignEditIdx][side] = [nx, ny];
        alignStage = side === 'src' ? 'dst' : 'src';
        copyNotice = '';
        updateSimilarityAndOverlap(false);
        renderAlignPanel();
      });
    });
    var addBtn = panel.querySelector('[data-al-add]');
    if (addBtn) addBtn.addEventListener('click', function () {
      controlPoints.push({ name: '新地標 ' + (controlPoints.length + 1), src: [0.5, 0.5], dst: [0.5, 0.5] });
      alignEditIdx = controlPoints.length - 1;
      alignStage = 'src';
      renderAlignPanel();
    });
    var rstBtn = panel.querySelector('[data-al-reset]');
    if (rstBtn) rstBtn.addEventListener('click', function () {
      controlPoints = clonePoints(cfg.controlPoints);
      alignEditIdx = 0;
      alignStage = 'src';
      copyNotice = '已恢復預設控制點。';
      updateSimilarityAndOverlap(true);
      renderAlignPanel();
    });
    var cpyBtn = panel.querySelector('[data-al-copy]');
    if (cpyBtn) cpyBtn.addEventListener('click', function () {
      var text = formatConfigPoints();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyNotice = '已複製控制點座標。';
          renderAlignPanel();
        });
      }
    });
  }

  /* ── 綁定互動事件（純拉簾＋透明度小滑桿＋縮放拖曳） ── */
  if (alphaRange) {
    alphaRange.addEventListener('input', function () {
      alphaVal = Number(alphaRange.value);
      if (alphaValEl) alphaValEl.textContent = alphaVal + '%';
      updateSwipeView();
    });
  }

  if (coastBtn) {
    coastBtn.addEventListener('click', function () {
      showCoast = !showCoast;
      coastBtn.classList.toggle('is-on', showCoast);
      coastBtn.setAttribute('aria-pressed', showCoast ? 'true' : 'false');
      updateSvgOverlays();
    });
  }

  root.querySelectorAll('[data-zoom-act]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var act = btn.getAttribute('data-zoom-act');
      if (act === 'in') zoom = clamp(zoom * 1.35, 1.0, 3.2);
      else if (act === 'out') zoom = clamp(zoom / 1.35, 1.0, 3.2);
      else {
        zoom = 1.0;
        centerX = (overlap.x0 + overlap.x1) * 0.5;
        centerY = (overlap.y0 + overlap.y1) * 0.5;
      }
      updateCamera(true);
      updateSwipeView();
    });
  });

  stageEl.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); splitPct = clamp(splitPct - 4, 0, 100); updateSwipeView(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); splitPct = clamp(splitPct + 4, 0, 100); updateSwipeView(); }
    else if (e.key === 'Home') { e.preventDefault(); splitPct = 0; updateSwipeView(); }
    else if (e.key === 'End') { e.preventDefault(); splitPct = 100; updateSwipeView(); }
  });

  var dragType = null;
  var dragStart = null;

  function setSplitFromClientX(clientX) {
    var rect = stageEl.getBoundingClientRect();
    if (!rect.width) return;
    splitPct = clamp(((clientX - rect.left) / rect.width) * 100, 0, 100);
    updateSwipeView();
  }

  stageEl.addEventListener('pointerdown', function (e) {
    var onHit = !!e.target.closest('#s1-swipe-hit');
    try { stageEl.setPointerCapture(e.pointerId); } catch (err) {}
    if (onHit) {
      dragType = 'swipe';
      if (swipeHit) swipeHit.focus({ preventScroll: true });
      return;
    }
    if (zoom <= 1.02) {
      dragType = 'swipe';
      setSplitFromClientX(e.clientX);
      return;
    }
    dragType = 'pan';
    stageEl.classList.add('is-panning');
    dragStart = { x: e.clientX, y: e.clientY, cx: centerX, cy: centerY };
  });

  stageEl.addEventListener('pointermove', function (e) {
    if (dragType === 'swipe') {
      setSplitFromClientX(e.clientX);
      return;
    }
    if (dragType === 'pan' && dragStart && zoom > 1.02) {
      var rect = stageEl.getBoundingClientRect();
      var ovW = overlap.x1 - overlap.x0;
      var ovH = overlap.y1 - overlap.y0;
      centerX = dragStart.cx - ((e.clientX - dragStart.x) / (rect.width * zoom)) * ovW;
      centerY = dragStart.cy - ((e.clientY - dragStart.y) / (rect.height * zoom)) * ovH;
      updateCamera(false);
    }
  });

  function endPointer(e) {
    if (e && e.pointerId !== undefined) {
      try { stageEl.releasePointerCapture(e.pointerId); } catch (err) {}
    }
    stageEl.classList.remove('is-panning');
    dragType = null;
    dragStart = null;
  }
  stageEl.addEventListener('pointerup', endPointer);
  stageEl.addEventListener('pointercancel', endPointer);

  stageEl.addEventListener('dblclick', function (e) {
    if (e.target.closest('#s1-swipe-hit')) return;
    var rect = stageEl.getBoundingClientRect();
    var ovW = overlap.x1 - overlap.x0;
    var ovH = overlap.y1 - overlap.y0;
    var mx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    var my = clamp((e.clientY - rect.top) / rect.height, 0, 1);
    if (zoom < 1.6) {
      centerX = centerX + ((mx - 0.5) * ovW) / zoom;
      centerY = centerY + ((my - 0.5) * ovH) / zoom;
      zoom = 1.85;
    } else {
      zoom = 1.0;
      centerX = (overlap.x0 + overlap.x1) * 0.5;
      centerY = (overlap.y0 + overlap.y1) * 0.5;
    }
    updateCamera(true);
    updateSwipeView();
  });

  var syncRaf = 0;
  function syncSize() {
    if (syncRaf) return;
    syncRaf = requestAnimationFrame(function () {
      syncRaf = 0;
      if (!document.body.contains(stageEl)) return;
      updateSimilarityAndOverlap(false);
      updateSwipeView();
    });
  }
  if (typeof ResizeObserver !== 'undefined') {
    var ro = new ResizeObserver(syncSize);
    ro.observe(stageEl);
  } else {
    window.addEventListener('resize', syncSize);
  }

  requestAnimationFrame(function () {
    updateSimilarityAndOverlap(true);
    updateSwipeView();
    if (isAlignMode) renderAlignPanel();
  });
};
