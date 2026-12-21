/* 自動存檔與展覽狀態管理（localStorage，獨立鍵名 lk_vanished_port_v1） */
window.LK = window.LK || {};

LK.State = (function () {
  var KEY = 'lk_vanished_port_v1';

  function fresh() {
    return {
      screen: 'cold_open',
      started: false,
      done: [],
      board: [],
      s5RoofOpen: false
    };
  }

  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return fresh();
      return Object.assign(fresh(), JSON.parse(raw) || {});
    } catch (e) {
      return fresh();
    }
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function get() { return state; }

  function set(patch) {
    Object.assign(state, patch);
    save();
  }

  function addUnique(arr, val) {
    if (arr.indexOf(val) === -1) arr.push(val);
  }

  function logCards(ids) {
    (ids || []).forEach(function (id) { addUnique(state.board, id); });
    save();
  }

  function completeScene(sceneId) {
    var sc = LK.CONFIG.scenes.find(function (s) { return s.id === sceneId; });
    if (!sc) return;
    addUnique(state.done, sceneId);
    logCards(sc.cards);
    save();
  }

  function isDone(sceneId) {
    return state.done.indexOf(sceneId) !== -1;
  }

  function hasProgress() {
    return state.started || state.done.length > 0 || state.board.length > 0;
  }

  function reset() {
    state = fresh();
    try {
      localStorage.removeItem(KEY);
      for (var i = localStorage.length - 1; i >= 0; i--) {
        var k = localStorage.key(i);
        if (k && k.indexOf('lk_vanished_port_') === 0) {
          localStorage.removeItem(k);
        }
      }
    } catch (e) {}
  }

  return {
    get: get,
    set: set,
    logCards: logCards,
    completeScene: completeScene,
    isDone: isDone,
    hasProgress: hasProgress,
    reset: reset
  };
})();
