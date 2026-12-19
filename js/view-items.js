(function (HC) {
  "use strict";

  var fmt = HC.fmt;
  var ICONS = HC.ICONS;

  function renderItemMatched(item) {
    return (
      '<li class="item item--matched" data-status="matched">' +
      '<div class="item__body">' +
      '<div class="item__top">' +
      '<span class="item__index" aria-hidden="true">' +
      String(item.id).padStart(2, "0") +
      "</span>" +
      '<div class="item__client">' +
      '<span class="kicker">Ваша позиция</span>' +
      '<h3 class="item__client-name">' +
      fmt.esc(item.clientName) +
      "</h3>" +
      "</div>" +
      '<span class="chip chip--matched">' +
      ICONS.check +
      "Подобрано</span>" +
      "</div>" +
      '<div class="item__offer">' +
      '<span class="item__arrow" aria-hidden="true">' +
      ICONS.arrow +
      "</span>" +
      '<div class="item__offer-body">' +
      '<span class="kicker kicker--accent">Предложение поставщика</span>' +
      '<p class="item__supplier-name">' +
      fmt.esc(item.supplierName) +
      "</p>" +
      '<span class="item__sku">Артикул ' +
      fmt.esc(item.supplierSku) +
      "</span>" +
      "</div>" +
      "</div>" +
      '<div class="item__eta">' +
      ICONS.clock +
      '<span>Срок отгрузки: <strong>' +
      fmt.esc(item.shippingEta) +
      "</strong></span>" +
      "</div>" +
      "</div>" +
      '<div class="item__costs">' +
      '<div class="cost"><span class="cost__label">Количество</span><span class="cost__value">' +
      fmt.esc(fmt.qtyLabel(item)) +
      "</span></div>" +
      '<div class="cost"><span class="cost__label">Цена за шт.</span><span class="cost__value">' +
      fmt.money(item.unitPriceKopecks) +
      "</span></div>" +
      '<div class="cost cost--sum"><span class="cost__label">Сумма</span><span class="cost__value">' +
      fmt.money(item.lineTotalKopecks) +
      "</span></div>" +
      "</div>" +
      "</li>"
    );
  }

  function renderItemPending(item) {
    return (
      '<li class="item item--pending" data-status="pending">' +
      '<div class="item__body">' +
      '<div class="item__top">' +
      '<span class="item__index" aria-hidden="true">' +
      String(item.id).padStart(2, "0") +
      "</span>" +
      '<div class="item__client">' +
      '<span class="kicker">Ваша позиция</span>' +
      '<h3 class="item__client-name">' +
      fmt.esc(item.clientName) +
      "</h3>" +
      "</div>" +
      '<span class="chip chip--pending">' +
      ICONS.clock +
      "Ожидает подбора</span>" +
      "</div>" +
      '<div class="item__pending-box">' +
      '<span class="item__pending-icon" aria-hidden="true">' +
      ICONS.search +
      "</span>" +
      "<p>Мы ещё ищем подходящий товар у поставщиков. Позиция остаётся в заявке: как только появится предложение, здесь будут цена и срок отгрузки.</p>" +
      "</div>" +
      '<div class="item__eta item__eta--muted">' +
      ICONS.clock +
      "<span>Срок отгрузки: <strong>сообщим после подбора</strong></span>" +
      "</div>" +
      "</div>" +
      '<div class="item__costs item__costs--pending">' +
      '<div class="cost"><span class="cost__label">Количество</span><span class="cost__value">' +
      fmt.esc(fmt.qtyLabel(item)) +
      "</span></div>" +
      '<div class="cost"><span class="cost__label">Цена за шт.</span><span class="cost__value cost__value--empty">—</span></div>' +
      '<div class="cost cost--sum"><span class="cost__label">Сумма</span><span class="cost__value cost__value--empty">—</span></div>' +
      '<p class="item__excluded">' +
      ICONS.info +
      "Не включена в итог и счёт</p>" +
      "</div>" +
      "</li>"
    );
  }

  function renderFilters(stats) {
    var buttons = [
      { id: "all", label: "Все", count: stats.total },
      { id: "matched", label: "Подобраны", count: stats.matched },
      { id: "pending", label: "Ожидают", count: stats.pending }
    ];
    var el = document.getElementById("filters");
    el.innerHTML = buttons
      .map(function (btn) {
        var active = HC.STATE.filter === btn.id;
        return (
          '<button type="button" class="filter-btn' +
          (active ? " is-active" : "") +
          '" role="tab" aria-selected="' +
          (active ? "true" : "false") +
          '" data-filter="' +
          btn.id +
          '">' +
          fmt.esc(btn.label) +
          ' <span class="filter-btn__count">' +
          btn.count +
          "</span></button>"
        );
      })
      .join("");
  }

  function renderItems(scenario, stats) {
    renderFilters(stats);
    var countBadge = document.getElementById("itemsCountBadge");
    if (countBadge) countBadge.textContent = String(stats.total);

    var filtered = scenario.items.filter(function (item) {
      return HC.STATE.filter === "all" || item.status === HC.STATE.filter;
    });

    var list = document.getElementById("itemsList");
    if (filtered.length === 0) {
      var emptyText =
        HC.STATE.filter === "pending"
          ? "Ожидающих позиций нет — все товары подобраны."
          : "В этой выборке нет позиций.";
      list.innerHTML = '<li class="items-empty">' + fmt.esc(emptyText) + "</li>";
      return;
    }

    list.innerHTML = filtered
      .map(function (item) {
        return item.status === "matched" ? renderItemMatched(item) : renderItemPending(item);
      })
      .join("");
  }

  HC.views = HC.views || {};
  HC.views.items = { list: renderItems };
})(window.HC = window.HC || {});
