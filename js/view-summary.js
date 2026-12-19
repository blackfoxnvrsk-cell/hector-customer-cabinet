(function (HC) {
  "use strict";

  var fmt = HC.fmt;
  var ICONS = HC.ICONS;
  var ORDER = window.ORDER;

  function paymentText(scenario, stats) {
    if (scenario.payment === "paid") {
      return "Оплата получена. Счёт " + scenario.invoice.number + " оплачен.";
    }
    if (stats.pending === 0) {
      return "Счёт " + scenario.invoice.number + " сформирован на все " + stats.total + " позиций. Оплатите его, чтобы перевести заказ в отгрузку.";
    }
    return "Счёт " + scenario.invoice.number + " уже сформирован на " + stats.matched + " подобранных позиций. Оплата не останавливает подбор оставшейся позиции.";
  }

  function renderSummary(scenario, stats) {
    var el = document.getElementById("summaryCard");
    var paid = scenario.payment === "paid";
    var fullyMatched = stats.pending === 0;
    var totalLabel = fullyMatched ? "Итог по заявке" : "Итог по подобранным позициям";

    var noteHtml;
    if (!fullyMatched) {
      noteHtml =
        '<div class="summary-note summary-note--warn">' +
        ICONS.info +
        "<p><strong>Позиция 10 не входит в сумму и счёт.</strong> Она ещё ожидает подбора — когда появится предложение, итог может измениться.</p>" +
        "</div>";
    } else if (scenario.isDemoData) {
      noteHtml =
        '<div class="summary-note summary-note--info">' +
        ICONS.info +
        "<p>Все 10 позиций подобраны. В сумму включена условная демо-цена 10-й позиции — 2 650 ₽ за шт.</p>" +
        "</div>";
    } else {
      noteHtml =
        '<div class="summary-note summary-note--ok">' +
        ICONS.check +
        "<p>Все позиции подобраны — итог окончательный.</p>" +
        "</div>";
    }

    el.innerHTML =
      '<div class="summary__head">' +
      "<div>" +
      '<p class="kicker">Расчёт по заявке</p>' +
      '<h2 class="summary__title">' +
      fmt.esc(totalLabel) +
      "</h2>" +
      "</div>" +
      '<span class="pay-status pay-status--' +
      (paid ? "paid" : "unpaid") +
      '"><span class="pay-status__dot" aria-hidden="true"></span>' +
      (paid ? "Оплачен" : "Ожидает оплаты") +
      "</span>" +
      "</div>" +
      '<div class="summary__amount">' +
      fmt.money(stats.totalKopecks) +
      "</div>" +
      '<div class="summary__legend">' +
      (fullyMatched ? "за все " + stats.total + " позиций" : "за " + stats.matched + " из " + stats.total + " подобранных позиций") +
      "</div>" +
      '<div class="summary__stats" aria-hidden="true">' +
      '<div><strong class="summary__stat-num">' +
      stats.total +
      '</strong><span class="summary__stat-label">позиций</span></div>' +
      '<div><strong class="summary__stat-num">' +
      stats.matched +
      '</strong><span class="summary__stat-label">подобрано</span></div>' +
      "<div" +
      (stats.pending > 0 ? ' class="is-warn"' : "") +
      '><strong class="summary__stat-num">' +
      stats.pending +
      '</strong><span class="summary__stat-label">ожидает</span></div>' +
      "</div>" +
      noteHtml +
      '<div class="payment">' +
      '<div class="payment__head">' +
      '<span class="kicker">Оплата</span>' +
      '<span class="payment__num">Счёт ' +
      fmt.esc(scenario.invoice.number) +
      "</span>" +
      "</div>" +
      '<p class="payment__text">' +
      fmt.esc(paymentText(scenario, stats)) +
      "</p>" +
      '<a class="btn btn--primary btn--block" href="' +
      fmt.esc(scenario.invoice.href) +
      '" download="schet-' +
      fmt.esc(scenario.invoice.number) +
      '.pdf">' +
      "<span>Скачать счёт PDF</span>" +
      ICONS.download +
      "</a>" +
      '<p class="payment__meta">' +
      fmt.esc(scenario.invoice.note) +
      " · не для реальных платежей</p>" +
      '<a class="payment__open" href="' +
      fmt.esc(scenario.invoice.href) +
      '" target="_blank" rel="noopener">Открыть PDF в новой вкладке</a>' +
      "</div>";
  }

  function renderPayer() {
    var p = ORDER.payer;
    var el = document.getElementById("payerCard");
    el.innerHTML =
      '<div class="payer__head">' +
      '<p class="kicker">Документы</p>' +
      '<h2 class="payer__title" id="payerTitle">Покупатель и плательщик</h2>' +
      "</div>" +
      '<dl class="payer-list">' +
      '<div class="payer-row payer-row--wide"><dt>Организация</dt><dd>' +
      fmt.esc(p.name) +
      "</dd></div>" +
      '<div class="payer-row"><dt>ИНН</dt><dd class="mono">' +
      fmt.esc(p.inn) +
      "</dd></div>" +
      '<div class="payer-row"><dt>КПП</dt><dd class="mono">' +
      fmt.esc(p.kpp) +
      "</dd></div>" +
      '<div class="payer-row payer-row--wide"><dt>Адрес</dt><dd>' +
      fmt.esc(p.address) +
      "</dd></div>" +
      '<div class="payer-row payer-row--wide"><dt>E-mail для документов</dt><dd>' +
      fmt.esc(p.email) +
      "</dd></div>" +
      "</dl>" +
      '<p class="payer__note">' +
      ICONS.shield +
      "<span>" +
      fmt.esc(p.note) +
      "</span></p>";
  }

  HC.views = HC.views || {};
  HC.views.summary = { summary: renderSummary, payer: renderPayer };
})(window.HC = window.HC || {});
