/* 共用工具：文案讀取、展品標籤、𥴊字宋體向量字形、燈箱與簡潔彈窗（無卡片、無厚框、無免責句） */
window.LK = window.LK || {};

LK.UI = (function () {
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function clean(s) {
    return String(s == null ? '' : s).replace(/`([^`]+)`/g, '$1').trim();
  }

  /* 移除報告式開頭（保留 03.md 原句事實，不增減歷史內容） */
  function cleanReportLead(s) {
    return String(s == null ? '' : s)
      .replace(/^(?:史料記載，|文獻與文化資產資料記載，|文化資產資料記載，|依據文化資產資料，)/, '')
      .replace(/然而學者研究指出，/g, '然而，');
  }

  function entry(id) {
    return (LK.COPY_DATA && LK.COPY_DATA.entries && LK.COPY_DATA.entries[id]) || null;
  }

  function field(id, key) {
    var e = entry(id);
    if (!e || !e.fields) return '';
    for (var i = 0; i < e.fields.length; i++) {
      var f = e.fields[i];
      if (f.k === key) return clean(f.v);
      if (f.children) {
        for (var j = 0; j < f.children.length; j++) {
          if (f.children[j].k === key) return clean(f.children[j].v);
        }
      }
    }
    return '';
  }

  function fieldQuote(id) {
    var e = entry(id);
    if (!e || !e.fields) return '';
    for (var i = 0; i < e.fields.length; i++) {
      if (e.fields[i].quote) return clean(e.fields[i].quote);
    }
    return '';
  }

  function children(id, parentKey) {
    var e = entry(id);
    if (!e || !e.fields) return [];
    for (var i = 0; i < e.fields.length; i++) {
      if (e.fields[i].k === parentKey) return e.fields[i].children || [];
    }
    return [];
  }

  function wallCard(id) {
    var list = (LK.COPY_DATA && LK.COPY_DATA.wall) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function asset(key) {
    return (LK.ASSETS && LK.ASSETS[key]) || null;
  }

  /* 罕見字「𥴊」（U+25D0A，上竹下敢）宋體向量字形：Mac／Windows 跨平台皆不缺字 */
  function glyphGan() {
    return '<svg class="rare-glyph" viewBox="0 0 1000 1000" aria-label="𥴊" role="img">' +
      '<g fill="currentColor">' +
      '<path transform="translate(22 608) scale(0.96 -0.75)" d="M320 705Q331 700 332 692Q334 683 318 680Q301 675 294 668Q288 662 276 644Q269 633 263 624Q257 614 251 605H390L427 653Q434 665 440 665Q447 665 459 656Q476 644 490 630Q504 617 522 597Q542 576 515 576H276Q347 535 368 504Q388 472 381 450Q373 422 357 410Q341 397 326 397Q304 397 299 432Q294 470 280 508Q267 546 244 576H231Q210 545 188 518Q166 491 141 464Q116 437 86 409Q57 381 21 349L11 363Q53 419 84 470Q116 520 140 567Q163 614 180 658Q197 703 209 748Q248 735 274 725Q300 715 320 705ZM710 716Q725 711 725 706Q725 700 709 695Q699 693 689 682Q679 671 666 647Q660 636 654 626Q649 615 643 605H793L840 666Q848 677 852 678Q857 678 868 667Q886 650 904 634Q921 617 938 598Q950 584 948 579Q947 574 932 574H679Q714 554 734 537Q755 520 764 506Q774 491 774 478Q775 464 771 451Q754 401 721 401Q708 401 700 412Q691 423 690 438Q688 472 676 508Q665 545 646 574H624Q593 526 554 482Q514 437 457 381L441 394Q474 445 498 486Q523 528 542 568Q560 609 576 652Q591 696 608 750Q642 739 664 732Q685 725 710 716Z"/>' +
      '<path transform="translate(22 850) scale(0.95 -0.695)" d="M481 684Q495 668 492 662Q490 655 473 655H317V521H431L459 574Q464 585 469 586Q474 587 488 576Q499 566 517 550Q535 533 548 519Q557 510 557 503Q574 560 590 625Q605 690 619 771Q639 765 653 760Q667 756 678 752Q690 749 700 746Q709 742 720 739Q737 733 738 725Q739 717 726 713Q713 709 706 697Q699 685 689 656Q678 620 666 588Q655 557 636 517H822L847 572Q852 583 858 584Q865 584 879 574Q891 566 899 560Q907 554 914 548Q922 541 930 533Q939 525 952 513Q964 502 962 494Q959 486 945 486H800Q817 481 834 476Q851 470 862 465Q888 454 866 442Q859 438 853 428Q847 419 842 392Q828 321 814 271Q800 221 788 186Q775 152 763 129Q751 106 741 88Q782 46 838 6Q893 -34 976 -72V-92Q901 -88 871 -125Q864 -133 860 -134Q856 -134 848 -127Q797 -85 760 -48Q722 -10 693 27Q673 4 651 -18Q629 -39 601 -60Q573 -82 538 -105Q503 -128 458 -154L445 -135Q520 -82 570 -30Q619 23 655 81Q641 109 630 140Q620 172 612 211Q604 250 598 298Q591 345 585 404Q571 378 558 357Q546 336 534 318Q521 299 507 282Q493 264 475 245L457 255Q488 318 512 375Q535 432 555 495Q551 491 541 491H440V-28Q440 -89 443 -128Q444 -136 442 -139Q440 -142 434 -146Q416 -155 404 -160Q391 -166 372 -171Q361 -173 361 -156V55Q280 27 231 10Q182 -7 155 -16Q128 -26 116 -32Q104 -37 97 -41Q84 -49 77 -45Q70 -41 67 -35Q59 -15 52 2Q44 20 31 46Q63 50 85 54Q107 59 133 64V491H86Q75 491 65 490Q55 488 50 486L31 526Q41 523 50 522Q59 521 70 521H237V655H149Q137 655 124 653Q112 651 106 648L87 690Q101 687 110 686Q120 686 135 686H350L378 737Q386 751 394 750Q401 750 418 738Q433 727 450 712Q468 698 481 684ZM623 486Q618 471 614 460Q610 448 603 437Q633 246 695 141Q708 174 718 206Q729 237 738 276Q747 315 754 365Q762 415 771 486ZM361 215H214V79L361 105ZM361 355H214V246H361ZM361 491H214V385H361Z"/>' +
      '</g></svg>';
  }

  function formatRare(text) {
    return esc(text).replace(/𥴊/g, glyphGan());
  }

  function paras(text) {
    if (!text) return '';
    return String(text).split(/\n\n+/).map(function (p) {
      return '<p>' + formatRare(p.trim()).replace(/\n/g, '<br>') + '</p>';
    }).join('');
  }

  /* 博物館展品標籤：小字 13px，僅顯示「名稱｜年代」或「示範／示意」 */
  function exhibitLabel(title, era) {
    return era ? (esc(title) + '｜' + esc(era)) : esc(title);
  }

  /* 計算不超過原始像素寬度 1.5 倍之安全顯示寬度（低解析老照片維持原尺寸或 1.15x） */
  function safeMaxWidth(a, capScale) {
    if (!a || !a.w) return 1080;
    var scale = capScale || (a.res === 'low' ? 1.0 : 1.5);
    return Math.round(a.w * scale);
  }

  /* 素淨史料圖片（無厚框、無陰影、不裁切、不超過原解析度 1.5 倍） */
  function plainImage(assetKey, opts) {
    opts = opts || {};
    var a = asset(assetKey);
    if (!a) return '';
    var title = opts.caption || a.title;
    var era = opts.era !== undefined ? opts.era : a.era;
    var maxW = opts.maxW || safeMaxWidth(a, opts.capScale);
    var src = a.file || a.web;
    return '<figure class="plain-fig' + (opts.extraClass ? ' ' + opts.extraClass : '') + '">' +
      '<button type="button" class="plain-zoom" data-zoom="' + esc(assetKey) + '" aria-label="放大：' + esc(title) + '">' +
        '<img src="' + esc(src) + '" alt="' + esc(title) + '" style="max-width:min(100%,' + maxW + 'px)" loading="lazy">' +
      '</button>' +
      '<figcaption class="exhibit-tag">' + exhibitLabel(title, era) + '</figcaption>' +
    '</figure>';
  }

  /* 通用側欄（Sidecar）滾動聯動器：捲到哪一段文字，左側固定媒體隨之淡入切換 */
  function bindSidecar(sectionEl, onChange) {
    if (!sectionEl) return;
    var steps = Array.prototype.slice.call(sectionEl.querySelectorAll('.sc-step'));
    var slides = Array.prototype.slice.call(sectionEl.querySelectorAll('.sc-slide'));
    if (!steps.length) return;

    var currentIdx = -1;
    function activate(idx) {
      if (idx === currentIdx || idx < 0 || idx >= steps.length) return;
      currentIdx = idx;
      steps.forEach(function (stEl, i) {
        stEl.classList.toggle('is-active', i === idx);
      });
      slides.forEach(function (slEl, i) {
        slEl.classList.toggle('is-active', i === idx);
      });
      if (typeof onChange === 'function') onChange(idx, steps[idx]);
    }

    steps.forEach(function (stEl, idx) {
      stEl.addEventListener('click', function (e) {
        if (e.target && e.target.closest && e.target.closest('button, a, input, label')) return;
        activate(idx);
      });
    });

    function pickClosest() {
      var targetY = window.innerHeight * 0.46;
      var bestIdx = 0;
      var bestDist = Infinity;
      for (var i = 0; i < steps.length; i++) {
        var r = steps[i].getBoundingClientRect();
        if (r.top <= targetY && r.bottom >= targetY) {
          bestIdx = i;
          bestDist = 0;
          break;
        }
        var mid = (r.top + r.bottom) * 0.5;
        var d = Math.abs(mid - targetY);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      activate(bestIdx);
    }

    var scTick = false;
    function onSideScroll() {
      if (!document.body.contains(sectionEl)) {
        window.removeEventListener('scroll', onSideScroll);
        window.removeEventListener('resize', onSideScroll);
        return;
      }
      if (scTick) return;
      scTick = true;
      requestAnimationFrame(function () {
        scTick = false;
        pickClosest();
      });
    }
    window.addEventListener('scroll', onSideScroll, { passive: true });
    window.addEventListener('resize', onSideScroll, { passive: true });

    activate(0);
    return { activate: activate };
  }

  function openAbout() {
    var modal = document.getElementById('lk-modal');
    if (!modal) return;
    modal.innerHTML =
      '<div class="modal-backdrop" data-close-modal="1"></div>' +
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-label="關於本展">' +
        '<header class="modal-head">' +
          '<div><h3>' + esc(LK.CONFIG.siteFullTitle) + '</h3></div>' +
          '<button type="button" class="text-action" data-close-modal="1" aria-label="關閉">關閉</button>' +
        '</header>' +
        '<div class="dialog-body">' +
          '<p>本展以鹿港郊商為題，依港、行、紙、街、拆五個現場，對照海圖、八郊商行、1896 年跨海交船單、清末古街道圖與 1929 至 1934 年的市區改正報刊與影像。</p>' +
          '<p>標示「名稱｜年代」者為歷史原件或實景照片；名稱標有「示範」「示意」者為本展依史料製作的輔助物件。完整參考資料收錄於結束頁。</p>' +
        '</div>' +
        '<footer class="modal-foot">' +
          '<button type="button" class="text-action is-accent" data-close-modal="1">繼續看展</button>' +
        '</footer>' +
      '</div>';
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
  }

  function openResetConfirm() {
    var modal = document.getElementById('lk-modal');
    if (!modal) return;
    modal.innerHTML =
      '<div class="modal-backdrop" data-close-modal="1"></div>' +
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-label="重新開始確認">' +
        '<header class="modal-head">' +
          '<h3>重新開始</h3>' +
          '<button type="button" class="text-action" data-close-modal="1" aria-label="關閉">關閉</button>' +
        '</header>' +
        '<div class="dialog-body">' +
          '<p>要清除目前的觀展進度，回到封面重新開始嗎？</p>' +
        '</div>' +
        '<footer class="modal-foot">' +
          '<button type="button" class="text-action" data-close-modal="1">取消</button>' +
          '<button type="button" class="text-action is-accent" data-confirm-reset="1">重新開始</button>' +
        '</footer>' +
      '</div>';
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
    var confirmBtn = modal.querySelector('[data-confirm-reset]');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', function () {
        closeModal();
        if (LK.App && LK.App.resetExhibition) LK.App.resetExhibition();
      });
    }
  }

  function openDialog(title, sub, html) {
    var modal = document.getElementById('lk-modal');
    if (!modal) return;
    modal.innerHTML =
      '<div class="modal-backdrop" data-close-modal="1"></div>' +
      '<div class="modal-dialog" role="dialog" aria-modal="true" aria-label="' + esc(title) + '">' +
        '<header class="modal-head">' +
          '<div><h3>' + formatRare(title) + '</h3>' + (sub ? '<span class="exhibit-tag">' + esc(sub) + '</span>' : '') + '</div>' +
          '<button type="button" class="text-action" data-close-modal="1" aria-label="關閉">關閉</button>' +
        '</header>' +
        '<div class="dialog-body">' + html + '</div>' +
      '</div>';
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });
  }

  function closeModal() {
    var modal = document.getElementById('lk-modal');
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = '';
  }

  function openZoom(assetKey) {
    var a = asset(assetKey);
    if (!a) return;
    var maxW = safeMaxWidth(a, a.res === 'low' ? 1.45 : 1.5);
    var lb = document.getElementById('lk-lightbox');
    if (!lb) return;
    lb.innerHTML =
      '<div class="lb-backdrop" data-close-lb="1"></div>' +
      '<div class="lb-box" role="dialog" aria-modal="true" aria-label="放大：' + esc(a.title) + '">' +
        '<button type="button" class="text-action lb-close" data-close-lb="1" aria-label="關閉">關閉</button>' +
        '<div class="lb-stage">' +
          '<img src="' + esc(a.file) + '" alt="' + esc(a.title) + '" style="max-width:min(90vw,' + maxW + 'px)">' +
        '</div>' +
        '<p class="exhibit-tag lb-cap">' + exhibitLabel(a.title, a.era) + '</p>' +
      '</div>';
    lb.hidden = false;
    lb.setAttribute('aria-hidden', 'false');
    lb.querySelectorAll('[data-close-lb]').forEach(function (el) {
      el.addEventListener('click', closeZoom);
    });
  }

  function closeZoom() {
    var lb = document.getElementById('lk-lightbox');
    if (!lb) return;
    lb.hidden = true;
    lb.setAttribute('aria-hidden', 'true');
    lb.innerHTML = '';
  }

  /* 保留介面相容（新版不再使用頂部橫列導覽） */
  function renderTopbar() {}

  return {
    esc: esc,
    cleanReportLead: cleanReportLead,
    field: field,
    fieldQuote: fieldQuote,
    children: children,
    wallCard: wallCard,
    asset: asset,
    glyphGan: glyphGan,
    formatRare: formatRare,
    paras: paras,
    exhibitLabel: exhibitLabel,
    safeMaxWidth: safeMaxWidth,
    plainImage: plainImage,
    bindSidecar: bindSidecar,
    renderTopbar: renderTopbar,
    openAbout: openAbout,
    openResetConfirm: openResetConfirm,
    openDialog: openDialog,
    closeModal: closeModal,
    openZoom: openZoom,
    closeZoom: closeZoom
  };
})();
