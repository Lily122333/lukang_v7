/* 第三現場・紙（六畫格）：
   純色扉頁 → 側欄（許家文書 → 人際網絡：全景、商號與船、親族、通信網路 → 四種商業書信）→ 蘇州碼靜態展示 → 單頁交船單導讀（①～④編號框＋完整釋文與白話）→ 文字畫格（雙重壓力）→ 側欄（謙和號） */
window.LK = window.LK || {};
LK.Scenes = LK.Scenes || {};

LK.Scenes.s3 = function (root) {
  var UI = LK.UI;
  var sc = LK.CONFIG.scenes[2];
  var docCfg = LK.CONFIG.s3Document;
  var aDoc = UI.asset(docCfg.assetKey);

  var transcription = docCfg.customTranscription || UI.fieldQuote('S3-04') || UI.fieldQuote('C4-02');
  var plainText = docCfg.customPlain || UI.field('C4-02', '即時白話摘要');
  var cluesData = UI.children('C4-02', '油燈照亮 3 處核心線索（直接錨定單據字樣）');

  var casesRaw = ((LK.COPY_DATA && LK.COPY_DATA.entries && LK.COPY_DATA.entries['C4-04']) || { fields: [] }).fields
    .filter(function (f) { return f.k === null && f.children && f.children.length; });

  function parseCaseHeader(raw) {
    var clean = String(raw || '').replace(/\*\*/g, '').replace(/`/g, '').trim();
    var parts = clean.split('｜').map(function (s) { return s.trim(); }).filter(Boolean);
    return {
      title: parts[0] || clean,
      sub: parts.slice(1).join('｜')
    };
  }

  var szRow1 = [
    ['〇', '〇'], ['〡', '一'], ['〢', '二'], ['〣', '三'], ['〤', '四'], ['〥', '五']
  ].map(function (p) {
    return '<div class="s3-sz-col"><strong>' + p[0] + '</strong><small>' + p[1] + '</small></div>';
  }).join('');

  var szRow2 = [
    ['〦', '六'], ['〧', '七'], ['〨', '八'], ['〩', '九'], ['〸', '十']
  ].map(function (p) {
    return '<div class="s3-sz-col"><strong>' + p[0] + '</strong><small>' + p[1] + '</small></div>';
  }).join('');

  var letterTypes = [
    { title: '貨單和貨批', body: UI.field('S3-02', '貨批、貨單') },
    { title: '交船單', body: UI.field('S3-02', '交船單') },
    { title: '配單', body: UI.field('S3-02', '配單') },
    { title: '代兌清單', body: UI.field('S3-02', '代兌清單') }
  ];

  var netStepsHtml =
        '<div class="sc-step" data-n-step="0">' +
          '<h2>許家文書裡的人際網絡</h2>' +
          '<p>許家文書以許志湖名下的春盛號、謙和號，以及高媽禁為代表的泉州永寧東成號、東益號為中心，連結泉州與鹿港的商行及行動者。圖中親族節點多互相連結，或許可以證明這張貿易網絡具有地緣與親緣的特性。</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明</summary>' +
            '<p>許家文書以許志湖名下的春盛號、謙和號及以高媽禁為代表之泉州永寧東成號、東益號為中心，連結其他泉州與鹿港的商行及行動者。圖中親族節點之間多互相連結，若以商業文書的視角觀之，或許可以證明許家在鹿港與泉州的貿易網絡具有地緣以及親緣關係的特性。許家謙和號、春盛號與同鄉泉州永寧東成號、東益號等郊商維持往來，其中包含許志湖女婿蔡敦波家經營的義記行棧及許珠丈夫經營之勝昔時號，以及與姻親鹿港陳家陳份、蔡家蔡有扁等人都是許志湖家商業往來對象。家族成員之間的親屬關係與商業經營有所重疊，使我們得以進一步探討親族及地緣關係在跨海貿易中所扮演的角色。</p>' +
          '</details>' +
        '</div>' +
        '<div class="sc-step" data-n-step="1">' +
          '<h2>商號、船隻與中介者</h2>' +
          '<p>跨海交易有賴出海、船長及夥計傳遞貨物、款項與書信。東益號金豐順船的出海高媽禁、振成號的王金波，都是維持許家與其他郊行往來的中介點。</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明</summary>' +
            '<p>從許家文書所見的貨函、交船單與往來書信，可以進一步觀察郊商與船舶之間的聯繫方式。商號的跨海交易經常有賴出海、船長及夥計等行動者協助，舉凡貨物交收、款項遞送及書信傳遞，皆涉及不同人員的分工。如東益號金豐順船的出海高媽禁、振成號王金波等人，都是維持許家與其他郊行貿易網絡的中介點。若將商號、人物與船舶分別視為網絡中的節點，便可追索商業往來如何經由這些行動者建立與維持。行動者若持續往來於不同商號及港口之間，其所掌握的運輸安排與市場消息，也可能在跨地域貿易中發揮中介作用。</p>' +
          '</details>' +
        '</div>' +
        '<div class="sc-step" data-n-step="2">' +
          '<h2>親族與同鄉</h2>' +
          '<p>面對風險未知的市場，郊商傾向和可信賴的家族成員或同鄉交易。許志湖女婿蔡敦波家的義記行棧、許珠丈夫的勝昔時號，都是許家的商業往來對象，親屬關係與商業經營彼此重疊。</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明</summary>' +
            '<p>面對風險未知的市場時，郊商傾向選擇「可信賴的」家族成員或同鄉團體交易，依賴既有社會關係能有效降低評估交易對象聲譽與信用的成本，而家庭與親族等強連帶亦能轉換成產業網絡中的資源，進而累積、轉換為交易時的優勢。對於需要委託異地商號代為買賣、收付款項的郊商而言，既有的人際往來可能有助於掌握交易對象的信用與經營狀況。家族成員參與商號經營時，也可能透過長輩既有的交易關係取得商業資源，並在處理貨物、帳款及書信的過程中累積經營經驗。</p>' +
          '</details>' +
        '</div>' +
        '<div class="sc-step" data-n-step="3">' +
          '<h2>通信網路</h2>' +
          '<p>書信也是家族面對時局動盪時交換消息的管道。許經煙在家書中請母親黃井隨他們遷往泉州避戰；1896 年夏天，振成號夥計王金波向許志湖報告鹿港時局，勸他們暫留泉州。</p>' +
          '<details class="fold-more">' +
            '<summary>展開說明</summary>' +
            '<p>另一方面，許家文書是家族內部傳遞資訊的媒介，描繪了日治初期臺灣的地方望族如何面對政治局面的動盪。如許志湖之子許經煙曾在家書中寫下請母親黃井隨他們一同遷往泉州躲避戰爭，又振成號夥計王金波在1896年夏天和許志湖報告鹿港時局勸說其等暫時留在泉州。他們經由書信交流達到資訊交換，衍生了應對時局之觀點與行動的擴散，影響到是否要搬遷的重大決策。</p>' +
          '</details>' +
        '</div>';

  var introStepsHtml =
    '<div class="sc-step">' +
      '<h2>許家文書</h2>' +
      '<p>' + UI.esc(UI.field('S3-01', '第一段')) + '</p>' +
      '<p>' + UI.esc(UI.field('S3-01', '第二段')) + '</p>' +
    '</div>' +
    netStepsHtml +
    letterTypes.map(function (lt) {
      return '<div class="sc-step">' +
        '<h2>' + UI.esc(lt.title) + '</h2>' +
        '<p>' + UI.esc(lt.body) + '</p>' +
      '</div>';
    }).join('');

  var aLetter = UI.asset('xuLetter');
  var aEnvelope = UI.asset('xuEnvelope');
  var aNetAll = UI.asset('networkOverview');
  var aNetOrg = UI.asset('networkOrg');
  var aNetKin = UI.asset('networkKin');
  var aNetEgo = UI.asset('networkEgo');
  function introSlide(a, key, maxW, active) {
    return '<div class="sc-slide' + (active ? ' is-active' : '') + '">' +
      '<div class="doc-stage-wrap">' +
        '<button type="button" class="plain-zoom" data-zoom="' + key + '" aria-label="放大：' + UI.esc(a.title) + '">' +
          '<img src="' + UI.esc(a.file) + '" alt="' + UI.esc(a.title) + '" style="max-width:min(100%,' + maxW + 'px)">' +
        '</button>' +
        '<span class="exhibit-tag">' + UI.exhibitLabel(a.title, a.era) + '</span>' +
      '</div>' +
    '</div>';
  }
  /* 步驟順序：許家文書、人際網絡（全景、商號與船、親族、通信網路）、貨批與貨單、交船單、配單、代兌清單 */
  var introSlidesHtml =
    introSlide(aLetter, 'xuLetter', 560, true) +
    introSlide(aNetAll, 'networkOverview', 760, false) +
    introSlide(aNetOrg, 'networkOrg', 640, false) +
    introSlide(aNetKin, 'networkKin', 640, false) +
    introSlide(aNetEgo, 'networkEgo', 860, false) +
    introSlide(UI.asset('xuHuopi'), 'xuHuopi', 560, false) +
    introSlide(aDoc, docCfg.assetKey, 300, false) +
    introSlide(UI.asset('xuPeidan'), 'xuPeidan', 300, false) +
    introSlide(UI.asset('xuDaidui'), 'xuDaidui', 400, false);

  /* 單頁導讀：①春盛號 ②金額 ③日期 ④金豐順本舟（沿用 config.js 現有框選座標，全部同時顯示） */
  var guideNotes = [
    { no: '①', title: '春盛號', body: (cluesData.find(function (c) { return c.n === 1; }) || {}).v || '' },
    { no: '②', title: '封銀貳捆一〇〇五元', body: (cluesData.find(function (c) { return c.n === 2; }) || {}).v || '' },
    { no: '③', title: '乙未年臘月十五日', body: (cluesData.find(function (c) { return c.n === 3; }) || {}).v || '' },
    { no: '④', title: '金豐順與「本舟」', body: UI.field('S3-05', '正文') }
  ];

  var numberedBoxesHtml = docCfg.hotspots.map(function (h) {
    var badge = h.no || String(h.clue);
    return h.rects.map(function (r) {
      return '<span class="doc-spot is-numbered" aria-hidden="true"' +
        ' style="left:' + (r[0] * 100) + '%;top:' + (r[1] * 100) + '%;width:' + (r[2] * 100) + '%;height:' + (r[3] * 100) + '%">' +
        '<span class="doc-spot-num">' + UI.esc(badge) + '</span>' +
      '</span>';
    }).join('');
  }).join('');

  var guideListHtml = guideNotes.map(function (g) {
    return '<div class="s3-guide-item">' +
      '<h3><span class="s3-guide-no">' + UI.esc(g.no) + '</span>' + UI.esc(g.title) + '</h3>' +
      '<p>' + UI.esc(g.body) + '</p>' +
    '</div>';
  }).join('');

  /* 本章只留謙和號；元昌行、慶昌行、施進益號移至第二現場・行（八郊分工之後） */
  var merchantStepsArr = casesRaw.filter(function (item) {
    return parseCaseHeader(item.v).title === '謙和號';
  }).map(function (item, idx) {
    var hd = parseCaseHeader(item.v);
    var body = UI.cleanReportLead((item.children[0] && item.children[0].v) || '');
    return '<div class="sc-step" data-m-step="' + idx + '">' +
      '<h2>' + UI.esc(hd.title) + '</h2>' +
      (hd.sub ? '<p class="merchant-sub">' + UI.esc(hd.sub) + '</p>' : '') +
      '<p>' + UI.esc(body) + '</p>' +
    '</div>';
  });
  var merchantStepsHtml = merchantStepsArr.join('');

  root.innerHTML =
    /* 1. 章節扉頁（純紙色底，居中呈現章名「紙」與標題，無附圖與導言） */
    '<section class="story-frame frame-cover s3-cover" aria-label="第三現場：紙">' +
      '<div class="cover-inner">' +
        '<p class="cover-char" aria-hidden="true">紙</p>' +
        '<div class="cover-copy">' +
          '<h2 class="cover-title">' + UI.esc(sc.title) + '</h2>' +
          (sc.lead ? '<p class="cover-lead">' + UI.esc(sc.lead) + '</p>' : '') +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 2. 側欄：許家文書介紹 ＋ 人際網絡 ＋ 四種商業書信類型 */
    '<section class="story-frame frame-sidecar" id="s3-intro-sidecar" aria-label="許家文書與商業書信類型">' +
      '<div class="sc-media">' +
        introSlidesHtml +
      '</div>' +
      '<div class="sc-narrative">' + introStepsHtml + '</div>' +
    '</section>' +

    /* 3. 蘇州碼展板：左右兩欄（左 55% 標題、一句說明、兩排對照表與展開說明；右 45% 交船單原件與左側標註） */
    '<section class="story-frame frame-text s3-suzhou-frame" id="s3-suzhou-stage" aria-label="讀出交船單上的蘇州碼">' +
      '<div class="s3-sz-two-col">' +
        '<div class="s3-sz-left">' +
          '<header class="s3-sz-head">' +
            '<h2 class="board-heading">讀出交船單上的蘇州碼</h2>' +
            '<p class="s3-sz-lead">' + UI.esc(UI.field('S3-03', '一句簡介')) + '</p>' +
          '</header>' +

          '<div class="s3-sz-table-wrap" aria-label="蘇州碼對照表">' +
            '<div class="s3-sz-row">' + szRow1 + '</div>' +
            '<div class="s3-sz-row">' + szRow2 + '</div>' +
          '</div>' +

          '<details class="fold-more s3-sz-more">' +
            '<summary>展開說明</summary>' +
            '<div class="fold-more-body">' +
              '<p>' + UI.esc(UI.field('S3-03', '簡介')) + '</p>' +
              '<p>' + UI.esc(UI.field('S3-03', '兩行計數')) + '</p>' +
              '<p>' + UI.esc(UI.field('S3-03', '交替與縮略')) + '</p>' +
            '</div>' +
          '</details>' +
        '</div>' +

        '<div class="s3-sz-right">' +
          '<figure class="s3-sz-doc-fig">' +
            '<div class="s3-sz-doc-box">' +
              '<img src="' + UI.esc(aDoc.file) + '" alt="' + UI.esc(aDoc.title) + '">' +
              '<span class="s3-sz-mark" aria-hidden="true"></span>' +
              '<span class="s3-sz-callout-left" aria-hidden="true">' +
                '<span class="s3-sz-callout-text">交船單上以蘇州碼<br>書寫的金額</span>' +
                '<span class="s3-sz-callout-line"></span>' +
              '</span>' +
            '</div>' +
            '<figcaption class="s3-sz-loc-cap">' + UI.exhibitLabel(aDoc.title, aDoc.era) + '</figcaption>' +
          '</figure>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 4. 單頁合併導讀：左側交船單同時標示 ①～④ 編號框，右側依序四段說明＋完整釋文與白話 */
    '<section class="story-frame frame-text s3-doc-merged" id="s3-doc-guide" aria-label="金豐順交船單導讀">' +
      '<div class="text-inner is-wide">' +
        '<div class="s3-merged-grid">' +
          '<div class="s3-merged-media">' +
            '<div class="doc-stage-wrap">' +
              '<div class="doc-frame">' +
                '<img src="' + UI.esc(aDoc.file) + '" alt="' + UI.esc(aDoc.title) + '">' +
                numberedBoxesHtml +
              '</div>' +
              '<span class="exhibit-tag">' + UI.exhibitLabel(aDoc.title, aDoc.era) + '</span>' +
              '<button type="button" class="text-action" data-zoom="' + docCfg.assetKey + '">放大全幅</button>' +
            '</div>' +
          '</div>' +

          '<div class="s3-merged-copy">' +
            '<div class="s3-guide-list">' + guideListHtml + '</div>' +
            '<div class="s3-guide-trans">' +
              '<span class="exhibit-tag">' + UI.esc(UI.field('S3-04', '件名')) + '</span>' +
              '<h3>完整釋文與白話</h3>' +
              '<p class="doc-trans">' + UI.esc(transcription).replace(/\n/g, '<br>') + '</p>' +
              '<p class="sc-step-sub">' + UI.esc(plainText) + '</p>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 5. 文字畫格：割臺後不到一年，地理與政權轉變的雙重壓力 */
    '<section class="story-frame frame-text" id="s3-pressure-frame" aria-label="港口淤積與政權更迭">' +
      '<div class="text-inner is-wide">' +
        '<h2 class="text-title">' + UI.esc(UI.field('BG-03', '日期與雙重壓力說明')) + '</h2>' +
        '<div class="two-col-text">' +
          '<div>' +
            '<h3>港道淤積</h3>' +
            '<p>' + UI.esc(UI.field('C1-02', '精簡重點')) + '</p>' +
          '</div>' +
          '<div>' +
            '<h3>1895 年政權更迭</h3>' +
            '<p>' + UI.esc(UI.field('C4-03', '馬關條約與國籍變局')) + '</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</section>' +

    /* 6. 側欄：謙和號（許志湖家商號） */
    '<section class="story-frame frame-sidecar" id="s3-merchants-sidecar" aria-label="謙和號">' +
      '<div class="sc-media">' +
        '<div class="sc-slide is-active">' +
          '<button type="button" class="plain-zoom" data-zoom="xuEnvelope" aria-label="放大：' + UI.esc(aEnvelope.title) + '">' +
            '<img src="' + UI.esc(aEnvelope.file) + '" alt="' + UI.esc(aEnvelope.title) + '" style="max-width:min(100%,340px)">' +
          '</button>' +
          '<span class="exhibit-tag">' + UI.exhibitLabel(aEnvelope.title, aEnvelope.era) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="sc-narrative">' + merchantStepsHtml + '</div>' +
    '</section>';

  UI.bindSidecar(root.querySelector('#s3-intro-sidecar'));
  UI.bindSidecar(root.querySelector('#s3-merchants-sidecar'));
};
