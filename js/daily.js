(function () {
  function utcDateKey(d) {
    var y = d.getUTCFullYear();
    var m = String(d.getUTCMonth() + 1).padStart(2, "0");
    var day = String(d.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  window.DailyGame = {
    utcDateKey: utcDateKey,
    todayKey: function () {
      return utcDateKey(new Date());
    },
  };
})();
