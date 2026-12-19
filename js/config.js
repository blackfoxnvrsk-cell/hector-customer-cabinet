(function (HC) {
  "use strict";

  HC.STEPS = [
    { id: "received", title: "Заявка получена", desc: "Состав и реквизиты зафиксированы" },
    { id: "matching", title: "Подбираем товары", desc: "Сверяем позиции и фиксируем цены" },
    { id: "offer_ready", title: "Предложение готово", desc: "Расчёт и счёт сформированы" },
    { id: "shipping", title: "Передано в отгрузку", desc: "Оплата получена — собираем заказ" }
  ];

  HC.PROCESSING = {
    matching: {
      pill: "Подбираем товары",
      pillTone: "progress",
      stepIndex: 1,
      lead: function (stats) {
        return "Мы уже подобрали " + stats.matched + " из " + stats.total + " позиций. Одна позиция ещё в работе — как только появится предложение, сообщим.";
      },
      hint: function (stats) {
        return "Этап 2 из 4 · подобрано " + stats.matched + " из " + stats.total + " позиций";
      },
      action: {
        tone: "attention",
        icon: "bell",
        title: "Что можно сделать сейчас",
        text: function (stats) {
          return "Проверьте подобранные позиции и скачайте счёт — он уже сформирован на " + stats.matched + " позиций. Оплата не останавливает подбор: если позиция 10 появится, мы дополним предложение и сообщим.";
        }
      }
    },
    offer_ready: {
      pill: "Предложение готово",
      pillTone: "ready",
      stepIndex: 2,
      lead: function (stats) {
        return "Все " + stats.total + " позиций подобраны. Проверьте предложение и скачайте счёт — остался один шаг: оплата.";
      },
      hint: function () {
        return "Этап 3 из 4 · все позиции подобраны";
      },
      action: {
        tone: "attention",
        icon: "bell",
        title: "Остался один шаг — оплата",
        text: function (stats) {
          return "Проверьте состав заявки и оплатите счёт на " + HC.fmt.money(stats.totalKopecks) + ". После поступления оплаты передадим заказ в отгрузку.";
        }
      }
    },
    shipping: {
      pill: "Передано в отгрузку",
      pillTone: "done",
      stepIndex: 3,
      lead: function () {
        return "Оплата получена. Заказ передан в отгрузку — сроки по каждой позиции указаны ниже.";
      },
      hint: function () {
        return "Этап 4 из 4 · оплата получена";
      },
      action: {
        tone: "success",
        icon: "check",
        title: "Оплата получена — спасибо!",
        text: function () {
          return "Мы уже собираем и отгружаем заказ. От вас больше ничего не требуется: сроки отгрузки по каждой позиции указаны ниже.";
        }
      }
    }
  };

  HC.ICONS = {
    check: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
    download: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="M7 11l5 5 5-5"/><path d="M4 20h16"/></svg>',
    arrow: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6v7a5 5 0 0 0 5 5h9"/><path d="M15 14l4 4-4 4"/></svg>',
    clock: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    search: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>',
    bell: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',
    shield: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 4.7-3 8.1-7 10-4-1.9-7-5.3-7-10V6l7-3Z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>',
    info: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r="0.8" fill="currentColor" stroke="none"/></svg>'
  };

  HC.STATE = {
    scenarioId: "matching",
    filter: "all"
  };

  HC.currentScenario = function () {
    return window.DEMO_SCENARIOS[HC.STATE.scenarioId] || window.DEMO_SCENARIOS.matching;
  };
})(window.HC = window.HC || {});
