/* 集中式素材對照表（與 docs/04.md 及 assets/ 實際 16 筆檔案一一對應）
 * 依使用者決定：source 完整保留於此檔與 docs/04.md，僅於結束頁「參考資料」統一呈現，
 * 各展覽畫面之展品標籤只顯示「名稱｜年代」（title + era）。 */
window.LK = window.LK || {};

LK.ASSETS = {
    junkShip: {
      file: 'assets/p0_junk_ship.jpg',
      web: 'assets/web/p0_junk_ship.jpg',
      w: 716, h: 478, res: 'low',
      kind: '示意',
      title: '帆船影像示意',
      era: '清末至近代',
      source: ''
    },
    lukangMap1930: {
      file: 'assets/c1_lukang_port_1930.jpg',
      web: 'assets/web/c1_lukang_port_1930.jpg',
      w: 1884, h: 1306, res: 'hi',
      kind: '史料',
      title: '鹿港泊地海圖',
      era: '1930',
      source: '中央研究院人社中心 GIS 專題中心《臺灣百年歷史地圖》'
    },
    lukangMapNow: {
      file: 'assets/c1_lukang_now.jpg',
      web: 'assets/web/c1_lukang_now.jpg',
      w: 1770, h: 1180, res: 'hi',
      kind: '史料',
      title: '鹿港街區與海岸線地圖',
      era: '今日',
      source: '內政部通用版電子地圖'
    },
    rimaoHang: {
      file: 'assets/c2_rimao_hang.jpg',
      web: 'assets/web/c2_rimao_hang.jpg',
      w: 2358, h: 1318, res: 'hi',
      kind: '史料',
      title: '鹿港日茂行',
      era: '今日實景',
      source: '文化部國家文化資產網'
    },
    yuanchang: {
      file: 'assets/c2_yuanchang.jpg',
      web: 'assets/web/c2_yuanchang.jpg',
      w: 960, h: 1280, res: 'std',
      kind: '史料',
      title: '元昌行外觀立面',
      era: '今日實景',
      source: '文化部國家文化資產網'
    },
    oldStreetMap: {
      file: 'assets/c3_old_street_map.jpg',
      web: 'assets/web/c3_old_street_map.jpg',
      w: 756, h: 1046, res: 'std',
      kind: '史料',
      title: '清末鹿港古街道圖',
      era: '清末',
      source: '彰化縣政府〈清末鹿港的古街道圖〉'
    },
    oldRoof: {
      file: 'assets/c3_old_roof.jpg',
      web: 'assets/web/c3_old_roof.jpg',
      w: 390, h: 252, res: 'low',
      kind: '史料',
      title: '不見天街連綿木構屋頂',
      era: '日治時期',
      source: '國家圖書館「臺灣記憶」'
    },
    shiyiLou: {
      file: 'assets/c3_shiyi_lou.jpg',
      web: 'assets/web/c3_shiyi_lou.jpg',
      w: 958, h: 1278, res: 'std',
      kind: '史料',
      title: '鹿港十宜樓（慶昌行）',
      era: '今日實景',
      source: '文化部國家文化資產網'
    },
    shijinyi: {
      file: 'assets/c3_shijinyi.jpg',
      web: 'assets/web/c3_shijinyi.jpg',
      w: 2270, h: 1514, res: 'hi',
      kind: '史料',
      title: '鹿港施進益古厝',
      era: '今日實景',
      source: '文化部國家文化資產網'
    },
    jinfengshun1896: {
      file: 'assets/student/s3_jiaochuan_color.jpg',
      web: 'assets/student/s3_jiaochuan_color.jpg',
      w: 340, h: 822, res: 'low',
      kind: '史料',
      title: '金豐順交船單',
      era: '1896.1.29',
      source: '中央研究院臺灣史研究所檔案館《鹿港許志湖家文書》'
    },
    xuLetter: {
      file: 'assets/student/s3_xu_letter.jpg',
      web: 'assets/student/s3_xu_letter.jpg',
      w: 1800, h: 892, res: 'hi',
      kind: '史料',
      title: '許家文書（書信）',
      era: '1896.3.30',
      source: ''
    },
    xuHuopi: {
      file: 'assets/student/s3_huopi.jpg',
      web: 'assets/student/s3_huopi.jpg',
      w: 1315, h: 946, res: 'low',
      kind: '史料',
      title: '許家文書（貨單和貨批）',
      era: '1896.1.1',
      source: ''
    },
    xuPeidan: {
      file: 'assets/student/s3_peidan.jpg',
      web: 'assets/student/s3_peidan.jpg',
      w: 414, h: 951, res: 'low',
      kind: '史料',
      title: '許家文書（配單）',
      era: '1897.10.10',
      source: ''
    },
    xuDaidui: {
      file: 'assets/student/s3_daiduiqingdan.jpg',
      web: 'assets/student/s3_daiduiqingdan.jpg',
      w: 661, h: 949, res: 'low',
      kind: '史料',
      title: '許家文書（代兌清單）',
      era: '1896.4.16',
      source: ''
    },
    xuEnvelope: {
      file: 'assets/student/s3_xu_envelope.jpg',
      web: 'assets/student/s3_xu_envelope.jpg',
      w: 493, h: 940, res: 'low',
      kind: '史料',
      title: '許家文書（信封）',
      era: '',
      source: ''
    },
    networkOverview: {
      file: 'assets/student/s3_network_overview_v2.jpg',
      web: 'assets/student/s3_network_overview_v2.jpg',
      w: 2600, h: 2338, res: 'hi',
      kind: '分析',
      title: '許家文書書信網絡',
      era: '',
      source: ''
    },
    networkOrg: {
      file: 'assets/student/s3_network_org.jpg',
      web: 'assets/student/s3_network_org.jpg',
      w: 1024, h: 1024, res: 'hi',
      kind: '分析',
      title: '組織網絡圖',
      era: '',
      source: ''
    },
    networkKin: {
      file: 'assets/student/s3_network_kin.jpg',
      web: 'assets/student/s3_network_kin.jpg',
      w: 1024, h: 1024, res: 'hi',
      kind: '分析',
      title: '人物關係網絡圖',
      era: '',
      source: ''
    },
    networkEgo: {
      file: 'assets/student/s3_network_ego.jpg',
      web: 'assets/student/s3_network_ego.jpg',
      w: 2149, h: 1500, res: 'hi',
      kind: '分析',
      title: '許志湖的人際關係網絡',
      era: '',
      source: ''
    },
    uncovered1934: {
      file: 'assets/c5_uncovered_1934.jpg',
      web: 'assets/web/c5_uncovered_1934.jpg',
      w: 400, h: 253, res: 'low',
      kind: '史料',
      title: '重見天光的鹿港大街（本通）',
      era: '1934',
      source: '國家圖書館「臺灣記憶」（藏品編號 002415881）'
    },
    police1934: {
      file: 'assets/c5_street_1934_work.jpg',
      web: 'assets/web/c5_street_1934_work.jpg',
      w: 738, h: 416, res: 'low',
      kind: '史料',
      title: '市區改正工程與街景紀錄照',
      era: '1934年6月14日',
      source: '約 1934 年歷史影像'
    },
    cityPlan1930s: {
      file: 'assets/c5_city_plan.jpg',
      web: 'assets/web/c5_city_plan.jpg',
      w: 1320, h: 1280, res: 'std',
      kind: '史料',
      title: '鹿港市區計畫圖',
      era: '日治時期',
      source: '中央研究院《臺灣百年歷史地圖》／地方志'
    },
    modernSt: {
      file: 'assets/e_modern_zhongshan.jpg',
      web: 'assets/web/e_modern_zhongshan.jpg',
      w: 721, h: 1280, res: 'std',
      kind: '史料',
      title: '鹿港中山路街景',
      era: '今日實景',
      source: '鹿港中山路實景'
    },
    tianhou: {
      file: 'assets/e_tianhou_temple.jpg',
      web: 'assets/web/e_tianhou_temple.jpg',
      w: 7268, h: 4845, res: 'hi',
      kind: '史料',
      title: '鹿港天后宮',
      era: '今日實景',
      source: '鹿港天后宮實景'
    },
    changyuan: {
      file: 'assets/e_changyuan_hospital.jpg',
      web: 'assets/web/e_changyuan_hospital.jpg',
      w: 1356, h: 1660, res: 'std',
      kind: '史料',
      title: '長源醫院／鹿港歷史影像館',
      era: '今日實景',
      source: '鹿港歷史影像館實景'
    },
    changyuanV2: {
      file: 'assets/student/e_changyuan_hospital_v2.jpg',
      web: 'assets/student/e_changyuan_hospital_v2.jpg',
      w: 1500, h: 887, res: 'hi',
      kind: '史料',
      title: '長源醫院（今鹿港歷史影像館）',
      era: '今日',
      source: '原間影像工作室－朱逸文攝影（彰化縣文化局「長源醫院-鹿港歷史影像館」）'
    },
    s0JunkShip: {
      file: 'assets/student/s0_junk_ship_lukang.jpg',
      web: 'assets/student/s0_junk_ship_lukang.jpg',
      w: 1213, h: 889, res: 'hi',
      kind: '史料',
      title: '鹿港的中式帆船',
      era: '清末至日治時期',
      source: '《鹿港懷古 II：鹿港懷古徵集輯》（鹿港：左羊出版社，1995）'
    },
    s4RoofPostcard: {
      file: 'assets/student/s4_roof_postcard_qingdiao.jpg',
      web: 'assets/student/s4_roof_postcard_qingdiao.jpg',
      w: 820, h: 535, res: 'std',
      kind: '史料',
      title: '鹿港の街（臺灣情調明信片）',
      era: '日治時期',
      source: '國家圖書館 臺灣記憶'
    },
    s4OldStreetMapHd: {
      file: 'assets/student/s4_old_street_map_hd.jpg',
      web: 'assets/student/s4_old_street_map_hd.jpg',
      w: 939, h: 1341, res: 'hi',
      kind: '史料',
      title: '清末鹿港的古街道圖',
      era: '清末',
      source: '施添福、林會承撰，《鹿港鎮志・地理篇》（彰化：鹿港鎮公所，2000），頁101'
    },
    s4TunnelMiyo: {
      file: 'assets/student/s4_tunnel_street_miyo.jpg',
      web: 'assets/student/s4_tunnel_street_miyo.jpg',
      w: 1190, h: 933, res: 'hi',
      kind: '史料',
      title: '鹿港のトンネル街',
      era: '三尾良次郎',
      source: '圖說：三尾良次郎'
    },
    s4StreetInterior: {
      file: 'assets/student/s4_street_interior_ntul.jpg',
      web: 'assets/student/s4_street_interior_ntul.jpg',
      w: 1271, h: 898, res: 'hi',
      kind: '史料',
      title: '不見天街街內',
      era: '日治時期',
      source: '國立臺灣大學圖書館'
    },
    s5News1929: {
      file: 'assets/student/s5_news_1929_1227.jpg',
      web: 'assets/student/s5_news_1929_1227.jpg',
      w: 625, h: 861, res: 'std',
      kind: '史料',
      title: '〈鹿港街區劃整理 街路亭應全除去 昭和六年實施〉',
      era: '昭和4年（1929）12月27日',
      source: '漢文《臺灣日日新報》，昭和4年（1929）12月27日'
    },
    s5News1931: {
      file: 'assets/student/s5_news_1931_hygiene.jpg',
      web: 'assets/student/s5_news_1931_hygiene.jpg',
      w: 1135, h: 823, res: 'hi',
      kind: '史料',
      title: '〈鹿港街 建設屋蓋 日光不入空氣不通 生兒只得半數成長 近將改正市區〉',
      era: '昭和 6 年（1931）',
      source: '漢文《臺灣日日新報》，昭和6年（1931）'
    },
    s5News19331105: {
      file: 'assets/student/s5_news_1933_1105_minpao.jpg',
      web: 'assets/student/s5_news_1933_1105_minpao.jpg',
      w: 1648, h: 529, res: 'hi',
      kind: '史料',
      title: '〈古色蒼然之鹿港街 將施行市區改正 按為三十年繼續事業〉',
      era: '1933年11月5日，第974號第3版',
      source: '《臺灣新民報》，1933年11月5日，第974號第3版'
    },
    s5News19331123: {
      file: 'assets/student/s5_news_1933_1123_minpao.jpg',
      web: 'assets/student/s5_news_1933_1123_minpao.jpg',
      w: 1381, h: 667, res: 'hi',
      kind: '史料',
      title: '〈鹿港街市區改正 磋商具體的辦法 決定本月廿七日着手〉',
      era: '1933年11月23日，第992號第3版',
      source: '《臺灣新民報》，1933年11月23日，第992號第3版'
    },
    s5News19331210: {
      file: 'assets/student/s5_news_1933_1210_tunnel.jpg',
      web: 'assets/student/s5_news_1933_1210_tunnel.jpg',
      w: 772, h: 618, res: 'std',
      kind: '史料',
      title: '〈隧道的町鹿港街〉',
      era: '昭和8年（1933）12月10日',
      source: '《臺灣日日新報》，昭和8年（1933）12月10日'
    },
    s5Street1934Widened: {
      file: 'assets/student/s5_street_1934_widened.jpg',
      web: 'assets/student/s5_street_1934_widened.jpg',
      w: 1309, h: 781, res: 'hi',
      kind: '史料',
      title: '經過市區改正的鹿港街',
      era: '1934',
      source: '國家圖書館 臺灣記憶'
    },
    s5Facade1934: {
      file: 'assets/student/s5_facade_1934_lukang_office.jpg',
      web: 'assets/student/s5_facade_1934_lukang_office.jpg',
      w: 800, h: 581, res: 'std',
      kind: '史料',
      title: '市區改正後的洋風街屋立面',
      era: '1934',
      source: '鹿港鎮公所提供'
    },
    s0JunkShipCrop: {
      file: 'assets/student/s0_junk_ship_lukang_crop.jpg',
      web: 'assets/student/s0_junk_ship_lukang_crop.jpg',
      w: 1048, h: 714, res: 'hi',
      kind: '史料',
      title: '鹿港的中式帆船',
      era: '清末至日治時期',
      source: '《鹿港懷古 II：鹿港懷古徵集輯》（鹿港：左羊出版社，1995）'
    },
    s4OldStreetMapHdCrop: {
      file: 'assets/student/s4_old_street_map_v3.jpg',
      web: 'assets/student/s4_old_street_map_v3.jpg',
      w: 1918, h: 2576, res: 'hi',
      kind: '史料',
      title: '清末鹿港的古街道圖',
      era: '清末',
      source: '施添福、林會承撰，《鹿港鎮志・地理篇》（彰化：鹿港鎮公所，2000），頁101'
    }
};
