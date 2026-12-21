/* 第四現場・街（五畫格，墨色 #171513）：
   扉頁（臺灣情調明信片滿版）→ 側欄（範圍、搭屋頂、在地商民眼裡、外來的人怎麼看這條街）→ 文字畫格（《彰化縣志》）
   → 側欄（文化資產：十宜樓、施進益古厝） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.s4 = function (root) {
  var UI = LK.UI;
  var sc = LK.CONFIG.scenes[3];

  var aPostcard = UI.asset('s4RoofPostcard');
  var aMapHd = UI.asset('s4OldStreetMapHdCrop');
  var aMiyo = UI.asset('s4TunnelMiyo');
  var aInterior = UI.asset('s4StreetInterior');
  var aRoof = UI.asset('oldRoof');
  var aShiyi = UI.asset('shiyiLou');
  var aShijinyi = UI.asset('shijinyi');

  var mapW = (aMapHd && aMapHd.w) || 1918;
  var localQuotes = UI.children('C3-04', '清代地方志與文人視角').map(function (c) { return c.v; });
  var noWallSentence = (UI.field('S5-04', '港口淤塞與古鎮機能的轉型困境').split('。')[0] || '') + '。';

  root.innerHTML =
    /* 1. 章節扉頁：臺灣情調明信片滿版 */
    '<section class="story-frame frame-cover is-photo-cover" aria-label="第四現場：街">' +
      '<div class="cover-backdrop" style="background-image:url(\'' + UI.esc(aPostcard.file) + '\')" aria-hidden="true"></div>' +
      '<div class="cover-scrim" aria-hidden="true"></div>' +
      '<div class="cover-inner">' +
        '<p class="cover-char" aria-hidden="true">街</p>' +
        '<div class="cover-copy" style="max-width:640px">' +
          '<h2 class="cover-title">' + UI.esc(sc.title) + '</h2>' +
          '<p class="cover-lead">' + UI.esc(sc.lead) + '</p>' +
          '<span class="exhibit-tag" style="margin-top:20px">' + UI.exhibitLabel(aPostcard.title, aPostcard.era) + '</span>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 2. 側欄：不見天街範圍、搭屋頂、在地商民眼裡與外來的人對照 */
    '<section class="story-frame frame-sidecar is-dark" id="s4-qa-sidecar" aria-label="不見天街的形成與空間">' +
      '<div class="sc-media">' +
        /* Slide 0：完整高清古街道圖（v3，依版面寬度顯示、最大不超過原寬 1918px） */
        '<div class="sc-slide is-active" data-s4-slide="map">' +
          '<button type="button" class="plain-zoom" data-zoom="s4OldStreetMapHdCrop" aria-label="放大：' + UI.esc(aMapHd.title) + '">' +
            '<img class="s4-hd-map-img" src="' + UI.esc(aMapHd.file) + '" alt="' + UI.esc(aMapHd.title) + '" style="max-width:min(100%,' + mapW + 'px)">' +
          '</button>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aMapHd.title, aMapHd.era) + '</span>' +
        '</div>' +

        /* Slide 1：三尾良次郎《鹿港のトンネル街》 */
        '<div class="sc-slide" data-s4-slide="miyo">' +
          '<button type="button" class="plain-zoom" data-zoom="s4TunnelMiyo" aria-label="放大：' + UI.esc(aMiyo.title) + '">' +
            '<img src="' + UI.esc(aMiyo.file) + '" alt="' + UI.esc(aMiyo.title) + '" style="max-width:min(100%,1190px)">' +
          '</button>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aMiyo.title, aMiyo.era) + '</span>' +
        '</div>' +

        /* Slide 2：在地商民眼裡（暖色調屋頂照） */
        '<div class="sc-slide" data-s4-slide="local">' +
          '<div class="eye-photo-wrap is-warm">' +
            '<button type="button" class="plain-zoom" data-zoom="oldRoof" aria-label="放大：' + UI.esc(aRoof.title) + '">' +
              '<img src="' + UI.esc(aRoof.file) + '" alt="' + UI.esc(aRoof.title) + '" style="max-width:min(100%,390px)">' +
            '</button>' +
            '<span class="exhibit-tag">' + UI.exhibitLabel(aRoof.title, aRoof.era) + '</span>' +
          '</div>' +
        '</div>' +

        /* Slide 3：臺大圖書館《不見天街街內》 */
        '<div class="sc-slide" data-s4-slide="interior">' +
          '<button type="button" class="plain-zoom" data-zoom="s4StreetInterior" aria-label="放大：' + UI.esc(aInterior.title) + '">' +
            '<img src="' + UI.esc(aInterior.file) + '" alt="' + UI.esc(aInterior.title) + '" style="max-width:min(100%,1271px)">' +
          '</button>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aInterior.title, aInterior.era) + '</span>' +
        '</div>' +
      '</div>' +

      '<div class="sc-narrative">' +
        '<div class="sc-step" data-s4-media="map">' +
          '<h2>沒有城牆的城市，不見天街在哪裡？</h2>' +
          '<p>' + UI.esc(UI.field('S4-01', '正文')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(noWallSentence) + '</p>' +
        '</div>' +
        '<div class="sc-step" data-s4-media="miyo">' +
          '<h2>為什麼要在街道上方搭設屋頂？</h2>' +
          '<p>' + UI.esc(UI.field('C3-04', '不見天街與「三不見」')) + '</p>' +
          '<p class="sc-step-sub">' + UI.esc(UI.field('S4-07', '說明')) + '</p>' +
        '</div>' +
        '<div class="sc-step" data-s4-media="local">' +
          '<h2>在地商民眼裡</h2>' +
          '<p class="doc-trans">「暑行不汗身，雨行不濡履。」</p>' +
          localQuotes.map(function (q) { return '<p class="sc-step-sub">' + UI.esc(q) + '</p>'; }).join('') +
        '</div>' +
        '<div class="sc-step" data-s4-media="interior">' +
          '<h2>外來的人怎麼看這條街？</h2>' +
          '<p class="doc-trans">' + UI.esc(UI.fieldQuote('S4-03')) + '</p>' +
          '<span class="exhibit-tag">〈鹿港通信 市街〉｜1897年9月16日</span>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 3. 文字畫格：S4-02《彰化縣志》引文 */
    '<section class="story-frame frame-text is-dark" aria-label="彰化縣志記載之鹿港大街">' +
      '<div class="text-inner">' +
        '<blockquote class="text-quote" style="color:var(--ink-light)">' + UI.esc(UI.fieldQuote('S4-02')) + '</blockquote>' +
        '<span class="exhibit-tag">周璽《彰化縣志》｜清代</span>' +
      '</div>' +
    '</section>' +

    /* 4. 側欄：文化資產兩格（十宜樓、施進益古厝） */
    '<section class="story-frame frame-sidecar is-dark" id="s4-heritage-sidecar" aria-label="沿街文化資產：十宜樓與施進益古厝">' +
      '<div class="sc-media">' +
        '<div class="sc-slide is-active">' +
          '<button type="button" class="plain-zoom" data-zoom="shiyiLou" aria-label="放大：' + UI.esc(aShiyi.title) + '">' +
            '<img src="' + UI.esc(aShiyi.file) + '" alt="' + UI.esc(aShiyi.title) + '" style="max-width:min(100%,958px)">' +
          '</button>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aShiyi.title, aShiyi.era) + '</span>' +
        '</div>' +
        '<div class="sc-slide">' +
          '<button type="button" class="plain-zoom" data-zoom="shijinyi" aria-label="放大：' + UI.esc(aShijinyi.title) + '">' +
            '<img src="' + UI.esc(aShijinyi.file) + '" alt="' + UI.esc(aShijinyi.title) + '" style="max-width:min(100%,1080px)">' +
          '</button>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aShijinyi.title, aShijinyi.era) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="sc-narrative">' +
        '<div class="sc-step">' +
          '<h2>鹿港十宜樓（慶昌行）</h2>' +
          '<p>' + UI.esc(UI.field('S4-04', '第一段')) + '</p>' +
          '<p>' + UI.esc(UI.field('S4-04', '第二段')) + '</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明</summary>' +
            '<div class="fold-more-body">' +
              '<p>' + UI.esc(UI.field('S4-04', '第三段')) + '</p>' +
              '<p>' + UI.esc(UI.field('S4-04', '第四段')) + '</p>' +
              '<p>' + UI.esc(UI.field('S4-04', '第五段')) + '</p>' +
            '</div>' +
          '</details>' +
        '</div>' +
        '<div class="sc-step">' +
          '<h2>鹿港施進益古厝（施進益號）</h2>' +
          '<p>' + UI.esc(UI.field('S4-05', '第一段')) + '</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明</summary>' +
            '<div class="fold-more-body">' +
              '<p>' + UI.esc(UI.field('S4-05', '第二段')) + '</p>' +
            '</div>' +
          '</details>' +
        '</div>' +
      '</div>' +
    '</section>';


  /* Q&A 側欄聯動 */
  var qaSection = root.querySelector('#s4-qa-sidecar');
  var qaSlideMap = qaSection.querySelector('[data-s4-slide="map"]');
  var qaSlideMiyo = qaSection.querySelector('[data-s4-slide="miyo"]');
  var qaSlideLocal = qaSection.querySelector('[data-s4-slide="local"]');
  var qaSlideInt = qaSection.querySelector('[data-s4-slide="interior"]');

  UI.bindSidecar(qaSection, function (idx, stepEl) {
    var key = stepEl.getAttribute('data-s4-media');
    if (qaSlideMap) qaSlideMap.classList.toggle('is-active', key === 'map');
    if (qaSlideMiyo) qaSlideMiyo.classList.toggle('is-active', key === 'miyo');
    if (qaSlideLocal) qaSlideLocal.classList.toggle('is-active', key === 'local');
    if (qaSlideInt) qaSlideInt.classList.toggle('is-active', key === 'interior');
  });

  UI.bindSidecar(root.querySelector('#s4-heritage-sidecar'));
};
