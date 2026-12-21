/* 封面（三畫格）：全幅鹿港中式帆船 → 文字畫格（懸念導言）→ 文字畫格（《鹿港乘桴記》昔今切換） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.cold_open = function (root) {
  var UI = LK.UI;
  var mode = 'past';

  var pastQuote = UI.field('C1-04', '精簡顯示');
  var pastPlain = UI.field('C1-04', '展開原文／白話對照');

  var e02 = (LK.COPY_DATA && LK.COPY_DATA.entries && LK.COPY_DATA.entries['E-02']) || { fields: [] };
  var nowNode = e02.fields.find(function (f) { return f.k && f.k.indexOf('今之鹿港') !== -1; }) || {};
  var nowQuote = nowNode.quote || '「人煙猶是，而蕭條矣；邑里猶是，而泬寥矣。海天蒼蒼、海水茫茫，去之五里，涸為鹽場……望之黯然可傷者，今之鹿港也。」';
  var nowPlain = (nowNode.children && nowNode.children[0] && nowNode.children[0].v) || '';

  var aShip = UI.asset('s0JunkShipCrop');

  root.innerHTML =
    /* 1. 全幅媒體：鹿港的中式帆船（滿版 cover、center 70% 保留船身與海面；左上天空標題、右下標籤） */
    '<section class="story-frame frame-media is-hero-cover" aria-label="展覽封面">' +
      '<div class="media-canvas">' +
        '<img class="media-img hero-cover-img" src="' + UI.esc(aShip.file) + '" alt="' + UI.esc(aShip.title) + '">' +
        '<header class="hero-title-block">' +
          '<h1>消失的商港</h1>' +
        '</header>' +
        '<span class="exhibit-tag hero-corner-tag">' + UI.exhibitLabel(aShip.title, aShip.era) + '</span>' +
      '</div>' +
    '</section>' +

    /* 2. 文字畫格：懸念導言與核心提問 */
    '<section class="story-frame frame-text" aria-label="懸念導言">' +
      '<div class="text-inner">' +
        '<p class="text-lead">' + UI.esc(UI.field('BG-00', '懸念導言')) + '</p>' +
        '<p class="text-question">' + UI.esc(LK.CONFIG.mainQuestion) + '</p>' +
      '</div>' +
    '</section>' +

    /* 3. 文字畫格：《鹿港乘桴記》昔之鹿港／今之鹿港切換 */
    '<section class="story-frame frame-text" aria-label="鹿港乘桴記今昔對照">' +
      '<div class="text-inner">' +
        '<div class="text-switch" role="tablist" aria-label="昔之鹿港與今之鹿港">' +
          '<button type="button" role="tab" aria-selected="true" class="sw-btn is-on" data-cmode="past">昔之鹿港</button>' +
          '<span class="sw-sep" aria-hidden="true">/</span>' +
          '<button type="button" role="tab" aria-selected="false" class="sw-btn" data-cmode="now">今之鹿港</button>' +
        '</div>' +
        '<blockquote class="text-quote" id="cold-quote">' + UI.esc(pastQuote) + '</blockquote>' +
        '<p class="text-plain" id="cold-plain">' + UI.esc(pastPlain) + '</p>' +
        '<span class="exhibit-tag">洪棄生〈鹿港乘桴記〉｜清末至日治初期</span>' +
      '</div>' +
    '</section>';

  function updatePassage() {
    var isNow = mode === 'now';
    root.querySelectorAll('[data-cmode]').forEach(function (btn) {
      var on = btn.getAttribute('data-cmode') === mode;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var qEl = root.querySelector('#cold-quote');
    var pEl = root.querySelector('#cold-plain');
    if (qEl) qEl.textContent = isNow ? nowQuote : pastQuote;
    if (pEl) pEl.textContent = isNow ? nowPlain : pastPlain;
  }

  root.querySelectorAll('[data-cmode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      mode = btn.getAttribute('data-cmode');
      updatePassage();
    });
  });
};
