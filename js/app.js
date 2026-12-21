/* 單頁連續畫格捲動引擎：掛載全展七段、頂部 2px 進度條、右側直排章節導覽、畫格淡入與鍵盤上下鍵切換 */
window.LK = window.LK || {};

LK.App = (function () {
  var CHAPTER_MAP = [
    { key: 'cold_open', id: 'ch-cover' },
    { key: 's1', id: 'ch-s1' },
    { key: 's2', id: 'ch-s2' },
    { key: 's3', id: 'ch-s3' },
    { key: 's4', id: 'ch-s4' },
    { key: 's5', id: 'ch-s5' },
    { key: 'finale', id: 'ch-finale' }
  ];

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function scrollToEl(el) {
    if (!el) return;
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }

  function go(key) {
    var found = CHAPTER_MAP.find(function (c) { return c.key === key || c.id === key; });
    var el = found ? document.getElementById(found.id) : document.getElementById('ch-cover');
    scrollToEl(el);
  }

  /* 更新頂部 2px 進度條與右側直排導覽亮起與深淺反白 */
  function updateScrollUi() {
    var prog = document.getElementById('lk-progress');
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var ratio = Math.min(1, Math.max(0, window.scrollY / docH));
    if (prog) prog.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';

    var midY = window.innerHeight * 0.45;
    var activeId = '';
    var railIds = ['ch-s1', 'ch-s2', 'ch-s3', 'ch-s4', 'ch-s5', 'ch-finale'];
    for (var i = 0; i < railIds.length; i++) {
      var el = document.getElementById(railIds[i]);
      if (!el) continue;
      var r = el.getBoundingClientRect();
      if (r.top <= midY && r.bottom >= midY) {
        activeId = railIds[i];
        break;
      }
    }

    var rail = document.getElementById('lk-rail');
    var frames = document.querySelectorAll('.story-frame');
    var vh = window.innerHeight || 900;
    for (var v = 0; v < frames.length; v++) {
      var vr = frames[v].getBoundingClientRect();
      if (vr.top < vh * 1.15 && vr.bottom > -vh * 0.2) {
        frames[v].classList.add('is-visible');
      }
    }

    if (rail) {
      rail.querySelectorAll('.rail-btn').forEach(function (btn) {
        var on = btn.getAttribute('data-jump') === activeId;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-current', on ? 'true' : 'false');
      });

      /* 檢查視窗中央所在畫格是否為深底（墨色 #171513 或章節扉頁深漸層），同步切換右側直排文字明暗 */
      var onDark = false;
      for (var f = 0; f < frames.length; f++) {
        var fr = frames[f].getBoundingClientRect();
        if (fr.top <= midY && fr.bottom >= midY) {
          var ch = frames[f].closest('.story-chapter');
          onDark = frames[f].classList.contains('is-dark') ||
            frames[f].classList.contains('is-photo-cover') ||
            (ch && ch.classList.contains('is-dark-chapter') && !frames[f].classList.contains('is-light-override'));
          break;
        }
      }
      rail.classList.toggle('is-on-dark', !!onDark);
    }

    var topTools = document.getElementById('lk-top-tools');
    if (topTools) {
      var topOnDark = false;
      var topY = 28;
      for (var t = 0; t < frames.length; t++) {
        var tr = frames[t].getBoundingClientRect();
        if (tr.top <= topY && tr.bottom >= topY) {
          var tch = frames[t].closest('.story-chapter');
          topOnDark = frames[t].classList.contains('is-dark') ||
            frames[t].classList.contains('is-photo-cover') ||
            (tch && tch.classList.contains('is-dark-chapter') && !frames[t].classList.contains('is-light-override'));
          break;
        }
      }
      topTools.classList.toggle('is-on-dark', !!topOnDark);
    }
  }

  /* 畫格淡入觀察器（減少動態效果時直接顯示） */
  function setupFrameReveal() {
    var frames = document.querySelectorAll('.story-frame');
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      frames.forEach(function (f) { f.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (ent) {
        if (ent.isIntersecting) {
          ent.target.classList.add('is-visible');
        }
      });
    }, { threshold: 0.06 });
    frames.forEach(function (f) { io.observe(f); });
  }

  /* 鍵盤上下鍵逐畫格切換（不干擾表單、燈箱或互動拉桿） */
  function stepFrame(dir) {
    var stops = Array.prototype.slice.call(document.querySelectorAll('.story-frame, .sc-step'));
    if (!stops.length) return;
    var curY = window.scrollY;
    var target = null;
    if (dir > 0) {
      for (var i = 0; i < stops.length; i++) {
        var top = stops[i].getBoundingClientRect().top + curY;
        if (top > curY + 48) { target = stops[i]; break; }
      }
    } else {
      for (var j = stops.length - 1; j >= 0; j--) {
        var top2 = stops[j].getBoundingClientRect().top + curY;
        if (top2 < curY - 48) { target = stops[j]; break; }
      }
    }
    if (target) scrollToEl(target);
  }

  function mountAll() {
    var ch5 = document.getElementById('ch-s5');
    if (ch5) {
      ch5.classList.add('is-dark-chapter');
      ch5.classList.remove('is-daylight');
    }
    CHAPTER_MAP.forEach(function (c) {
      var el = document.getElementById(c.id);
      var fn = LK.Scenes && LK.Scenes[c.key];
      if (el && typeof fn === 'function') fn(el);
    });
    setupFrameReveal();
    updateScrollUi();
  }

  function resetExhibition() {
    LK.State.reset();
    LK.UI.closeZoom();
    LK.UI.closeModal();
    mountAll();
    try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
    updateScrollUi();
  }

  function init() {
    mountAll();

    /* 全域點擊委派（放大燈箱、關於本展、重新開始、右側導覽與回到封面） */
    document.addEventListener('click', function (e) {
      var target = e.target;
      if (!target || !target.closest) return;

      var zoomBtn = target.closest('[data-zoom]');
      if (zoomBtn) {
        LK.UI.openZoom(zoomBtn.getAttribute('data-zoom'));
        return;
      }

      var aboutBtn = target.closest('[data-open-about]');
      if (aboutBtn) {
        LK.UI.openAbout();
        return;
      }

      var resetBtn = target.closest('[data-open-reset]');
      if (resetBtn) {
        LK.UI.openResetConfirm();
        return;
      }

      var jumpBtn = target.closest('[data-jump]');
      if (jumpBtn) {
        scrollToEl(document.getElementById(jumpBtn.getAttribute('data-jump')));
        return;
      }

      var goBtn = target.closest('[data-go]');
      if (goBtn) {
        go(goBtn.getAttribute('data-go'));
      }
    });

    /* 鍵盤導覽：Esc 關閉燈箱、ArrowDown／ArrowUp 切換畫格 */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        LK.UI.closeZoom();
        LK.UI.closeModal();
        return;
      }
      var lb = document.getElementById('lk-lightbox');
      var md = document.getElementById('lk-modal');
      if ((lb && !lb.hidden) || (md && !md.hidden)) return;
      var tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        stepFrame(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        stepFrame(-1);
      }
    });

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        updateScrollUi();
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    setupFrameReveal();
    updateScrollUi();

    /* ?align=1 直接跳至第一現場地圖互動台，方便團隊微調控制點 */
    try {
      var params = new URLSearchParams(window.location.search);
      if (params.get('align') === '1') {
        var mapFrame = document.getElementById('s1-map-frame');
        if (mapFrame) {
          requestAnimationFrame(function () { mapFrame.scrollIntoView({ behavior: 'auto' }); });
        }
      }
    } catch (e) {}
  }

  document.addEventListener('DOMContentLoaded', init);

  return { go: go, refreshScrollUi: updateScrollUi, resetExhibition: resetExhibition };
})();
