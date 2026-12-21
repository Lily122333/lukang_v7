/* 第二現場・行（三畫格）：章節扉頁（郊商）→ 鹿港八郊分工（古籍界欄式直排展板）→ 側欄（元昌行、慶昌行、施進益號） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.s2 = function (root) {
  var UI = LK.UI;
  var sc = LK.CONFIG.scenes[1];
  var aRimao = UI.asset('rimaoHang');

  /* 由右往左讀：最右欄泉郊，往左依序廈郊、南郊、𥴊郊、油郊、糖郊、布郊、染郊 */
  var ALL_GUILDS = [
    { id: 'quan', name: '泉郊', hall: '金長順', desc: '往返泉州對渡貿易，以彰化平原米穀與對岸布匹、藥材、建材為大宗，為鹿港最具代表性的郊組織之一。' },
    { id: 'xia', name: '廈郊', hall: '金振順', desc: '往返廈門貿易，經營南北貨、日用品與各類船貨，慶昌行曾為廈郊重要商號。' },
    { id: 'nan', name: '南郊', hall: '金進益', desc: '往來華南與南洋一帶，引進香料、雜貨與海外特產。' },
    { id: 'gan', name: '𥴊郊', hall: '金長興', desc: '批發碗盤瓷器、竹木器皿與各式生活雜貨。' },
    { id: 'you', name: '油郊', hall: '金洪福', desc: '專營花生油、芝麻油等食用油與夜間照明用燈油。' },
    { id: 'tang', name: '糖郊', hall: '金永興', desc: '收購彰化平原及中部糖廍所產蔗糖，集中裝船外銷。' },
    { id: 'bu', name: '布郊', hall: '金振萬', desc: '批發各式棉布、夏布、綢緞與成衣原料。' },
    { id: 'ran', name: '染郊', hall: '金合順', desc: '經營藍靛染料與布匹染整商貿。' }
  ];

  var bookColsHtml = ALL_GUILDS.map(function (g) {
    return '<article class="book-col">' +
      '<h3 class="book-guild-name">' + UI.formatRare(g.name) + '</h3>' +
      '<p class="book-guild-hall">' + UI.esc(g.hall) + '</p>' +
      '<p class="book-guild-desc">' + UI.esc(g.desc) + '</p>' +
    '</article>';
  }).join('');


  /* 商號側欄（元昌行、慶昌行、施進益號）：文字取自 03.md C4-04，排除謙和號（謙和號留在第三現場） */
  var casesRaw = ((LK.COPY_DATA && LK.COPY_DATA.entries && LK.COPY_DATA.entries['C4-04']) || { fields: [] }).fields
    .filter(function (f) { return f.k === null && f.children && f.children.length; });
  function parseCaseHeader(raw) {
    var clean = String(raw || '').replace(/\*\*/g, '').replace(/`/g, '').trim();
    var parts = clean.split('｜').map(function (t) { return t.trim(); }).filter(Boolean);
    return { title: parts[0] || clean, sub: parts.slice(1).join('｜') };
  }
  var merchantStepsHtml = casesRaw.filter(function (item) {
    return parseCaseHeader(item.v).title !== '謙和號';
  }).map(function (item) {
    var hd = parseCaseHeader(item.v);
    var body = UI.cleanReportLead((item.children[0] && item.children[0].v) || '');
    return '<div class="sc-step">' +
      '<h2>' + UI.esc(hd.title) + '</h2>' +
      (hd.sub ? '<p class="merchant-sub">' + UI.esc(hd.sub) + '</p>' : '') +
      '<p>' + UI.esc(body) + '</p>' +
    '</div>';
  }).join('');

  root.innerHTML =
    /* 1. 章節扉頁：日茂行滿版 ＋ 深漸層 ＋ 左側直排「行」（無導言） */
    '<section class="story-frame frame-cover is-photo-cover" aria-label="第二現場：行">' +
      '<div class="cover-backdrop" style="background-image:url(\'' + UI.esc(aRimao.file) + '\')" aria-hidden="true"></div>' +
      '<div class="cover-scrim" aria-hidden="true"></div>' +
      '<div class="cover-inner">' +
        '<p class="cover-char" aria-hidden="true">行</p>' +
        '<div class="cover-copy">' +
          '<h2 class="cover-title">' + UI.esc(sc.title) + '</h2>' +
          (sc.lead ? '<p class="cover-lead">' + UI.esc(sc.lead) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 2. 鹿港八郊分工：古籍界欄式直排展板（雙線外框＋八欄由右往左直排） */
    '<section class="story-frame frame-text s2-guilds-frame" id="s2-guilds" aria-label="鹿港八郊分工">' +
      '<div class="board-inner">' +
        '<h2 class="board-heading">鹿港八郊分工</h2>' +
        '<div class="book-frame-outer">' +
          '<div class="book-frame-inner">' +
            '<div class="book-columns">' + bookColsHtml + '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 3. 側欄：商號（元昌行、慶昌行、施進益號） */
    '<section class="story-frame frame-sidecar" id="s2-merchants-sidecar" aria-label="元昌行、慶昌行與施進益號">' +
      '<div class="sc-media">' +
        '<div class="sc-slide is-active">' +
          '<div class="merchant-typo-plate">' +
            '<span>染郊代表商號</span>' +
            '<h3>元昌行</h3>' +
            '<p>李恆福創辦</p>' +
          '</div>' +
        '</div>' +
        '<div class="sc-slide">' +
          '<div class="merchant-typo-plate">' +
            '<span>廈郊之首</span>' +
            '<h3>慶昌行</h3>' +
            '<p>陳克勸創辦</p>' +
          '</div>' +
        '</div>' +
        '<div class="sc-slide">' +
          '<div class="merchant-typo-plate">' +
            '<span>泉郊臨港船頭行</span>' +
            '<h3>施進益號</h3>' +
            '<p>施淵舉創辦</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="sc-narrative">' + merchantStepsHtml + '</div>' +
    '</section>';

  UI.bindSidecar(root.querySelector('#s2-merchants-sidecar'));
};
