/* 終幕與結束頁（五畫格）：全幅長源醫院 → 全幅天后宮 → 文字畫格（今之鹿港）→ 文字畫格（結語）→ 結束頁（展名旁朱印 QR Code：密室解謎）（展名、團隊、參考資料） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.finale = function (root) {
  var UI = LK.UI;
  var aChang = UI.asset('changyuanV2') || UI.asset('changyuan');
  var aTian = UI.asset('tianhou');
  /* 遊戲連結 QR Code（內嵌 SVG；若 LK.CONFIG.gameUrl 更換，需重新產生此圖） */
  var QR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 33" class="game-qr-svg" shape-rendering="crispEdges" role="img" aria-label="遊戲連結 QR Code"><path stroke="#1d1a17" d="M0 0.5h7m2 0h1m2 0h1m1 0h1m1 0h2m1 0h6m1 0h7m-33 1h1m5 0h1m1 0h2m1 0h1m4 0h1m1 0h1m2 0h4m1 0h1m5 0h1m-33 1h1m1 0h3m1 0h1m1 0h6m2 0h1m1 0h2m6 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m2 0h6m3 0h2m2 0h1m1 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m1 0h3m1 0h1m2 0h2m1 0h2m1 0h3m1 0h2m3 0h1m1 0h1m1 0h3m1 0h1m-33 1h1m5 0h1m4 0h4m3 0h2m1 0h2m1 0h1m1 0h1m5 0h1m-33 1h7m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h1m1 0h7m-24 1h1m3 0h1m1 0h1m1 0h1m2 0h1m3 0h1m-24 1h3m1 0h2m6 0h2m1 0h4m1 0h4m5 0h2m-31 1h2m1 0h1m2 0h4m1 0h1m1 0h1m3 0h7m1 0h2m1 0h2m1 0h1m-33 1h1m2 0h2m1 0h1m1 0h1m1 0h1m3 0h4m5 0h7m2 0h1m-33 1h3m1 0h1m2 0h1m1 0h2m3 0h1m1 0h1m3 0h1m6 0h1m1 0h1m1 0h2m-32 1h1m3 0h12m1 0h1m1 0h1m1 0h2m1 0h1m2 0h2m-29 1h1m1 0h3m2 0h4m3 0h1m3 0h2m2 0h2m2 0h1m2 0h2m-26 1h2m1 0h1m1 0h2m2 0h1m1 0h3m1 0h2m1 0h1m1 0h1m1 0h1m1 0h1m-31 1h1m1 0h3m3 0h2m1 0h1m1 0h3m3 0h3m1 0h1m1 0h2m1 0h3m-31 1h4m1 0h2m1 0h2m1 0h11m1 0h4m1 0h3m-30 1h1m5 0h4m2 0h2m1 0h1m3 0h2m1 0h4m1 0h2m1 0h2m-29 1h1m1 0h1m1 0h2m1 0h2m1 0h3m1 0h1m2 0h2m1 0h1m1 0h3m1 0h2m-27 1h1m2 0h3m1 0h2m1 0h5m2 0h4m2 0h1m2 0h2m-31 1h1m3 0h1m3 0h1m1 0h1m5 0h1m2 0h1m1 0h1m5 0h2m-31 1h1m1 0h1m2 0h1m1 0h1m1 0h4m1 0h2m1 0h3m1 0h1m1 0h1m2 0h1m5 0h1m-30 1h6m1 0h2m1 0h1m4 0h1m1 0h2m1 0h1m1 0h1m1 0h2m2 0h2m-32 1h1m6 0h2m1 0h1m1 0h1m3 0h2m4 0h3m1 0h1m1 0h1m-30 1h1m2 0h2m1 0h1m1 0h4m1 0h4m1 0h1m4 0h6m2 0h2m-25 1h2m2 0h1m3 0h1m2 0h2m1 0h3m3 0h2m1 0h1m-32 1h7m2 0h1m1 0h1m3 0h2m2 0h2m2 0h2m1 0h1m1 0h1m-29 1h1m5 0h1m1 0h2m1 0h1m1 0h2m1 0h1m2 0h1m1 0h4m3 0h3m-31 1h1m1 0h3m1 0h1m4 0h1m1 0h1m4 0h1m3 0h7m1 0h1m-31 1h1m1 0h3m1 0h1m1 0h3m1 0h2m4 0h1m4 0h1m3 0h1m1 0h4m-33 1h1m1 0h3m1 0h1m1 0h1m2 0h1m2 0h1m1 0h1m3 0h1m5 0h2m1 0h1m-30 1h1m5 0h1m1 0h2m4 0h2m1 0h3m2 0h3m1 0h4m2 0h1m-33 1h7m2 0h1m1 0h1m1 0h2m2 0h2m1 0h4m4 0h1m1 0h1"/></svg>';

  var e02 = (LK.COPY_DATA && LK.COPY_DATA.entries && LK.COPY_DATA.entries['E-02']) || { fields: [] };
  var nowNode = e02.fields.find(function (f) { return f.k && f.k.indexOf('今之鹿港') !== -1; }) || {};
  var nowQuote = nowNode.quote || '「人煙猶是，而蕭條矣；邑里猶是，而泬寥矣。海天蒼蒼、海水茫茫，去之五里，涸為鹽場……望之黯然可傷者，今之鹿港也。」';
  var nowPlain = (nowNode.children && nowNode.children[0] && nowNode.children[0].v) || '';

  var refs = [];
  Object.keys(LK.ASSETS || {}).forEach(function (k) {
    var a = LK.ASSETS[k];
    if (a && a.kind === '史料' && a.source) {
      refs.push('<li><strong>' + UI.esc(a.title) + '</strong>——' + UI.esc(a.source) + '</li>');
    }
  });

  root.innerHTML =
    /* 1. 全幅媒體：長源醫院（橫幅建築正面完整呈現、不裁切，顯示寬度不超過原圖 1.5 倍） */
    '<section class="story-frame frame-media is-landscape finale-changyuan finale-photo" id="finale-start" aria-label="今日鹿港：長源醫院">' +
      '<div class="media-canvas">' +
        '<img class="media-img" src="' + UI.esc(aChang.file) + '" alt="' + UI.esc(aChang.title) + '" style="max-width:min(100%,' + Math.round((aChang.w || 1500) * 1.5) + 'px)">' +
        '<div class="media-scrim" aria-hidden="true"></div>' +
        '<div class="media-overlay">' +
          '<h2>長源醫院</h2>' +
          '<p>' + UI.esc(UI.field('E-02', '4. 長源醫院／鹿港歷史影像館')) + '</p>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aChang.title, aChang.era) + '</span>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 3. 全幅媒體：天后宮（信仰） */
    '<section class="story-frame frame-media is-landscape finale-photo" aria-label="今日鹿港：信仰">' +
      '<div class="media-canvas">' +
        '<img class="media-img" src="' + UI.esc(aTian.file) + '" alt="' + UI.esc(aTian.title) + '">' +
        '<div class="media-scrim" aria-hidden="true"></div>' +
        '<div class="media-overlay">' +
          '<h2>信仰</h2>' +
          '<p>' + UI.esc(UI.field('E-02', '1. 天后宮')) + '</p>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aTian.title, aTian.era) + '</span>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 4. 文字畫格：《鹿港乘桴記》今之鹿港 */
    '<section class="story-frame frame-text" aria-label="鹿港乘桴記今之鹿港">' +
      '<div class="text-inner">' +
        '<blockquote class="text-quote">' + UI.esc(nowQuote) + '</blockquote>' +
        '<p class="text-plain">' + UI.esc(nowPlain) + '</p>' +
        '<span class="exhibit-tag">洪棄生〈鹿港乘桴記〉｜清末至日治初期</span>' +
      '</div>' +
    '</section>' +

    /* 5. 文字畫格：結語（單獨一幀，大片留白） */
    '<section class="story-frame frame-text" aria-label="展覽結語">' +
      '<div class="text-inner">' +
        '<p class="closing-statement">' + UI.esc(LK.CONFIG.closingStatement) + '</p>' +
      '</div>' +
    '</section>' +

    /* 6. 結束頁：展名、團隊、可展開參考資料 */
    '<section class="story-frame frame-text" aria-label="結束頁與參考資料">' +
      '<div class="text-inner">' +
        '<footer class="colophon">' +
          '<div class="colophon-head">' +
            '<h2 class="colophon-title">' + UI.esc(LK.CONFIG.siteFullTitle) + '</h2>' +
            /* 朱印：密室解謎遊戲入口（QR Code 以朱色印於雙線印框中，可掃描或點擊） */
            '<a class="game-seal" href="' + UI.esc(LK.CONFIG.gameUrl) + '" target="_blank" rel="noopener" aria-label="密室解謎：掃描或點擊進入">' +
              '<span class="game-seal-text" aria-hidden="true"><span class="game-seal-name">密室解謎</span><span class="game-seal-hint">掃描入內</span></span>' +
              '<span class="game-seal-stamp"><span class="game-seal-inner">' + QR_SVG + '</span></span>' +
            '</a>' +
          '</div>' +

          '<!-- REFS_START -->' +
          '<details class="refs-details">' +
            '<summary>參考資料</summary>' +
            '<ul class="refs-list">' +
              refs.join('') +
              '<li><strong>周璽纂輯，《彰化縣志》，臺灣文獻叢刊第一五六種（臺北：臺灣銀行經濟研究室，1962 年），頁 40</strong></li>' +
              '<li><strong>佚名，〈鹿港通信 市街〉，《臺灣日日新報》，1897 年 9 月 16 日，第 5 版</strong></li>' +
              '<li><strong>施添福、林會承撰，《鹿港鎮志・地理篇》（彰化：鹿港鎮公所，2000），頁 101</strong></li>' +
              '<li><strong>吳文星，《鹿港鎮志・人物篇》</strong></li>' +
              '<li><strong>《臺灣日日新報》（1897、1929、1931、1933）</strong></li>' +
              '<li><strong>《臺灣新民報》（1933 年 10 月至 11 月）</strong></li>' +
              '<li><strong>《鹿港懷古 II：鹿港懷古徵集輯》（鹿港：左羊出版社，1995）</strong></li>' +
              '<li><strong>國立臺灣大學圖書館</strong></li>' +
              '<li><strong>鹿港鎮公所</strong></li>' +
              '<li><strong>原間影像工作室－朱逸文攝影，〈長源醫院-鹿港歷史影像館〉，彰化縣文化局</strong></li>' +
              '<li><strong>林玉茹〈十九世紀末變局下鹿港郊商的肆應與貿易活動〉</strong></li>' +
              '<li><strong>洪棄生〈鹿港乘桴記〉，《洪棄生先生全集》</strong></li>' +
              '<li><strong>' + UI.esc(UI.field('C2-02', '出處')) + '</strong></li>' +
              '<li><strong>' + UI.esc(UI.field('C4-02', '出處')) + '</strong></li>' +
            '</ul>' +
          '</details>' +
          '<!-- REFS_END -->' +

          '<div class="colophon-actions">' +
            '<button type="button" class="text-action is-accent" data-go="cold_open">回到封面</button>' +
            '<button type="button" class="text-action" data-open-reset="1">重新開始</button>' +
          '</div>' +
        '</footer>' +
      '</div>' +
    '</section>';
};
