(function (HC) {
  "use strict";

  var rubFmt = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 2 });
  var countFmt = new Intl.NumberFormat("ru-RU");

  function money(kopecks) {
    return rubFmt.format(kopecks / 100) + " ₽";
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function qtyLabel(item) {
    return countFmt.format(item.quantity) + " " + item.unit;
  }

  function getStats(scenario) {
    var matched = 0;
    var totalKopecks = 0;
    scenario.items.forEach(function (item) {
      if (item.status === "matched") {
        matched += 1;
        totalKopecks += item.lineTotalKopecks || 0;
      }
    });
    return {
      total: scenario.items.length,
      matched: matched,
      pending: scenario.items.length - matched,
      totalKopecks: totalKopecks
    };
  }

  HC.fmt = {
    money: money,
    esc: esc,
    qtyLabel: qtyLabel,
    stats: getStats
  };
})(window.HC = window.HC || {});
